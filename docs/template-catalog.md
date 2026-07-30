# 템플릿 카탈로그

템플릿 케이스 기록용 표. 케이스를 추가·변경할 때는 이 카탈로그와 함께
`templates/src/carousel/registry.ts`(registry), `templates/schemas/`(schema)를
**세 곳 모두** 갱신한다. (CLAUDE.md 규칙 7)

## 케이스 목록

| 케이스ID | 채널 | 사이즈 (w×h) | 포맷 | 최대용량 | 사용 조건 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| carousel_case_a | carousel | 1080×1350 (4:5) | png | 제한 없음 | 인스타 캐러셀 슬라이드 | 스키마·스모크 (컴포넌트 임시) |
| meta_case_a | meta | 1440×1800 (4:5) | jpg | 30720KB (30MB) | 메타 피드 광고 | 스키마·스모크 (컴포넌트 임시) |
| google_vertical_a | google | 900×1600 (9:16) | jpg | 5120KB (5MB, 필수) | 구글 세로형 소재 | 스키마·스모크 (컴포넌트 임시) |

> google_vertical_a는 minSize 600×1067(참고용) 메타 필드를 가진다.
> 슬롯 정의(예: 메타 headline max 27자 / body 50~150자)는 각 `schemas/examples/*.ts` 참조.

## 상태 값 정의

- **스키마만**: `templates/schemas/`에 정의 존재, 컴포넌트/레지스트리 미등록
- **스키마·스모크 (컴포넌트 임시)**: 스키마·레지스트리 등록 + 임시 TestTemplate로 관통 확인. 실제 디자인 미이식
- **완료**: 실제 템플릿 컴포넌트 이식 + 렌더 검증까지 끝남
