# 캐러셀 구조 명세

각 유형(AK/FK)은 하나의 캐러셀이다. 실제 컴포넌트·zod 슬롯 스키마는 피그마 마스터 확정 후
구현한다. 이 문서는 **구조 명세(메타데이터)**까지만 정의한다.

## 구성

```
[ thumbnail ]  (고정, 1장)
[ content1  ]  ┐
[ content2  ]  │ 콘텐츠 카드 (가변 갯수 N, 내용에 따라 늘거나 줆)
[  ...      ]  │
[ contentN  ]  ┘
[ ending    ]  (고정, 1장)
```

- **thumbnail**: 고정 1장. 캐러셀 진입 표지.
- **content1..N**: 가변 갯수. 콘텐츠 양에 따라 카드 수가 달라진다.
- **ending**: 고정 1장. 마무리/CTA.

## 콘텐츠 카드 = 반복 템플릿

콘텐츠 카드는 하나의 반복 템플릿이다:

- **섹션 제목** 1개
- **라벨-값 행 리스트**: 각 행 = `{ label, value }`
- **행별 블러 처리 가능**: 행 단위로 블러(정보 티징) 적용

## 피그마 레이어명 규칙

```
carousel/<case>/thumbnail
carousel/<case>/content1
carousel/<case>/content2
...
carousel/<case>/contentN
carousel/<case>/ending
```

- `<case>` = 유형 id (예: ak1, fk2 …). 렌더러가 노드를 특정할 때 이 규칙에 의존한다.

## 향후 슬롯 스키마 예상 형태 (의사코드 — 구현 아님)

```ts
// 실제 zod 구현은 마스터 확정 후. 아래는 형태 스케치일 뿐이다.
CarouselDef = {
  case: string            // 유형 id
  thumbnail: {/* 고정 슬롯 */}
  content: Array<{        // 가변 길이
    sectionTitle: string
    rows: Array<{ label: string; value: string; blur?: boolean }>
  }>
  ending: {/* 고정 슬롯 */}
}
```

## 미결 사항 (결정 필요)

- **콘텐츠 카드 레이아웃 분화 여부**: 현재 명세는 콘텐츠 카드를 **단일 레이아웃(라벨-값 리스트)**로 가정한다.
  차트·비교 등 **변형 레이아웃**이 필요하면 content를 유형별로 분화해야 한다:
  - `content-list` (라벨-값 리스트)
  - `content-chart` (시세미니차트 등)
  - `content-compare` (가격비교막대 등)
  → 마스터 디자인에서 콘텐츠 카드가 몇 종의 레이아웃을 갖는지 확인 후 확정한다.
