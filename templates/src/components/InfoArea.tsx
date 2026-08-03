/**
 * InfoArea — Figma node 3:1570 (variants: type1 3:1569, type2 3:1571, type3 7:1931)
 *
 * 콘텐츠 본문 텍스트 블록: 서브헤드라인 + 헤드라인 + 디스크립션.
 * 세 타입은 표시 슬롯/너비만 다르다:
 *  - type1: 서브 + 헤드라인 + 디스크립션 (모두)
 *  - type2: 서브 + 헤드라인 (+ 디스크립션 선택)
 *  - type3: (서브 선택) + 헤드라인 + 디스크립션
 * 슬롯이 제공되면 렌더한다. 값/색/간격/타이포는 tokens.css 변수만 사용. width 2160(raw 마스터).
 */
export type InfoAreaType = 'type1' | 'type2' | 'type3'

export interface InfoAreaProps {
  type?: InfoAreaType
  subheadline?: string
  headline: string
  description?: string
  /** 정렬. ending 카드는 center. (Figma InfoArea 배치 변형) */
  align?: 'start' | 'center'
}

const NODE_ID: Record<InfoAreaType, string> = {
  type1: '3:1569',
  type2: '3:1571',
  type3: '7:1931',
}

export default function InfoArea({ type = 'type1', subheadline, headline, description, align = 'start' }: InfoAreaProps) {
  const textAlign = align === 'center' ? ('center' as const) : ('left' as const)
  const subStyle = {
    color: 'var(--color-foreground-neutral-secondary)',
    wordBreak: 'keep-all' as const,
    whiteSpace: 'pre-line' as const, // 문자열의 \n을 줄바꿈으로
    margin: 0,
    textAlign,
  }
  return (
    <div
      data-node-id={NODE_ID[type]}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        gap: 'var(--space-standard)',
        width: 2160,
        paddingLeft: 'var(--padding-h-extra-wide)',
        paddingRight: 'var(--padding-h-extra-wide)',
        paddingTop: 'var(--padding-v-standard)',
        paddingBottom: 'var(--padding-v-standard)',
        boxSizing: 'border-box',
      }}
    >
      {subheadline != null && (
        <p className="typo-subtitle" style={subStyle}>
          {subheadline}
        </p>
      )}
      <p
        className="typo-headline"
        style={{ color: 'var(--color-foreground-neutral-primary)', wordBreak: 'keep-all', whiteSpace: 'pre-line', margin: 0, width: '100%', textAlign }}
      >
        {headline}
      </p>
      {description != null && (
        <p className="typo-subtitle" style={{ ...subStyle, width: '100%' }}>
          {description}
        </p>
      )}
    </div>
  )
}
