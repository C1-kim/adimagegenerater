# ad-factory

피그마로 만든 광고 소재 템플릿(캐러셀/구글/메타)을 React 컴포넌트로 이식하고,
텍스트·이미지 슬롯만 교체해 Playwright로 지정 사이즈 이미지를 렌더링하는 파이프라인.

디자인 가이드는 프롬프트가 아니라 **토큰 파일 + 슬롯 스키마**로 강제한다.
개발 규칙은 [CLAUDE.md](./CLAUDE.md) 참고.

## 구조

```
api/                 FastAPI 백엔드 (렌더 오케스트레이션)
  main.py              POST /render 엔드포인트
  renderer.py          Playwright 캡처 로직
templates/           Vite + React + TS 프론트엔드 (렌더 대상)
  schemas/             슬롯·템플릿 스키마 (단일 진실 원천, zod)
    slot.ts
    examples/carousel-case-a.ts
  src/
    RenderRoute.tsx    ?template=&data= 로 받는 캡처용 라우트
    carousel/registry.ts  템플릿 id → 컴포넌트 매핑
tokens/              tokens.json (피그마 Variables 추출물, 손수정 금지)
docs/                template-catalog.md, design-guide.md
output/              렌더 결과 PNG (gitignore)
fonts/  assets/      폰트·정적 에셋
```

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
캡처용 렌더 화면은 쿼리로 접근한다:

```
http://localhost:5173/?template=<id>&data=<base64(JSON)>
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
    "template_id": "carousel-case-a",
    "size": {"w": 1080, "h": 1080},
    "data": {"headline": "예시", "subcopy": "예시", "cta": "지금 구매"}
  }'
```

> 백엔드가 렌더할 때 프론트엔드 개발 서버(`TEMPLATE_SERVER_URL`)가 떠 있어야 한다.

## 디자인 토큰 & 폰트

- 디자인 값(색상/간격/타이포)은 `tokens/tokens.json`(피그마 추출본)이 SSOT.
  `pnpm run build:tokens` 로 `templates/src/tokens.css`(CSS 변수 + `.typo-*` 유틸)를 생성한다.
  컴포넌트는 hex·px 하드코딩 없이 이 변수/클래스만 사용한다.
- 폰트 **SUIT Variable**은 CDN 웹폰트로 로드한다(로컬 폰트 파일 없음).
  따라서 **렌더 환경에 인터넷 접근이 필요**하다. 오프라인이면 대체(fallback) 폰트로 렌더된다.

## 현재 상태 (스켈레톤)

- 슬롯 검증(`validate_slots`)은 흐름만 잡힌 스텁 — 스키마 기준 검증 미연동
- `registry`는 비어 있음 — 실제 템플릿 컴포넌트 미구현
- `tokens/tokens.json` 미생성 — 피그마 추출 전이므로 디자인 값은 플레이스홀더
