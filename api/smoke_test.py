"""관통 스모크 테스트 (3채널).

가짜 슬롯 데이터로 관통 렌더를 확인한다.
렌더 파라미터(size/format/maxFileSizeKB)는 하드코딩하지 않고 스키마(SSOT)에서 읽는다.
렌더 직전 validate_slots 로 슬롯을 검증한다.

실행:
    uv run python api/smoke_test.py
전제:
    templates 에서 pnpm dev 가 떠 있어야 한다(.env의 TEMPLATE_SERVER_URL).
    templates/schemas/dist/ 가 생성돼 있어야 한다(pnpm run export:schemas).
"""

from __future__ import annotations

import asyncio
import os
from pathlib import Path

from dotenv import load_dotenv
from PIL import Image

# 패키지(api.*) / 스크립트(python api/smoke_test.py) 양쪽에서 임포트되도록 처리.
try:
    from .renderer import RenderConfig, RenderError, build_render_url, render_to_png
    from .schema_loader import load_schema
    from .validation import ValidationError, validate_slots
except ImportError:  # 스크립트로 직접 실행한 경우
    import sys

    sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
    from api.renderer import RenderConfig, RenderError, build_render_url, render_to_png
    from api.schema_loader import load_schema
    from api.validation import ValidationError, validate_slots


# 스모크 테스트 입력: 대상 id와 가짜 슬롯 데이터만 지정한다.
# size/format/max_kb 는 스키마에서 읽으므로 여기 하드코딩하지 않는다.
CASES = [
    {
        "id": "carousel_case_a",
        "data": {"headline": "스모크 캐러셀", "price": "₩19,900", "cta": "지금 구매"},
    },
    {
        "id": "meta_case_a",
        "data": {
            "headline": "스모크 메타 광고",
            "body": "이것은 메타 광고 본문 플레이스홀더입니다. 최소 50자 이상을 채우기 위한 예시 문장을 넣습니다.",
            "cta": "더 알아보기",
        },
    },
    {
        "id": "google_vertical_a",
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
    for case in CASES:
        template_id = str(case["id"])
        data = dict(case["data"])

        # 스키마(SSOT)에서 렌더 파라미터를 읽는다.
        schema = load_schema(template_id)
        size = schema["size"]
        fmt = schema["format"]
        max_kb = schema.get("maxFileSizeKB")
        out_path = output_dir / f"smoke-{template_id}.{fmt}"

        print(f"\n[smoke] === {template_id} ({size['w']}x{size['h']}, {fmt}) ===")

        # 렌더 직전 슬롯 검증.
        try:
            validate_slots(schema, data)
        except ValidationError as e:
            all_ok = False
            print(f"[smoke] FAIL(validation): {e}")
            continue

        try:
            saved = await render_to_png(
                template_id=template_id,
                data=data,
                size=size,
                out_path=out_path,
                config=config,
                fmt=fmt,
                max_file_size_kb=max_kb,
            )
        except RenderError as e:
            all_ok = False
            print(f"[smoke] FAIL(render rule): {e}")
            continue

        with Image.open(saved) as im:
            w, h = im.width, im.height
        size_kb = saved.stat().st_size / 1024
        dims_ok = w == size["w"] and h == size["h"]
        cap_ok = max_kb is None or size_kb <= float(max_kb)
        status = "OK" if (dims_ok and cap_ok) else "FAIL"
        if status == "FAIL":
            all_ok = False
        print(
            f"[smoke] {status}: {saved.name}  {w}x{h}px  {size_kb:.1f}KB"
            + (f"  (용량한도 {max_kb}KB)" if max_kb else "")
        )

    print("\n[smoke] 전체 결과:", "ALL OK" if all_ok else "FAIL 있음")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
