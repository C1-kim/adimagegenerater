"""플랫폼 정책 검증.

광고 심사(특히 구글)에서 즉시 거부되는 요소를 렌더/전달 전에 차단한다.
위반 시 어떤 필드/문구가 무엇을 위반했는지 명확한 메시지로 실패시킨다.
절대 자동으로 치환·삭제하지 않는다.

검증 항목:
  1) 이모지·아이콘성 특수기호 금지 (구글 SYMBOLS 정책)
  2) 금칙어 (부동산 심의) — policy_banned.BANNED_WORDS
  3) 구글 텍스트 자산 길이 (제목 20자 / 설명 45자) 및 개수(각 5개)
"""

from __future__ import annotations

from .policy_banned import BANNED_WORDS


class PolicyViolation(ValueError):
    """플랫폼 정책 위반."""


# ── 1) 이모지·특수기호 정책 ────────────────────────────────────────────────
#
# 허용: 일반 문장부호(. , ! ? % ~ - / : 등 ASCII 구두점), 한글/영문/숫자,
#       공백, 통화기호(₩ $ 등 Sc), 괄호.
# 차단: 이모지, 픽토그램, 아이콘성 기호, 화살표문자(→ ▲ ▶ ★ ✓ ❤ 등).
#
# 판정 방식: ASCII(≤U+007E)와 통화기호는 허용. 그 외에는 아래 "차단 유니코드
# 범위"에 들면 차단한다. 한글/CJK/일반 라틴 확장은 범위 밖이라 통과한다.

# 차단할 BMP 유니코드 범위 (start, end) 포함.
_BLOCKED_BMP_RANGES: list[tuple[int, int]] = [
    (0x2190, 0x21FF),  # Arrows (→ ← ↑ ↓ …)
    (0x2300, 0x23FF),  # Miscellaneous Technical (⌚ ⏰ …)
    (0x2460, 0x24FF),  # Enclosed Alphanumerics (① ② …)
    (0x2500, 0x257F),  # Box Drawing
    (0x2580, 0x259F),  # Block Elements
    (0x25A0, 0x25FF),  # Geometric Shapes (▲ ● ■ ▶ …)
    (0x2600, 0x26FF),  # Miscellaneous Symbols (★ ☆ ☀ �triangle …)
    (0x2700, 0x27BF),  # Dingbats (✓ ✂ ❤ …)
    (0x2B00, 0x2BFF),  # Misc Symbols and Arrows
    (0xFE00, 0xFE0F),  # Variation Selectors (이모지 변형)
]

# 차단할 아스트랄 평면(이모지 블록 대부분): U+1F000 이상.
_ASTRAL_EMOJI_START = 0x1F000

# 명시적으로 차단할 개별 코드포인트.
_BLOCKED_CHARS = {
    0x200D,  # Zero Width Joiner (이모지 결합)
    0x2122,  # ™
    0x00AE,  # ®
    0x00A9,  # ©
}


def _is_blocked_char(ch: str) -> bool:
    cp = ord(ch)
    if cp <= 0x007E:  # 기본 ASCII(구두점/영숫자)는 허용
        return False
    if cp in _BLOCKED_CHARS:
        return True
    if cp >= _ASTRAL_EMOJI_START:
        return True
    for start, end in _BLOCKED_BMP_RANGES:
        if start <= cp <= end:
            return True
    return False


def check_no_emoji_symbols(text: str, field: str) -> None:
    """이모지·아이콘성 특수기호가 있으면 PolicyViolation."""
    for ch in text:
        if _is_blocked_char(ch):
            raise PolicyViolation(
                f"[{field}] 이모지/특수기호 금지 문자 발견: {ch!r} "
                f"(U+{ord(ch):04X}) — 구글 SYMBOLS 정책 위반"
            )


# ── 2) 금칙어 ──────────────────────────────────────────────────────────────


def _normalize(text: str) -> str:
    """금칙어 매칭용 정규화: 모든 공백류 제거(띄어쓰기 회피 방지)."""
    return "".join(text.split())


def check_banned_words(text: str, field: str) -> None:
    """금칙어가 포함되면 PolicyViolation. 공백을 무시하고 매칭한다."""
    normalized = _normalize(text)
    for word in BANNED_WORDS:
        if _normalize(word) in normalized:
            raise PolicyViolation(f"[{field}] 금칙어 포함: '{word}'")


# ── 텍스트 슬롯 공통 검증 (validate_slots 흐름에서 호출) ────────────────────


def check_text_value(text: str, field: str) -> None:
    """텍스트 값 하나에 대한 정책 검증(이모지/특수기호 + 금칙어)."""
    check_no_emoji_symbols(text, field)
    check_banned_words(text, field)


# ── 3) 구글 텍스트 자산 검증 (이미지와 별도) ───────────────────────────────

# 구글 반응형 텍스트 자산 길이 상한(한글자 수 기준).
GOOGLE_HEADLINE_MAX = 20
GOOGLE_DESCRIPTION_MAX = 45
GOOGLE_ASSET_MAX_COUNT = 5


def _char_len(text: str) -> int:
    """글자 수(코드포인트 기준). 한글 1자 = 1."""
    return len(text)


def validate_google_headline(text: str, index: int = 0) -> None:
    """구글 제목 자산 1개 검증(길이 + 정책)."""
    field = f"headlines[{index}]"
    check_text_value(text, field)
    n = _char_len(text)
    if n > GOOGLE_HEADLINE_MAX:
        raise PolicyViolation(
            f"[{field}] 제목 길이 초과: {n}자 > {GOOGLE_HEADLINE_MAX}자"
        )


def validate_google_description(text: str, index: int = 0) -> None:
    """구글 설명 자산 1개 검증(길이 + 정책)."""
    field = f"descriptions[{index}]"
    check_text_value(text, field)
    n = _char_len(text)
    if n > GOOGLE_DESCRIPTION_MAX:
        raise PolicyViolation(
            f"[{field}] 설명 길이 초과: {n}자 > {GOOGLE_DESCRIPTION_MAX}자"
        )


def validate_text_assets(headlines: list[str], descriptions: list[str]) -> None:
    """구글 텍스트 자산 세트 검증.

    입력 스키마(간단): headlines: string[] (max 5), descriptions: string[] (max 5).
    각 항목의 길이·정책을 검증한다.
    """
    if len(headlines) > GOOGLE_ASSET_MAX_COUNT:
        raise PolicyViolation(
            f"[headlines] 개수 초과: {len(headlines)} > {GOOGLE_ASSET_MAX_COUNT}"
        )
    if len(descriptions) > GOOGLE_ASSET_MAX_COUNT:
        raise PolicyViolation(
            f"[descriptions] 개수 초과: {len(descriptions)} > {GOOGLE_ASSET_MAX_COUNT}"
        )
    for i, h in enumerate(headlines):
        validate_google_headline(h, i)
    for i, d in enumerate(descriptions):
        validate_google_description(d, i)
