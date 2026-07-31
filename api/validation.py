"""슬롯 검증 (CLAUDE.md 규칙 5 강제).

기준은 export된 스키마 JSON(dict). 슬롯 제약값을 여기 하드코딩하지 않는다.
검증 실패 시 어떤 슬롯이 무엇을 위반했는지 명확한 메시지로 ValidationError를 던진다.
절대 임의로 말줄임하거나 값을 잘라내지 않는다.
"""

from __future__ import annotations

from .policy import check_text_value


class ValidationError(ValueError):
    """슬롯 검증 실패."""


def _is_empty(value: object) -> bool:
    """빈 값 판정: None 또는 공백만 있는 문자열."""
    if value is None:
        return True
    if isinstance(value, str) and value.strip() == "":
        return True
    return False


def validate_slots(schema: dict, data: dict) -> None:
    """스키마 정의에 따라 슬롯 데이터를 검증한다.

    규칙:
      - required 슬롯이 비어 있으면 실패.
      - text: 글자 수(공백 포함, 파이썬 str 코드포인트 기준) > max 이면 실패.
              min이 있으면 < min 이면 실패.
      - lines: 명시적 줄바꿈('\\n') 개수 기준으로 (줄 수 > lines) 이면 실패.
              ※ 렌더 시 자동 줄바꿈으로 늘어나는 줄은 이 단계에서 판단 불가.
                여기서는 명시적 '\\n'만 검사한다(한계).
      - enum: options에 없는 값이면 실패.
      - image: 값 존재 여부만 확인(비율 검증은 이후 단계).
      - 알 수 없는 슬롯(스키마에 없는 키)이면 실패.
    """
    slots: dict = schema.get("slots", {})
    template_id = schema.get("id", "?")

    # 1) 스키마에 없는 키 거부.
    unknown = set(data.keys()) - set(slots.keys())
    if unknown:
        raise ValidationError(
            f"[{template_id}] 알 수 없는 슬롯: {sorted(unknown)}"
        )

    # 2) 슬롯별 검증.
    for name, spec in slots.items():
        kind = spec.get("kind")
        required = spec.get("required", True)
        present = name in data
        value = data.get(name)

        # required 검사.
        if _is_empty(value):
            if required:
                raise ValidationError(f"[{template_id}] 필수 슬롯 누락/빈값: '{name}'")
            # 선택 슬롯이고 값이 비면 나머지 검사 생략.
            continue

        if not present:
            continue

        if kind == "text":
            text = str(value)
            # 플랫폼 정책 검증(이모지/특수기호·금칙어). 위반 시 PolicyViolation 전파.
            check_text_value(text, name)
            length = len(text)  # 공백 포함, 코드포인트 기준
            max_len = spec["max"]
            if length > max_len:
                raise ValidationError(
                    f"[{template_id}] '{name}' 길이 초과: {length}자 > max {max_len}자 "
                    f"(말줄임 금지, 렌더 중단)"
                )
            min_len = spec.get("min")
            if min_len is not None and length < min_len:
                raise ValidationError(
                    f"[{template_id}] '{name}' 길이 미달: {length}자 < min {min_len}자"
                )
            lines = spec.get("lines")
            if lines is not None:
                line_count = text.count("\n") + 1
                if line_count > lines:
                    raise ValidationError(
                        f"[{template_id}] '{name}' 줄 수 초과: {line_count}줄 > "
                        f"lines {lines} (명시적 개행 기준)"
                    )

        elif kind == "enum":
            options = spec.get("options", [])
            if value not in options:
                raise ValidationError(
                    f"[{template_id}] '{name}' 허용되지 않은 값: {value!r} "
                    f"(options={options})"
                )

        elif kind == "image":
            # 값 존재 여부만 확인(위에서 빈값 처리). 비율 검증은 이후 단계.
            continue

        else:
            raise ValidationError(f"[{template_id}] '{name}' 알 수 없는 슬롯 kind: {kind}")
