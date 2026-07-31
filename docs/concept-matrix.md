# 콘텐츠 유형 매트릭스 (AK / FK)

리치고 콘텐츠형 광고의 유형별 개념 정리. 각 유형 = 하나의 캐러셀.
실제 슬롯 값·모듈 배치는 피그마 마스터/브리프 확정 후 확정한다. 아래는 축(axis) 정리 수준이다.

- **AK1~4**: 경매(Auction) 계열
- **FK1~4**: 미래가격(Future price) 계열
- 캐러셀 구조 일반형: `thumbnail(고정) + content1..N(가변) + ending(고정)` — 상세는 [carousel-structure.md](./carousel-structure.md)
- 모듈 8종 정의는 [modules.md](./modules.md)

## 매트릭스

| 유형ID | 계열 | 개념(요지) | 핵심 정보 슬롯(예상) | 캐러셀 카드 구성(예상) | 사용 모듈(후보) | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| AK1 | 경매 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | D-day·유찰뱃지 / 투입금·분담금표 | 초안 |
| AK2 | 경매 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | 사업단계타임라인 / 리스트카드 | 초안 |
| AK3 | 경매 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | 가격비교막대 / 블러스타일 | 초안 |
| AK4 | 경매 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | 방향티저 / 리스트카드 | 초안 |
| FK1 | 미래가격 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | 시세미니차트 / 가격비교막대 | 초안 |
| FK2 | 미래가격 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | 시세미니차트 / 방향티저 | 초안 |
| FK3 | 미래가격 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | 가격비교막대 / 블러스타일 | 초안 |
| FK4 | 미래가격 | (브리프 반영 필요) | (브리프 반영 필요) | thumbnail + content×N + ending | 리스트카드 / 사업단계타임라인 | 초안 |

> **주의**: 위 "사용 모듈(후보)"·"카드 구성"은 배치를 확정한 것이 아니라 브리프 2장을 옮기기 위한
> 자리표시자다. 마스터/브리프가 확정되면 각 셀을 실제 값으로 채운다.

## 축 요약

- **포맷(M1~M4, L)**: 유형과 무관한 "출력 설정"이다. 유형 하나가 여러 포맷으로 출력된다.
  포맷 정의는 코드 `templates/schemas/formats.ts`(→ dist/formats.json)가 SSOT.
- **유형(AK/FK)**: 개념 단위 = 캐러셀 단위.
- **모듈**: 유형을 가로지르는 재사용 블록.
