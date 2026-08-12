# ad-factory

피그마로 만든 광고 소재 템플릿(캐러셀/구글/메타, 채널별 여러 케이스)을 React 컴포넌트로 이식하고,
텍스트·이미지 슬롯만 교체해 Playwright로 지정 사이즈 이미지를 렌더링하는 파이프라인.

디자인 가이드는 프롬프트가 아니라 **토큰 파일 + 슬롯 스키마**로 강제한다.
개발 규칙은 [CLAUDE.md](./CLAUDE.md) 참고.

## 핵심 아이디어

> **디자인 규칙을 말(프롬프트)로 지키지 않고, 토큰과 스키마로 강제한다.**

- **토큰**: 색·폰트·간격은 `tokens/tokens.json`(피그마 Variables 추출본)에서만 나온다.
  컴포넌트에 hex·px 하드코딩 금지 → CSS 변수로만 참조. 디자인을 바꾸려면 값이 아니라 토큰을 바꾼다.
- **스키마**: 슬롯(글자·이미지 자리)의 타입·최대 길이·비율, 출력 규격(사이즈·포맷·용량)은
  `templates/schemas/`가 유일한 진실의 원천(SSOT). max를 넘으면 임의로 자르지 않고 **렌더를 중단**한다.

## 소재 종류 (실제 렌더 가능한 캐러셀 3종)

| 코드 | 이름 | 테마색 | 내용 |
|---|---|---|---|
| **`auction`** | **경매 브리핑** | blue | 법원 경매 물건(감정가·최저매각가·유찰 등) 브리핑. 예: `content/auction-eunma.md` |
| **`aptarea`** | **단지 브리핑** | purple | 아파트 단지·미래가격 브리핑(시세·개요·호재·AI 예측). 예: `content/aptarea-unjeong.md` |
| **`ranking`** | **아파트 랭킹** | blue | 단지 랭킹(순위 뱃지·지수·미니차트·단지 사진). **메타/인스타 4:5 단독**(구글 소재 없음). 예: `content/ranking-seoul-lowindex.md` |

각 캐러셀 구성: **썸네일 → 콘텐츠(가변, N장) → 엔딩**.
콘텐츠 장수는 MD에 따라 달라지고, 총 장수와 pagination(`N/총`)은 카드 수에서 자동 산출한다(auction·aptarea = `buildCardList`, ranking = `buildRankingCardList`). 예: 콘텐츠 5장이면 총 7장(1/7~7/7).

- **`ranking` 특징**: 콘텐츠 카드는 배경 사진(`BgImage`) + 딤(`Dim`) 위에 순위·주소·단지명·미니차트·지수·설명을 얹는다. 헤더 텍스트색은 배경 밝기를 자동 감지하고, 라이트/다크 테마에 따라 딤(어두움/흰색)과 본문색이 함께 전환된다.
- **MD 작성법**: [docs/content-md-guide.md](./docs/content-md-guide.md) — 슬롯 매핑·규칙·예시.

## 파이프라인

```
templates/content/*.md (카피)  →  parseMd  →  config
        ↓
React 컴포넌트 (아톰 → 카드 3종 → 캐러셀), 색/폰트는 토큰 CSS 변수
        ↓
api (FastAPI) POST /render : 스키마 로드 → 슬롯·정책 검증 → 렌더
        ↓
Playwright가 RenderRoute(#capture-root)를 스키마 사이즈 그대로 캡처 → PNG/JPG 저장(용량 강제)
```

## 구조

