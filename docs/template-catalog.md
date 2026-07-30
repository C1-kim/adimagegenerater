# 템플릿 카탈로그

템플릿 케이스 기록용 표. 케이스를 추가·변경할 때는 이 카탈로그와 함께
`templates/src/carousel/registry.ts`(registry), `templates/schemas/`(schema)를
**세 곳 모두** 갱신한다. (CLAUDE.md 규칙 7)

## 케이스 목록

| 케이스ID | 채널 | 사이즈 (w×h) | 사용 조건 | 슬롯 목록 | 상태 |
| --- | --- | --- | --- | --- | --- |
| carousel-case-a | carousel | 1080×1080 (플레이스홀더) | 제품 1개를 헤드라인+대표 이미지로 소개 | headline, subcopy, cta, hero | 스키마만 (컴포넌트 미구현) |

## 상태 값 정의

- **스키마만**: `templates/schemas/`에 정의 존재, 컴포넌트/레지스트리 미등록
- **구현 중**: 컴포넌트 작업 중
- **완료**: registry 등록 + 렌더 검증까지 끝남
