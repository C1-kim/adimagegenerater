import type { ReactNode } from 'react'
import blobBlue from '../assets/figma/bg-blob-blue.svg'
import blobYellow from '../assets/figma/bg-blob-yellow.svg'

/**
 * BG — Figma node 20:6701 (variants: blue 20:2810, yellow 20:6702)
 *
 * 카드 배경 테마(2160×2700): 색 블롭(그라디언트 에셋) + blur + 하단 화이트 페이드.
 * 주의(근사 구현): Figma 원본은 9열 backdrop-blur + hypot()/컨테이너단위 회전 등 매우 복잡하다.
 *  실측 대조 대상이 아니며, 여기서는 블롭 에셋 + blur 토큰 + 화이트 그라디언트로 시각 근사한다.
 *  blur는 토큰 var(--blur-strong)(=225px, Figma 변수 Effect/Blur/Strong).
 */
export type BGVariant = 'blue' | 'yellow'

export interface BGProps {
  variant?: BGVariant
  children?: ReactNode
}

export default function BG({ variant = 'blue', children }: BGProps) {
  const isYellow = variant === 'yellow'
  return (
    <div
      data-node-id="20:6701"
      style={{ position: 'relative', width: 2160, height: 2700, overflow: 'hidden', background: '#ffffff' }}
    >
      {/* 색 블롭 (그라디언트 에셋) — blur 토큰으로 부드럽게 */}
      <img
        src={isYellow ? blobYellow : blobBlue}
        alt=""
        aria-hidden
        style={{
          position: 'absolute',
          width: '160%',
          height: '70%',
          top: isYellow ? '40%' : '-15%',
          left: isYellow ? '-55%' : '-45%',
          filter: 'blur(var(--blur-strong))',
          transform: 'rotate(150deg)',
        }}
      />
      {/* 하단 화이트 페이드 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(255,255,255,0), #ffffff)',
          pointerEvents: 'none',
        }}
      />
      {/* 콘텐츠 슬롯 */}
      {children != null && <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>{children}</div>}
    </div>
  )
}
