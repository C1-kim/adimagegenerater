import { useEffect } from 'react'
import { getTemplate } from './carousel/registry'

/**
 * 렌더 라우트 스텁.
 *
 * Playwright가 여는 캡처 대상 화면. URL 쿼리로 템플릿 id와 슬롯 데이터를 받는다.
 *   ?template=<id>&data=<base64(JSON)>
 *
 * data는 base64로 인코딩된 JSON 슬롯 값 객체.
 * 캡처 대상 노드에는 고정 id(#render-node)를 부여한다 — renderer.py가 이 셀렉터로 캡처한다.
 *
 * 테마: ?mode=dark 이면 html[data-theme='dark']를 세팅해 다크 토큰으로 렌더한다(기본 light).
 * 지금은 슬롯 값을 텍스트로 나열하는 수준까지만. (실제 템플릿 렌더는 범위 밖)
 */

/**
 * 에러/미등록 폴백 상태에서 쓰는 노드 id.
 * 정상 캡처 대상은 템플릿 컴포넌트가 만드는 #capture-root 다 (api/renderer.py 셀렉터와 일치).
 */
export const RENDER_NODE_ID = 'render-node'

/** 렌더 테마. renderer.py가 ?mode= 로 전달. */
export type RenderMode = 'light' | 'dark'

interface ParsedQuery {
  templateId: string | null
  data: Record<string, unknown> | null
  mode: RenderMode
  error: string | null
}

/** base64(JSON) → 객체. 실패 시 error 채움. mode는 dark만 인정, 그 외 light. */
function parseQuery(search: string): ParsedQuery {
  const params = new URLSearchParams(search)
  const templateId = params.get('template')
  const rawData = params.get('data')
  const mode: RenderMode = params.get('mode') === 'dark' ? 'dark' : 'light'

  if (!templateId) {
    return { templateId: null, data: null, mode, error: 'template 쿼리 파라미터가 없다' }
  }
  if (!rawData) {
    return { templateId, data: null, mode, error: 'data 쿼리 파라미터가 없다' }
  }

  try {
    // base64 → UTF-8 JSON 문자열 → 객체
    const json = decodeURIComponent(escape(atob(rawData)))
    const data = JSON.parse(json) as Record<string, unknown>
    return { templateId, data, mode, error: null }
  } catch {
    return { templateId, data: null, mode, error: 'data 디코딩(base64 JSON) 실패' }
  }
}

export default function RenderRoute() {
  const { templateId, data, mode, error } = parseQuery(window.location.search)

  // 테마 적용: dark면 html[data-theme='dark'] 세팅(캡처 전 커밋 완료 보장 — Playwright가 fonts.ready까지 대기).
  // 렌더 페이지 배경도 테마 surface-primary로 깔아, 투명 배경을 쓰는 템플릿도 올바른 백드롭 위에서 캡처되게 한다.
  useEffect(() => {
    const root = document.documentElement
    if (mode === 'dark') root.dataset.theme = 'dark'
    else delete root.dataset.theme
    const bg = 'var(--color-background-surface-primary)'
    root.style.background = bg
    document.body.style.background = bg
    return () => {
      delete root.dataset.theme
      root.style.background = ''
      document.body.style.background = ''
    }
  }, [mode])

  // 캡처 대상 노드. 항상 이 id를 유지한다.
  const nodeStyle: React.CSSProperties = {
    // 사이즈/디자인 값은 실제 템플릿 컴포넌트가 토큰(CSS 변수)으로 정한다.
    // 스텁 단계에서는 최소 스타일만.
    display: 'inline-block',
    fontFamily: 'monospace',
    padding: 16,
    whiteSpace: 'pre-wrap',
  }

  if (error) {
    return (
      <div id={RENDER_NODE_ID} style={nodeStyle} data-state="error">
        RenderRoute 에러: {error}
      </div>
    )
  }

  const entry = templateId ? getTemplate(templateId) : undefined

  if (!entry) {
    // 아직 registry가 비어 있으므로 대부분 이 경로로 온다. 스텁 단계에서는 슬롯 값을 나열한다.
    return (
      <div id={RENDER_NODE_ID} style={nodeStyle} data-state="unregistered">
        {`template: ${templateId} (registry 미등록)\n`}
        {`data:\n${JSON.stringify(data, null, 2)}`}
      </div>
    )
  }

  // 등록된 경우: 실제 컴포넌트 렌더.
  // 캡처 대상 노드(#capture-root)는 템플릿 컴포넌트가 스키마 size로 직접 만든다.
  // renderer.py 는 #capture-root 를 캡처하므로 여기 wrapper 스타일은 캡처에 영향 없다.
  const Template = entry.component
  return (
    <div data-state="ready">
      <Template data={data ?? {}} size={entry.def.size} />
    </div>
  )
}
