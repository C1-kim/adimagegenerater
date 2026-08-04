"""FastAPI 스켈레톤.

POST /render: 스키마 로드(SSOT) → 슬롯 검증 → 렌더 → 저장 경로 반환.
렌더 파라미터(size/format/maxFileSizeKB)는 요청이 아니라 스키마에서 읽는다(중복 제거).
"""

from __future__ import annotations

import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from .policy import PolicyViolation
from .renderer import RenderConfig, RenderError, render_to_png
from .schema_loader import SchemaNotFound, load_schema
from .validation import ValidationError, validate_slots

load_dotenv()

app = FastAPI(title="ad-factory", version="0.1.0")


class RenderRequest(BaseModel):
    """렌더 요청.

    렌더 파라미터는 스키마(SSOT)에서 오므로, 요청은 대상 id와 슬롯 값만 받는다.
    """

    template_id: str
    # 슬롯 이름 → 값.
    data: dict
    # 렌더 테마: "light"(기본) | "dark". 다크는 파일명에 -dark 접미사로 분리 저장.
    mode: str = "light"


class RenderResponse(BaseModel):
    output_path: str


def _config() -> RenderConfig:
    """환경변수에서 렌더 설정을 구성한다."""
    return RenderConfig(
        template_server_url=os.getenv("TEMPLATE_SERVER_URL", "http://localhost:5173"),
        output_dir=Path(os.getenv("OUTPUT_DIR", "./output")),
        device_scale_factor=float(os.getenv("DEVICE_SCALE_FACTOR", "1.0")),
    )


@app.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@app.post("/render", response_model=RenderResponse)
async def render(req: RenderRequest) -> RenderResponse:
    """스키마 로드 → 슬롯 검증 → 렌더 → 경로 반환."""
    config = _config()

    # 0. 스키마 로드 (SSOT). 렌더 파라미터는 전부 여기서 읽는다.
    try:
        schema = load_schema(req.template_id)
    except SchemaNotFound as e:
        raise HTTPException(status_code=404, detail=str(e)) from e

    size = schema["size"]
    fmt = schema["format"]
    max_kb = schema.get("maxFileSizeKB")

    # 1. 슬롯 검증 + 정책 검증 (기준: 스키마 + policy). 실패 시 렌더하지 않는다. (규칙 5)
    try:
        validate_slots(schema, req.data)
    except (ValidationError, PolicyViolation) as e:
        raise HTTPException(status_code=422, detail=str(e)) from e

    # 2. 렌더
    mode = "dark" if req.mode == "dark" else "light"
    # 다크는 라이트와 덮어쓰지 않도록 파일명에 -dark 접미사.
    suffix = "-dark" if mode == "dark" else ""
    out_path = config.output_dir / f"{req.template_id}{suffix}.{fmt}"
    try:
        saved = await render_to_png(
            template_id=req.template_id,
            data=req.data,
            size={"w": size["w"], "h": size["h"]},
            out_path=out_path,
            config=config,
            fmt=fmt,
            max_file_size_kb=max_kb,
            mode=mode,
        )
    except RenderError as e:
        # 용량 초과 등 렌더 규칙 위반 → 422로 명확히 구분.
        raise HTTPException(status_code=422, detail=f"렌더 규칙 위반: {e}") from e
    except Exception as e:  # noqa: BLE001 — 스텁 단계 광범위 처리
        raise HTTPException(status_code=500, detail=f"렌더 실패: {e}") from e

    # 3. 경로 반환
    return RenderResponse(output_path=str(saved))
