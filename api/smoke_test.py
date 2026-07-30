"""관통 스모크 테스트 (3채널).

가짜 슬롯 데이터 → base64 렌더 URL → Playwright 캡처 → 채널별 포맷/용량 강제 저장.
채널별로 정확한 픽셀 크기가 나오는지, 용량 제한을 지키는지 확인한다.

실행:
    uv run python api/smoke_test.py
전제:
    templates 에서 pnpm dev 가 떠 있어야 한다(.env의 TEMPLATE_SERVER_URL).
"""

from __future__ import annotations

import asyncio
import os
from pathlib import Path

from dotenv import load_dotenv
from PIL import Image

# 패키지(api.renderer) / 스크립트(python api/smoke_test.py) 양쪽에서 임포트되도록 처리.
try:
    from .renderer import RenderConfig, RenderError, build_render_url, render_to_png
except ImportError:  # 스크립트로 직접 실행한 경우
    import sys

    sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
    from api.renderer import RenderConfig, RenderError, build_render_url, render_to_png


# 스모크 테스트 대상 채널 (registry에 등록된 케이스와 일치).
# size/format/max_kb는 templates/schemas/examples/ 의 값과 맞춘 것.
CHANNELS = [
    {
        "id": "carousel_case_a",
        "size": {"w": 1080, "h": 1350},
        "format": "png",
        "max_kb": None,
        "out": "smoke-carousel.png",
        "data": {"headline": "스모크 캐러셀", "price": "₩19,900", "cta": "지금 구매"},
    },
    {
        "id": "meta_case_a",
        "size": {"w": 1440, "h": 1800},
        "format": "jpg",
        "max_kb": 30720,  # 30MB
        "out": "smoke-meta.jpg",
        "data": {
            "headline": "스모크 메타 광고",
            "body": "이것은 메타 광고 본문 플레이스홀더입니다. 최소 50자 이상을 채우기 위한 예시 문장을 넣습니다.",
            "cta": "더 알아보기",
        },
    },
    {
        "id": "google_vertical_a",
        "size": {"w": 900, "h": 1600},
        "format": "jpg",
        "max_kb": 5120,  # 5MB — 반드시 준수
        "out": "smoke-google.jpg",
        "data": {"headline": "스모크 구글 세로", "body": "9:16 세로형 소재 본문 예시", "cta": "설치하기"},
    },
]


async def main() -> int:
    load_dotenv()

    server_url = os.getenv("TEMPLATE_SERVER_URL", "http://localhost:5173")
    output_dir = Path(os.getenv("OUTPUT_DIR", "./output")).resolve()
    dsf = float(os.getenv("DEVICE_SCALE_FACTOR", "1.0"))

    config = RenderConfig(
        template_server_url=server_url,
        output_dir=output_dir,
        device_scale_factor=dsf,
    )
    print(f"[smoke] server={server_url}  DSF={dsf}")

    all_ok = True
    for ch in CHANNELS:
        out_path = output_dir / str(ch["out"])
        url = build_render_url(server_url, str(ch["id"]), dict(ch["data"]))
        print(f"\n[smoke] === {ch['id']} ===")
        print(f"[smoke] url: {url}")

        try:
            saved = await render_to_png(
                template_id=str(ch["id"]),
                data=dict(ch["data"]),
                size=dict(ch["size"]),
                out_path=out_path,
                config=config,
                fmt=str(ch["format"]),
                max_file_size_kb=ch["max_kb"],  # type: ignore[arg-type]
            )
        except RenderError as e:
            all_ok = False
            print(f"[smoke] FAIL(render rule): {e}")
            continue

        # 실제 픽셀/용량 확인
        with Image.open(saved) as im:
            w, h = im.width, im.height
        size_kb = saved.stat().st_size / 1024
        exp = ch["size"]
        dims_ok = (w == exp["w"] and h == exp["h"])
        cap_ok = ch["max_kb"] is None or size_kb <= float(ch["max_kb"])

        status = "OK" if (dims_ok and cap_ok) else "FAIL"
        if status == "FAIL":
            all_ok = False
        print(
            f"[smoke] {status}: {saved.name}  {w}x{h}px  {size_kb:.1f}KB  "
            f"(기대 {exp['w']}x{exp['h']}"
            + (f", 용량한도 {ch['max_kb']}KB" if ch["max_kb"] else "")
            + ")"
        )

    print("\n[smoke] 전체 결과:", "ALL OK" if all_ok else "FAIL 있음")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