```
api/                 FastAPI 백엔드 (렌더 오케스트레이션)
  main.py              POST /render 엔드포인트 (스키마 로드 → 검증 → 렌더)
  renderer.py          Playwright 캡처 로직 (사이즈·포맷·용량 강제, mode=light/dark)
  policy*.py           카피 표기 정책(기호 금지 등) 차단
  validation.py        슬롯 검증
templates/           Vite + React + TS 프론트엔드 (렌더 대상)
  content/*.md         소재 카피 (auction-eunma.md, aptarea-unjeong.md, ranking-seoul-lowindex.md)
  schemas/             슬롯·포맷 스키마 (SSOT, zod)
    slot.ts  formats.ts  examples/
  src/
    RenderRoute.tsx      ?template=&data=&mode= 로 받는 캡처용 라우트
    preview/PreviewPage  ?preview — MD 미리보기(마스터 캐러셀 M3 + 플랫폼 소재 M1/M2/M4 + 라이트/다크 토글; ranking은 4:5 캐러셀 단독)
    cards/               ThumbnailCard / ContentCard / EndingCard, Carousel
                         + 랭킹: RankThumbnailCard / RankContentCard / RankEndingCard, RankingCarousel
    components/          아톰 (BG, Container, Badge, Row, InfoArea, ButtonLarge, RichgoLogo …)
                         + 랭킹: RankContainer, RankInfoArea, MiniChart, Dim, BgImage
    formats/             플랫폼 소재(M1/M2/M4) — 콘텐츠+컴포넌트 조합
      FormatM1/M2/M4.tsx   비율별 히어로 레이아웃
      HeroInfo/HeroIllust/HeroBG.tsx  정보블록·일러스트·배경(공용)
      ScaledFormat.tsx     마스터밀도(2160) 조립 → 출력규격 스케일
      heroData.ts          캐러셀 config → 히어로 데이터(deriveHero)
    carousels/           auction.ts / aptarea.ts (config) + Storybook 스토리
    carousel/registry.ts 템플릿 id → 컴포넌트 매핑
    tokens.css           tokens.json에서 생성된 CSS 변수 (직접 수정 금지)
tokens/              tokens.json (피그마 Variables 추출물, 손수정 금지)
docs/                template-catalog.md, carousel-structure.md, design-guide.md, content-md-guide.md …
output/              렌더 결과 이미지 (gitignore)
fonts/  assets/      폰트·정적 에셋
```

## 플랫폼 출력 규격 (`schemas/formats.ts`)

| id | 비율 | 픽셀 | 게재 위치 |
|---|---|---|---|
| m1 | 1.91:1 | 2400×1256 | google_discover, gmail, gdn |
| m2 | 1:1 | 2160×2160 | google_all, meta_carousel |
| **m3** | 4:5 | 2160×2700 | instagram_feed **(마스터 = 캐러셀 카드)** |
| m4 | 9:16 | 1080×1920 | youtube_shorts, instagram_story_reels |
| insta-4x5 | 4:5 | 2160×2700 | instagram_feed **(랭킹 캐러셀 단독 — 구글 소재 없음)** |
| logo | 1:1 | 1200×1200 | google_logo |

m1/m2/m4 히어로 소재는 구현 완료(`src/formats/`, 아래 참고). logo(1200×1200)는 미구현.

## 플랫폼 소재 (M1/M2/M4)

M3(마스터=캐러셀)에서 **콘텐츠와 컴포넌트를 조합**해 채널별 단일 이미지 소재를 만든다.
각 포맷은 **한 장짜리 히어로**: `서브헤드라인 + 훅 + 설명 + 일러스트`(+ M4는 상단 로고·하단 CTA).

- **레이아웃**: M1 가로(좌 텍스트·우 일러스트) / M2 정사각(상 텍스트·하 일러스트) / M4 세로(로고 → 정보 → 일러스트 → CTA)
- **일관 타이포**: 내부를 항상 designW=2160(마스터)로 조립한 뒤 출력폭에 맞춰 스케일(M1 ×1.11, M2 ×1.0, M4 ×0.5) → 어느 비율에서도 토큰 크기가 흔들리지 않는다. (`ScaledFormat`)
- **일러스트 = 캐러셀 썸네일 매칭**: 배지 있으면(경매) 일러스트 이미지, 없으면(단지) `ThumbnailIllust` 변형 — 콘텐츠 MD의 config를 그대로 쓴다. (`HeroIllust`)
- **배경**: 다크 썸네일과 동일 처리(테마 블롭 + `surface-primary`). (`HeroBG`)
- **테마**: 라이트/다크 토글을 그대로 따른다.
- **프리뷰(`?preview`)**: `마스터 캐러셀(M3)` + `플랫폼 소재(M1·M2·M4)` 두 그룹(단지/경매)을 나열. m3·logo는 소재 목록에서 히든.

## 라이트 / 다크 테마

- 토큰에 다크 오버라이드를 등록해(`tokens.json`의 `color-dark`) `[data-theme='dark']` 블록으로 생성한다.
  라이트와 값이 다른 토큰만 등록하고 나머지는 `:root`를 상속한다.
