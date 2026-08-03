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
}

const NODE_ID: Record<InfoAreaType, string> = {
  type1: '3:1569',
  type2: '3:1571',
  type3: '7:1931',
}

export default function InfoArea({ type = 'type1', subheadline, headline, description }: InfoAreaProps) {
  const subStyle = { color: 'var(--color-foreground-neutral-secondary)', wordBreak: 'keep-all' as const, margin: 0 }
  return (
    <div
      data-node-id={NODE_ID[type]}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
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
        style={{ color: 'var(--color-foreground-neutral-primary)', wordBreak: 'keep-all', margin: 0, width: '100%' }}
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
