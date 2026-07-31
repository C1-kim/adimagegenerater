"""정책 검증 동작 확인 (렌더 없이 policy 로직만).

정상/위반 케이스를 돌려 기대대로 동작하는지 확인한다.

실행:
    uv run python api/policy_checks.py
"""

from __future__ import annotations

from pathlib import Path
from typing import Callable

# 패키지/스크립트 양쪽 임포트 지원.
try:
    from .policy import (
        PolicyViolation,
        check_text_value,
        validate_google_description,
        validate_google_headline,
    )
except ImportError:
    import sys

    sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
    from api.policy import (
        PolicyViolation,
        check_text_value,
        validate_google_description,
        validate_google_headline,
    )


def _run(label: str, fn: Callable[[], None], *, expect_ok: bool) -> bool:
    """한 케이스 실행. 기대(expect_ok)와 실제가 맞으면 True."""
    try:
        fn()
        actual_ok, message = True, "통과"
    except PolicyViolation as e:
        actual_ok, message = False, str(e)

    passed = actual_ok == expect_ok
    verdict = "PASS" if passed else "MISMATCH"
    kind = "통과" if actual_ok else "실패(PolicyViolation)"
    print(f"[{verdict}] {label}")
    print(f"         기대={'통과' if expect_ok else '실패'} / 실제={kind}")
    print(f"         메시지: {message}")
    return passed


def main() -> int:
    results = []

    # 1) 정상 카피 → 통과
    results.append(
        _run(
            "정상 카피",
            lambda: check_text_value("지금 바로 시세를 확인하세요. 최대 30% 절감.", "headline"),
            expect_ok=True,
        )
    )

    # 2) 이모지 포함 → 실패
    results.append(
        _run(
            "이모지 포함 (🚀)",
            lambda: check_text_value("지금 확인 🚀", "headline"),
            expect_ok=False,
        )
    )

    # 3) 화살표/도형 문자(▲) 포함 → 실패
    results.append(
        _run(
            "도형 문자 포함 (▲)",
            lambda: check_text_value("시세 ▲ 상승", "headline"),
            expect_ok=False,
        )
    )

    # 4) 금칙어 "수익 보장" 포함 → 실패
    results.append(
        _run(
            "금칙어 '수익 보장' 포함",
            lambda: check_text_value("이 상품은 수익 보장 됩니다", "body"),
            expect_ok=False,
        )
    )

    # 5) 구글 제목 21자 → 실패
    results.append(
        _run(
            "구글 제목 21자 (max 20 초과)",
            lambda: validate_google_headline("가" * 21, 0),
            expect_ok=False,
        )
    )

    # 6) 구글 설명 46자 → 실패
    results.append(
        _run(
            "구글 설명 46자 (max 45 초과)",
            lambda: validate_google_description("나" * 46, 0),
            expect_ok=False,
        )
    )

    print()
    ok = all(results)
    print(
        f"정책 검증 테스트 결과: {sum(results)}/{len(results)} PASS",
        "→ ALL PASS" if ok else "→ 불일치 있음",
    )
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
