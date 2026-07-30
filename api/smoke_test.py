"""관통 스모크 테스트.

가짜 슬롯 데이터 → base64 렌더 URL 구성 → Playwright 캡처 → output/smoke.png 생성.
실제 템플릿 디자인 없이 파이프라인이 에러 없이 관통되는지만 확인한다.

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

# 패키지(api.renderer) / 스크립트(python api/smoke_test.py) 양쪽에서 임포트되도록 처리.
try:
    from .renderer import RenderConfig, build_render_url, render_to_png
except ImportError:  # 스크립트로 직접 실행한 경우
    import sys

    sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
    from api.renderer import RenderConfig, build_render_url, render_to_png


# 스모크 테스트 대상 (registry에 등록된 임시 케이스와 일치)
TEMPLATE_ID = "carousel_case_a"
SIZE = {"w": 1080, "h": 1080}
FAKE_DATA = {
    "headline": "스모크 테스트 헤드라인",
    "price": "₩19,900",
    "cta": "지금 구매",
}


async def main() -> int:
    load_dotenv()

    server_url = os.getenv("TEMPLATE_SERVER_URL", "http://localhost:5173")
    output_dir = Path(os.getenv("OUTPUT_DIR", "./output")).resolve()
    out_path = output_dir / "smoke.png"

    config = RenderConfig(template_server_url=server_url, output_dir=output_dir)

    # 참고용으로 렌더 URL을 출력 (사람이 브라우저로 직접 열어볼 수 있게)
    url = build_render_url(server_url, TEMPLATE_ID, FAKE_DATA)
    print(f"[smoke] server      : {server_url}")
    print(f"[smoke] template_id : {TEMPLATE_ID}")
    print(f"[smoke] render url   : {url}")
    print(f"[smoke] out_path     : {out_path}")

    saved = await render_to_png(
        template_id=TEMPLATE_ID,
        data=FAKE_DATA,
        size=SIZE,
        out_path=out_path,
        config=config,
    )

    if saved.exists():
        size_bytes = saved.stat().st_size
        print(f"[smoke] OK -> {saved} ({size_bytes} bytes)")
        return 0

    print("[smoke] FAIL: 파일이 생성되지 않았다")
    return 1


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
