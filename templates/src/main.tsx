import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './tokens.css'
import App from './App.tsx'
import RenderRoute from './RenderRoute.tsx'
import PreviewPage from './preview/PreviewPage.tsx'

// 라우터 패키지 없이 쿼리로 분기.
const params = new URLSearchParams(window.location.search)
function pickRoute(): ReactNode {
  if (params.has('template')) return <RenderRoute /> // 캡처용 렌더 라우트
  if (params.has('preview')) return <PreviewPage /> // MD 미리보기 페이지
  return <App />
}

createRoot(document.getElementById('root')!).render(<StrictMode>{pickRoute()}</StrictMode>)
