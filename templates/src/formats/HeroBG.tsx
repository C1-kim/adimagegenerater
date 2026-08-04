import type { ReactNode } from 'react'
import blobBlue from '../assets/figma/bg-blob-blue.svg'
import blobPurple from '../assets/figma/bg-blob-purple.svg'
import type { Theme } from '../cards/types'

/**
 * HeroBG — 임의 크기(w×h)의 테마 배경. 썸네일/엔딩이 쓰는 BG(2160×2700 고정)와
 * 동일한 처리를 크기만 파라미터화해 재현한다(퍼센트 기반이라 비율이 달라도 적용).
 *   - blue: 회전 블롭 + blur(--blur-strong) + 하단 surface-primary 페이드
 *   - purple: 상단 라벤더 라디얼 블롭(중첩 구조 그대로)
 * 베이스는 surface-primary(라이트=흰색 / 다크=#070913) → 다크 썸네일 배경과 동일.
 */
export interface HeroBGProps {
  w: number
  h: number
  theme: Theme
  children?: ReactNode
}

export default function HeroBG({ w, h, theme, children }: HeroBGProps) {
  return (
    <div style={{ position: 'relative', width: w, height: h, overflow: 'hidden', background: 'var(--color-background-surface-primary)' }}>
      {theme === 'purple' ? (
        <div style={{ position: 'absolute', top: '-14.44%', right: '-18.77%', bottom: '62.59%', left: '-18.77%' }}>
          <div style={{ position: 'absolute', top: '-85.71%', right: '-40.39%', bottom: '-85.71%', left: '-40.39%' }}>
            <img src={blobPurple} alt="" aria-hidden style={{ display: 'block', width: '100%', height: '100%' }} />
          </div>
        </div>
      ) : (
        <>
          <img
            src={blobBlue}
            alt=""
            aria-hidden
            style={{
              position: 'absolute',
              width: '160%',
              height: '70%',
              top: '-15%',
              left: '-45%',
              filter: 'blur(var(--blur-strong))',
              transform: 'rotate(150deg)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, transparent, var(--color-background-surface-primary))',
              pointerEvents: 'none',
            }}
          />
        </>
      )}
      {children != null && <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>{children}</div>}
    </div>
  )
}
