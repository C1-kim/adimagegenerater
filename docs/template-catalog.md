# 템플릿 카탈로그

캐러셀 카드 템플릿 케이스 기록용. 실제 템플릿은 피그마 마스터 확정 후 등록한다.
케이스 추가 시 `templates/src/carousel/registry.ts`(registry), `templates/schemas/`(schema),
이 카탈로그를 **세 곳 모두** 갱신한다. (CLAUDE.md 규칙 7)

## 데이터 모델 (재정의)

- **포맷(M1~M4, L)** = 출력 설정. 템플릿이 아니다. → [design-guide.md](./design-guide.md) / `schemas/formats.ts`
- **유형(AK1~4, FK1~4)** = 캐러셀 단위. → [concept-matrix.md](./concept-matrix.md)
- **캐러셀 구조** = thumbnail + content×N + ending. → [carousel-structure.md](./carousel-structure.md)
- **모듈(8종)** = 재사용 블록. → [modules.md](./modules.md)
- **MD 작성법** = content/ MD로 슬롯 채우기(랭킹 스키마·규칙). → [content-md-guide.md](./content-md-guide.md)

## 템플릿 케이스 목록

| 케이스ID | 유형 | 캐러셀 카드 | 사용 모듈 | 상태 |
| --- | --- | --- | --- | --- |
| _(없음 — 피그마 마스터 대기)_ | | | | |

## 상태 값 정의

- **명세만**: docs에 구조/개념만 기록, 스키마·컴포넌트 없음 (현재 전 유형이 여기)
- **스키마**: `templates/schemas/`에 zod 정의 + dist export 완료
- **완료**: 컴포넌트 이식 + 렌더 검증까지 끝남
