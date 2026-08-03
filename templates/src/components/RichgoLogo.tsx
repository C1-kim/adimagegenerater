import logoSrc from '../assets/figma/richgo-logo.svg'

/**
 * RichgoLogo — Figma node 7:2521
 *
 * 브랜드 로고. Figma에서 내보낸 벡터 에셋을 그대로 렌더(색은 로고 에셋 고유 — 토큰 대상 아님).
 * 원본 크기 544×160(px, 마스터 스케일).
 */
export interface RichgoLogoProps {
  /** 렌더 높이(px). 기본 160(마스터). 폭은 비율 유지. */
  height?: number
}

const RATIO = 544 / 160

export default function RichgoLogo({ height = 160 }: RichgoLogoProps) {
  return (
    <img
      src={logoSrc}
      alt="Richgo"
      data-node-id="7:2521"
      style={{ height, width: height * RATIO, display: 'block' }}
    />
  )
}
