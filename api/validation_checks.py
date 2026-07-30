"""validate_slots 동작 확인 (렌더 없이 검증 로직만).

정상/위반 케이스를 스키마(SSOT) 기준으로 돌려 기대대로 동작하는지 확인한다.
'정상 데이터 → 렌더 성공'의 실제 렌더는 smoke_test.py 에서 확인한다.

실행:
    uv run python api/validation_checks.py
"""

from __future__ import annotations

from pathlib import Path

# 패키지/스크립트 양쪽 임포트 지원.
try:
    from .schema_loader import load_schema
    from .validation import ValidationError, validate_slots
except ImportError:
    import sys

    sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
    from api.schema_loader import load_schema
    from api.validation import ValidationError, validate_slots


def _run(label: str, template_id: str, data: dict, *, expect_ok: bool) -> bool:
    """한 케이스 실행. 기대(expect_ok)와 실제가 맞으면 True."""
    schema = load_schema(template_id)
    try:
        validate_slots(schema, data)
        actual_ok = True
        message = "검증 통과"
    except ValidationError as e:
        actual_ok = False
        message = str(e)

    passed = actual_ok == expect_ok
    verdict = "PASS" if passed else "MISMATCH"
    kind = "성공(통과)" if actual_ok else "실패(ValidationError)"
    print(f"[{verdict}] {label}")
    print(f"         기대={'통과' if expect_ok else '실패'} / 실제={kind}")
    print(f"         메시지: {message}")
    return passed


def main() -> int:
    results = []

    # 1) 정상 데이터 → 검증 통과 (실제 렌더는 smoke_test에서 확인)
    results.append(
        _run(
            "정상 메타 데이터",
            "meta_case_a",
            {
                "headline": "정상 제목",
                "body": "이 본문은 최소 50자 이상을 만족하도록 충분히 길게 작성한 정상 케이스 예시 문장입니다.",
                "cta": "더 알아보기",
            },
            expect_ok=True,
        )
    )

    # 2) 메타 headline 28자 (max 27 초과) → ValidationError
    results.append(
        _run(
            "메타 headline 28자 (max 27 초과)",
            "meta_case_a",
            {
                "headline": "가" * 28,
                "body": "이 본문은 최소 50자 이상을 만족하도록 충분히 길게 작성한 정상 케이스 예시 문장입니다.",
                "cta": "더 알아보기",
            },
            expect_ok=False,
        )
    )

    # 3) 메타 body 40자 (min 50 미만) → ValidationError
    results.append(
        _run(
            "메타 body 40자 (min 50 미만)",
            "meta_case_a",
            {"headline": "정상 제목", "body": "가" * 40, "cta": "더 알아보기"},
            expect_ok=False,
        )
    )

    # 4) required 슬롯(cta) 누락 → ValidationError
    results.append(
        _run(
            "메타 required 슬롯(cta) 누락",
            "meta_case_a",
            {
                "headline": "정상 제목",
                "body": "이 본문은 최소 50자 이상을 만족하도록 충분히 길게 작성한 정상 케이스 예시 문장입니다.",
            },
            expect_ok=False,
        )
    )

    # 5) enum(badge)에 없는 값 → ValidationError
    results.append(
        _run(
            "캐러셀 badge=INVALID (options에 없음)",
            "carousel_case_a",
            {
                "headline": "정상 제목",
                "price": "₩1,000",
                "cta": "지금 구매",
                "badge": "INVALID",
            },
            expect_ok=False,
        )
    )

    print()
    ok = all(results)
    print(f"검증 테스트 결과: {sum(results)}/{len(results)} PASS", "→ ALL PASS" if ok else "→ 불일치 있음")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
