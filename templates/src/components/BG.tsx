import type { ReactNode } from 'react'
import blobBlue from '../assets/figma/bg-blob-blue.svg'
import blobPurple from '../assets/figma/bg-blob-purple.svg'

/**
 * BG — Figma node 20:6701 (variants: blue 20:2810, purple 20:6702)
 *
 * 카드 배경 테마(2160×2700).
 *  - blue: 회전 블롭 + blur + 하단 화이트 페이드
 *  - purple: 상단 라벤더 라디얼(Figma purple 변형 20:6702, 중첩 구조 그대로 재현)
 * 루트는 overflow hidden(Figma overflow-clip).
 */
export type BGVariant = 'blue' | 'purple'

export interface BGProps {
  variant?: BGVariant
  children?: ReactNode
}

export default function BG({ variant = 'blue', children }: BGProps) {
  return (
    <div
      data-node-id="20:6701"
      style={{ position: 'relative', width: 2160, height: 2700, overflow: 'hidden', background: 'var(--color-background-surface-primary)' }}
    >
      {variant === 'purple' ? (
        // Figma 20:6702 구조: 블롭 컨테이너(상단) + 내부 이미지가 컨테이너보다 크게 오버플로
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
