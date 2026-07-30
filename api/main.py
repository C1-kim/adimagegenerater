"""FastAPI 스켈레톤.

POST /render: 슬롯 검증 → 렌더 → 저장 경로 반환. (흐름만 잡은 스텁)
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import Literal, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from .renderer import RenderConfig, RenderError, render_to_png

load_dotenv()

app = FastAPI(title="ad-factory", version="0.1.0")


class Size(BaseModel):
    """렌더 사이즈(px). 스키마 값 그대로. 보정 금지."""

    w: int = Field(gt=0)
    h: int = Field(gt=0)


class RenderRequest(BaseModel):
    """렌더 요청.

    슬롯 검증의 단일 기준은 templates/schemas/ 이다.
    여기서는 형식 검증만 하고, 슬롯 max 등 세부 규칙 검증은 TODO로 남긴다.
    """

    template_id: str
    size: Size
    # 출력 포맷. 스키마 format 값과 일치시킬 것.
    format: Literal["png", "jpg"] = "png"
    # 최대 파일 용량(KB, 선택). 초과 시 렌더 실패.
    max_file_size_kb: Optional[int] = None
    # 슬롯 이름 → 값.
    data: dict


class RenderResponse(BaseModel):
    output_path: str


def _config() -> RenderConfig:
    """환경변수에서 렌더 설정을 구성한다."""
    return RenderConfig(
        template_server_url=os.getenv("TEMPLATE_SERVER_URL", "http://localhost:5173"),
        output_dir=Path(os.getenv("OUTPUT_DIR", "./output")),
        device_scale_factor=float(os.getenv("DEVICE_SCALE_FACTOR", "1.0")),
    )


def validate_slots(template_id: str, data: dict) -> None:
    """슬롯 검증 스텁.

    TODO: templates/schemas/ 정의를 기준으로 검증한다.
      - 알 수 없는 슬롯 거부
      - text max/lines 초과 시 에러 (임의 말줄임 금지, 규칙 5)
      - image ratio / enum options 확인
    지금은 흐름만 잡아두고 통과시킨다.
    """
    # 검증 기준(schema) 연동은 다음 단계.
    _ = (template_id, data)


@app.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@app.post("/render", response_model=RenderResponse)
async def render(req: RenderRequest) -> RenderResponse:
    """슬롯 검증 → 렌더 → 경로 반환."""
    config = _config()

    # 1. 슬롯 검증 (기준: templates/schemas/)
    try:
        validate_slots(req.template_id, req.data)
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e)) from e

    # 2. 렌더
    out_path = config.output_dir / f"{req.template_id}.{req.format}"
    try:
        saved = await render_to_png(
            template_id=req.template_id,
            data=req.data,
            size={"w": req.size.w, "h": req.size.h},
            out_path=out_path,
            config=config,
            fmt=req.format,
            max_file_size_kb=req.max_file_size_kb,
        )
    except RenderError as e:
        # 용량 초과 등 렌더 규칙 위반 → 422로 명확히 구분.
        raise HTTPException(status_code=422, detail=f"렌더 규칙 위반: {e}") from e
    except Exception as e:  # noqa: BLE001 — 스텁 단계 광범위 처리
        raise HTTPException(status_code=500, detail=f"렌더 실패: {e}") from e

    # 3. 경로 반환
    return RenderResponse(output_path=str(saved))
