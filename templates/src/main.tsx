import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './tokens.css'
import App from './App.tsx'
import RenderRoute from './RenderRoute.tsx'

// 라우터 패키지 없이 쿼리로 분기: ?template=... 이 있으면 캡처용 렌더 라우트.
const isRenderRoute = new URLSearchParams(window.location.search).has('template')

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isRenderRoute ? <RenderRoute /> : <App />}</StrictMode>,
)
