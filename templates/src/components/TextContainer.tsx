/**
 * TextContainer — Figma 세트 241:4935 (Default 26:2987 / Variant2 241:4936)
 *
 * 둥근 서라운드 박스.
 *  - Default: 본문 한 덩어리(기존).
 *  - Variant2(241:4936): 타이틀 + 본문 + 라벨 뱃지 wrap 리스트(가변).
 * 토큰 미바인딩이 많아 아래는 raw 재현 + 보고 대상:
 *  - bg: Figma 변수 Slate/500-06(#56698f0f) — tokens에 이름 없음. 값이 동일한
 *    --color-background-surface-intense 로 매핑(이름 불일치 보고).
 *  - radius 48 / padding 96·72 / gap 32 / 폰트(72·52·60px): tokens 스케일에 없는 raw 값.
 *    (뱃지 54px는 Typo/Row Badge, radius-small/padding-h-compact 는 토큰 사용.)
 */
export type TextContainerVariant = 'Default' | 'Variant2'

export interface TextContainerProps {
  variant?: TextContainerVariant
  /** Default 본문. */
  text?: string
  /** Variant2 타이틀. */
  title?: string
  /** Variant2 본문(\n 줄바꿈). */
  body?: string
  /** Variant2 라벨 뱃지(가변, wrap). */
  badges?: string[]
}

// 컨테이너 공통 스타일(Default·Variant2 동일 박스).
const boxBase: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  width: 1920, // raw
  paddingLeft: 96, // raw (토큰 없음)
  paddingRight: 96,
  paddingTop: 72,
  paddingBottom: 72,
  borderRadius: 48, // raw (토큰 없음)
  background: 'var(--color-background-surface-intense)', // = Slate/500-06 값
  boxSizing: 'border-box',
}

export default function TextContainer({ variant = 'Default', text, title, body, badges }: TextContainerProps) {
  if (variant === 'Variant2') {
    return (
      <div data-node-id="241:4936" style={{ ...boxBase, justifyContent: 'flex-start', gap: 32 }}>
        {/* 타이틀: SUIT SemiBold 52, secondary */}
        {title != null && (
          <p style={{ margin: 0, width: '100%', fontFamily: 'var(--typo-badge-label-family)', fontWeight: 600, fontSize: 52, lineHeight: 1.5, letterSpacing: '-1.04px', color: 'var(--color-foreground-neutral-secondary)', wordBreak: 'keep-all', textAlign: 'left' }}>
            {title}
          </p>
        )}
        {/* 본문: SUIT SemiBold 60, secondary (\n → 줄바꿈) */}
        {body != null && (
          <p style={{ margin: 0, width: '100%', fontFamily: 'var(--typo-badge-label-family)', fontWeight: 600, fontSize: 60, lineHeight: 1.5, letterSpacing: '-1.2px', color: 'var(--color-foreground-neutral-secondary)', whiteSpace: 'pre-line', wordBreak: 'keep-all', textAlign: 'left' }}>
            {body}
          </p>
        )}
        {/* 라벨 뱃지: flex-wrap gap32. 각 뱃지 bg surface-intense, radius-small, px24 py(compact) */}
        {badges != null && badges.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start', width: '100%' }}>
            {badges.map((label, i) => (
              <div
                key={`${label}-${i}`}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--padding-h-compact)', paddingLeft: 24, paddingRight: 24, paddingTop: 'var(--padding-h-compact)', paddingBottom: 'var(--padding-h-compact)', borderRadius: 'var(--radius-small)', background: 'var(--color-background-surface-intense)', flexShrink: 0 }}
              >
                <span style={{ fontFamily: 'var(--typo-badge-label-family)', fontWeight: 600, fontSize: 54, lineHeight: '77px', letterSpacing: '-1.08px', color: 'var(--color-foreground-neutral-primary)', whiteSpace: 'nowrap' }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Default(기존): 본문 한 덩어리. 1~2줄이어도 3줄 기준 높이로 고정.
  return (
    <div
      data-node-id="26:2987"
      style={{ ...boxBase, justifyContent: 'flex-start', minHeight: 468 }}
    >
      <p
        style={{
          margin: 0,
          width: '100%',
          fontFamily: 'var(--typo-badge-label-family)',
          fontWeight: 600,
          fontSize: 72,
          lineHeight: 1.5,
          letterSpacing: '-1.44px',
          color: 'var(--color-foreground-neutral-secondary)',
          wordBreak: 'keep-all',
          textAlign: 'left',
        }}
      >
        {text}
      </p>
    </div>
  )
}
