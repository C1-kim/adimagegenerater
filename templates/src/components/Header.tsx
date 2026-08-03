import logoMark from '../assets/figma/header-logo-mark.svg'

/**
 * Header — Figma node 7:45
 *
 * 카드 헤더: 브랜드 로고 마크(집 심볼) + 타이틀 텍스트.
 * (temp 브리프의 "pagination"은 이 노드에 없음 — 로고 + 타이틀 구조.)
 * gap/색/타이포는 tokens.css 변수. 로고 마크 크기 108.267×85.067(raw 지오메트리).
 */
export interface HeaderProps {
  title: string
}

export default function Header({ title }: HeaderProps) {
  return (
    <div
      data-node-id="7:45"
      style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-standard)' }}
    >
      <img src={logoMark} alt="" width={108.267} height={85.067} style={{ display: 'block', flexShrink: 0 }} />
      <span
        className="typo-header-title"
        style={{ color: 'var(--color-foreground-neutral-primary)', wordBreak: 'keep-all', whiteSpace: 'nowrap' }}
      >
        {title}
      </span>
    </div>
  )
}
