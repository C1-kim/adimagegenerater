"""Playwright 기반 렌더러.

렌더 URL(templates/의 RenderRoute)을 열고, 고정 id를 가진 캡처 노드를 캡처해
스키마 포맷(png/jpg)으로 저장한다. maxFileSizeKB가 지정되면 용량을 강제한다.
폰트 로딩 완료를 명시적으로 대기하고, deviceScaleFactor는 설정값으로 분리한다.
"""

from __future__ import annotations

import base64
import json
from dataclasses import dataclass
from io import BytesIO
from pathlib import Path
from urllib.parse import urlencode

from PIL import Image
from playwright.async_api import async_playwright

# 템플릿 컴포넌트가 만드는 캡처 노드. 스키마 size가 인라인으로 걸린 노드다.
# TestTemplate.tsx / 실제 템플릿의 루트 id="capture-root" 와 반드시 일치시킬 것.
RENDER_NODE_SELECTOR = "#capture-root"

# jpg 용량 초과 시 시도할 품질 단계. (임의 사이즈 축소 대신 품질만 낮춘다)
JPEG_QUALITY_STEPS = (95, 85, 75, 65)


class RenderError(RuntimeError):
    """렌더 실패(용량 초과 등)."""


@dataclass
class RenderConfig:
    """렌더 설정.

    size는 스키마 값을 그대로 받는다. 보정·반올림 금지. (CLAUDE.md 규칙 6)
    """

    template_server_url: str  # 예: http://localhost:5173
    output_dir: Path
    # 출력 배율. 광고 소재는 요구 픽셀=출력 픽셀이므로 기본 1.0.
    device_scale_factor: float = 1.0
    # 폰트/네트워크 안정화 대기 상한(ms).
    timeout_ms: int = 15_000


def build_render_url(
    server_url: str, template_id: str, data: dict, mode: str = "light"
) -> str:
    """?template=&data=&mode= 쿼리를 붙인 렌더 URL을 만든다. data는 base64(JSON).

    mode: "light"(기본) | "dark". dark면 RenderRoute가 html[data-theme='dark']로 렌더한다.
    """
    raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
    encoded = base64.b64encode(raw).decode("ascii")
    params = {"template": template_id, "data": encoded}
    if mode == "dark":
        params["mode"] = "dark"
    return f"{server_url.rstrip('/')}/?{urlencode(params)}"


def _save_capture(
    png_bytes: bytes,
    out_path: Path,
    fmt: str,
    max_file_size_kb: int | None,
) -> Path:
    """캡처 PNG 바이트를 스키마 포맷으로 저장하고 용량을 강제한다.

    - png: 그대로 저장. maxFileSizeKB 지정 시 초과하면 에러(품질 조절 불가).
    - jpg: Pillow로 품질 단계 하향 저장. 최저 품질에서도 초과하면 에러.
    임의로 사이즈(픽셀)를 줄이지 않는다.
    """
    limit_bytes = None if max_file_size_kb is None else max_file_size_kb * 1024

    if fmt == "png":
        out_path.write_bytes(png_bytes)
        if limit_bytes is not None and out_path.stat().st_size > limit_bytes:
            actual_kb = out_path.stat().st_size / 1024
            raise RenderError(
                f"png 용량 초과: {actual_kb:.1f}KB > {max_file_size_kb}KB "
                f"(png는 품질 조절 불가, 사이즈 축소 금지)"
            )
        return out_path

    if fmt == "jpg":
        image = Image.open(BytesIO(png_bytes)).convert("RGB")
        for quality in JPEG_QUALITY_STEPS:
            buffer = BytesIO()
            image.save(buffer, format="JPEG", quality=quality)
            encoded = buffer.getvalue()
            if limit_bytes is None or len(encoded) <= limit_bytes:
                out_path.write_bytes(encoded)
                return out_path
        # 최저 품질에서도 초과.
        raise RenderError(
            f"jpg 용량 초과: 품질 {JPEG_QUALITY_STEPS[-1]}에서도 "
            f"{max_file_size_kb}KB 이하로 못 맞춤 (사이즈 축소 금지, 렌더 실패)"
        )

    raise RenderError(f"지원하지 않는 포맷: {fmt}")


async def render_to_png(
    *,
    template_id: str,
    data: dict,
    size: dict,  # {"w": int, "h": int} — 스키마 size 그대로
    out_path: Path,
    config: RenderConfig,
    fmt: str = "png",
    max_file_size_kb: int | None = None,
    mode: str = "light",
) -> Path:
    """렌더 URL을 열어 캡처 노드를 지정 포맷으로 저장하고 경로를 반환한다.

    DSF 1.0이면 출력 픽셀 = size. (함수명은 히스토리상 png지만 fmt로 포맷 지정)
    mode: "light"(기본) | "dark" — 다크 토큰으로 렌더.
    """
    url = build_render_url(config.template_server_url, template_id, data, mode)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        try:
            context = await browser.new_context(
                # 스키마 사이즈를 그대로 뷰포트로 사용. 보정하지 않는다.
                viewport={"width": int(size["w"]), "height": int(size["h"])},
                device_scale_factor=config.device_scale_factor,
            )
            page = await context.new_page()
            await page.goto(url, wait_until="networkidle", timeout=config.timeout_ms)

            # 캡처 노드가 나타날 때까지 대기.
            node = page.locator(RENDER_NODE_SELECTOR)
            await node.wait_for(state="visible", timeout=config.timeout_ms)

            # 폰트 로딩 완료 대기.
            # SUIT Variable(웹폰트)을 명시적으로 로드 요청한 뒤 fonts.ready 까지 대기한다.
            # (사용 중인 typo 스타일의 대표 weight/size로 로드를 트리거)
            await page.evaluate(
                """async () => {
                  const specs = [
                    '800 140px "SUIT Variable"',
                    '700 74px "SUIT Variable"',
                    '800 82px "SUIT Variable"',
                  ];
                  try { await Promise.all(specs.map((s) => document.fonts.load(s))); } catch (e) {}
                  await document.fonts.ready;
                }"""
            )

            # 항상 PNG로 캡처한 뒤, 스키마 포맷으로 인코딩·저장한다.
            png_bytes = await node.screenshot()
            return _save_capture(png_bytes, out_path, fmt, max_file_size_kb)
        finally:
            await browser.close()
