"""Playwright 기반 렌더러.

렌더 URL(templates/의 RenderRoute)을 열고, 고정 id를 가진 캡처 노드를 PNG로 저장한다.
폰트 로딩 완료를 명시적으로 대기하고, deviceScaleFactor는 설정값으로 분리한다.
"""

from __future__ import annotations

import base64
import json
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import urlencode

from playwright.async_api import async_playwright

# 템플릿 컴포넌트가 만드는 캡처 노드. 스키마 size가 인라인으로 걸린 노드다.
# TestTemplate.tsx / 실제 템플릿의 루트 id="capture-root" 와 반드시 일치시킬 것.
RENDER_NODE_SELECTOR = "#capture-root"


@dataclass
class RenderConfig:
    """렌더 설정.

    size는 스키마 값을 그대로 받는다. 보정·반올림 금지. (CLAUDE.md 규칙 6)
    """

    template_server_url: str  # 예: http://localhost:5173
    output_dir: Path
    # 고해상도 출력 배율. 설정값으로 분리한다.
    device_scale_factor: float = 2.0
    # 폰트/네트워크 안정화 대기 상한(ms).
    timeout_ms: int = 15_000


def build_render_url(server_url: str, template_id: str, data: dict) -> str:
    """?template=&data= 쿼리를 붙인 렌더 URL을 만든다. data는 base64(JSON)."""
    raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
    encoded = base64.b64encode(raw).decode("ascii")
    query = urlencode({"template": template_id, "data": encoded})
    return f"{server_url.rstrip('/')}/?{query}"


async def render_to_png(
    *,
    template_id: str,
    data: dict,
    size: dict,  # {"w": int, "h": int} — 스키마 size 그대로
    out_path: Path,
    config: RenderConfig,
) -> Path:
    """렌더 URL을 열어 캡처 노드를 PNG로 저장하고 경로를 반환한다."""
    url = build_render_url(config.template_server_url, template_id, data)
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

            # 폰트 로딩 완료를 명시적으로 대기 (document.fonts.ready).
            await page.evaluate("() => document.fonts.ready")

            await node.screenshot(path=str(out_path))
            return out_path
        finally:
            await browser.close()