- **프리뷰·쇼케이스**: 라이트/다크 토글로 즉시 전환(`html[data-theme]` 세팅 → CSS 변수 캐스케이드).
- **렌더 출력**: `?mode=dark`(또는 `/render` 요청 `"mode": "dark"`)로 다크 이미지를 출력한다.
  다크는 파일명에 `-dark` 접미사로 라이트와 분리 저장된다.

## 사전 준비

환경은 이미 세팅되어 있다 (Python 3.12 + uv, templates 의존성, Playwright chromium).

`.env`를 채운다:

```
ANTHROPIC_API_KEY=<your-key>
TEMPLATE_SERVER_URL=http://localhost:5173
OUTPUT_DIR=./output
```

## 로컬 실행

### 1) 프론트엔드 (렌더 대상) 개발 서버

```bash
cd templates
pnpm dev
```

`http://localhost:5173/` 에서 뜬다.

- **MD 미리보기**: `http://localhost:5173/?preview` (캐러셀 + 플랫폼 규격, 라이트/다크 토글)
- **캡처용 렌더 화면**:
  ```
  http://localhost:5173/?template=<id>&data=<base64(JSON)>&mode=<light|dark>
  ```

### 2) 백엔드 API

프로젝트 루트에서 (Python은 항상 `uv run`으로 실행):

```bash
uv run uvicorn api.main:app --reload --port 8000
```

- 헬스체크: `GET http://localhost:8000/health`
- 렌더: `POST http://localhost:8000/render`

렌더 요청 예:

```bash
curl -X POST http://localhost:8000/render \
  -H 'Content-Type: application/json' \
  -d '{
    "template_id": "smoke_tokens",
    "data": {"headline": "예시"},
    "mode": "dark"
  }'
```

> 렌더 파라미터(size/format/maxFileSizeKB)는 요청이 아니라 **스키마(SSOT)에서** 읽는다.
> 백엔드가 렌더할 때 프론트엔드 개발 서버(`TEMPLATE_SERVER_URL`)가 떠 있어야 한다.

## 디자인 토큰 & 폰트

- 디자인 값(색상/간격/타이포)은 `tokens/tokens.json`(피그마 추출본)이 SSOT.
  `pnpm run build:tokens` 로 `templates/src/tokens.css`(CSS 변수 + `.typo-*` 유틸)를 생성한다.
  컴포넌트는 hex·px 하드코딩 없이 이 변수/클래스만 사용한다.
- 폰트 **SUIT Variable**은 CDN 웹폰트로 로드한다(로컬 폰트 파일 없음).
  따라서 **렌더 환경에 인터넷 접근이 필요**하다. 오프라인이면 대체(fallback) 폰트로 렌더된다.

## 콘텐츠 표기 규칙 (카피/데이터)

- 연도 뒤에는 항상 "년"을 붙인다(MD에 없어도 파서가 자동 보정). `2024` → `2024년`.
- 화살표·아이콘성 특수문자(`→ ▲ ★` 등) 금지. 방향·비교는 단어로: `이하 / 이상 / 증가 / 예정`.
  (구글 SYMBOLS 정책. `api/policy.py`가 렌더 파이프라인에서 차단한다.)

## 현재 상태

- 캐러셀 3종(auction·aptarea·ranking)은 실제 렌더 가능. 콘텐츠는 `content/*.md`로 스왑한다.
- **랭킹 캐러셀 `ranking`**(메타/인스타 4:5 단독) — 사진+딤 배경 위 순위·지수·미니차트, 헤더 배경 밝기 자동 감지, 라이트/다크(흰 딤↔어두운 딤) 대응. 프리뷰에서 플랫폼 소재(M1/M2/M4)는 숨김.
- **플랫폼 소재 M1/M2/M4 구현**(`src/formats/`) — 캐러셀 콘텐츠에서 히어로를 도출하고 썸네일 일러스트를 매칭, 라이트/다크 대응.
- `registry`에는 토큰 배선 확인용 스모크 항목(`smoke_tokens`)만 등록. 캐러셀 카드는 프리뷰(MD→config) 경로로 렌더.
- logo(1200×1200) 규격은 미구현.
- 라이트/다크 테마는 프리뷰·쇼케이스·렌더 출력 전 구간 지원.
