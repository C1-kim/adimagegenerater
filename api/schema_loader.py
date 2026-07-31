"""스키마 로더 (SSOT).

templates/schemas/dist/ 의 export된 JSON을 읽어 dict로 반환한다.
이 JSON은 TS 스키마(zod)에서 자동 생성된 단일 진실 원천이다.
Python은 슬롯 제약값을 하드코딩하지 않고 여기서만 읽는다.
"""

from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path

# api/ -> 프로젝트 루트 -> templates/schemas/dist
_DIST_DIR = Path(__file__).resolve().parent.parent / "templates" / "schemas" / "dist"


class SchemaNotFound(FileNotFoundError):
    """요청한 템플릿 스키마 JSON이 없음."""


def dist_dir() -> Path:
    """스키마 dist 디렉터리 경로."""
    return _DIST_DIR


@lru_cache(maxsize=None)
def load_schema(template_id: str) -> dict:
    """template_id 에 해당하는 스키마 dict를 반환한다."""
    path = _DIST_DIR / f"{template_id}.json"
    if not path.exists():
        raise SchemaNotFound(
            f"스키마 없음: {path} (pnpm run export:schemas 를 실행했는지 확인)"
        )
    return json.loads(path.read_text(encoding="utf-8"))


@lru_cache(maxsize=1)
def load_index() -> list[dict]:
    """index.json 의 templates 목록을 반환한다."""
    path = _DIST_DIR / "index.json"
    if not path.exists():
        raise SchemaNotFound(f"index.json 없음: {path}")
    return json.loads(path.read_text(encoding="utf-8")).get("templates", [])


@lru_cache(maxsize=1)
def load_formats() -> dict:
    """formats.json 의 formats(포맷 id → 출력 규격) dict를 반환한다."""
    path = _DIST_DIR / "formats.json"
    if not path.exists():
        raise SchemaNotFound(
            f"formats.json 없음: {path} (pnpm run export:schemas 실행 필요)"
        )
    return json.loads(path.read_text(encoding="utf-8")).get("formats", {})
