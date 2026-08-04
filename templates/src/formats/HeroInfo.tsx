import type { HeroData } from './heroData'

/**
 * HeroInfo — 히어로 정보 블록: 서브헤드라인 + 훅(헤드라인) + 디스크립션.
 * InfoArea type1과 같은 위계(서브=subtitle/muted, 훅=headline/primary, 설명=subtitle/muted).
 * 정렬만 포맷별로 다르다(M1 좌측정렬 / M2·M4 중앙). 값·색·간격·타이포는 토큰만.
 */
export default function HeroInfo({ hero, align, scale = 1 }: { hero: HeroData; align: 'start' | 'center'; scale?: number }) {
  const textAlign: 'center' | 'left' = align === 'center' ? 'center' : 'left'
  const alignItems: 'center' | 'flex-start' = align === 'center' ? 'center' : 'flex-start'
  // 폰트 크기만 토큰 기준으로 배율(나머지 타이포 속성은 유틸 클래스 유지).
  const fs = (varName: string) => (scale === 1 ? undefined : `calc(var(${varName}) * ${scale})`)
  const muted: React.CSSProperties = {
    margin: 0,
    color: 'var(--color-foreground-neutral-secondary)',
    textAlign,
    whiteSpace: 'pre-line',
    wordBreak: 'keep-all',
    fontSize: fs('--typo-subtitle-size'),
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems, gap: 'var(--space-standard)' }}>
      <p className="typo-subtitle" style={muted}>
        {hero.subheadline}
      </p>
      <p
        className="typo-headline"
        style={{ margin: 0, color: 'var(--color-foreground-neutral-primary)', textAlign, whiteSpace: 'pre-line', wordBreak: 'keep-all', fontSize: fs('--typo-headline-size') }}
      >
        {hero.hook}
      </p>
      <p className="typo-subtitle" style={muted}>
        {hero.description}
      </p>
    </div>
  )
}
