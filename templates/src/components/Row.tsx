import lockPictogram from '../assets/figma/lock-pictogram.png'

/**
 * Row — Figma node 7:2558 (variants: default 7:1502, blur 7:2559)
 *
 * 라벨 + 값 + 선택적 인라인 배지 행. blur variant는 값 배지를 lock 픽토그램 + 블러 텍스트로.
 * Figma 변수 바인딩 값은 tokens.css 변수 사용. 변수 미바인딩 raw 지오메트리(컨테이너 폭/높이,
 * 일부 패딩 77.143/24, border 3.214px)는 Figma 값 그대로 재현(토큰 미바인딩 — 보고 대상).
 */
export type RowVariant = 'default' | 'blur'

export interface RowProps {
  label: string
  value: string
  variant?: RowVariant
  /** 값 옆 인라인 배지 텍스트(선택). blur variant에서는 블러 처리됨. */
  badgeText?: string
  showBadge?: boolean
  /** 하단 구분선(stroke). 리스트 마지막 행은 false로 숨긴다(Figma 기준). */
  showDivider?: boolean
}

function RowInlineBadge({ text, blurred }: { text: string; blurred: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--padding-h-compact)',
        paddingLeft: 24, // raw: Figma 미바인딩
        paddingRight: 24,
        paddingTop: 'var(--padding-h-compact)',
        paddingBottom: 'var(--padding-h-compact)',
        borderRadius: 'var(--radius-small)',
        background: 'var(--color-background-surface-intense)',
        flexShrink: 0,
      }}
    >
      {blurred && (
        <img src={lockPictogram} alt="" width={72} height={72} style={{ flexShrink: 0, display: 'block' }} />
      )}
      <span
        className="typo-row-badge"
        style={{
          color: 'var(--color-foreground-neutral-primary)',
          wordBreak: 'keep-all',
          // blur 토큰 var(--blur-row)(=40px, Figma 변수 Effect/Blur/Row).
          filter: blurred ? 'blur(var(--blur-row))' : undefined,
        }}
      >
        {text}
      </span>
    </div>
  )
}

export default function Row({ label, value, variant = 'default', badgeText, showBadge = true, showDivider = true }: RowProps) {
  const isBlur = variant === 'blur'
  return (
    <div
      data-node-id="7:2558"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%', // 부모 폭 채움(standalone 2160 / content 카드 2080 모두 대응)
        paddingLeft: 'var(--padding-v-standard)', // Figma가 H패딩에 paddingV/standard(78) 바인딩
        paddingRight: 'var(--padding-v-standard)',
        // 마지막 행은 stroke 숨김(Figma 기준)
        borderBottom: showDivider ? '3.214px solid var(--color-stroke-outline-standard)' : 'none',
        boxSizing: 'border-box',
      }}
    >
      {/* 라벨 컨테이너 (raw 지오메트리) */}
      <div style={{ display: 'flex', alignItems: 'center', height: 216, paddingLeft: 77.143, paddingRight: 77.143, width: 578.571, flexShrink: 0, boxSizing: 'border-box' }}>
        <span className="typo-label" style={{ color: 'var(--color-foreground-neutral-secondary)', wordBreak: 'keep-all' }}>
          {label}
        </span>
      </div>

      {/* 값 컨테이너 */}
      <div
        style={{
          display: 'flex',
          flex: '1 0 0',
          minWidth: 0,
          alignItems: 'center',
          gap: 'calc(var(--space-narrow) * 3)', // 값↔배지 간격 3배(24 → 72)
          paddingLeft: 'var(--padding-h-compact)',
          paddingRight: 'var(--padding-h-compact)',
        }}
      >
        {value !== '' && (
          <span className="typo-value" style={{ color: 'var(--color-foreground-neutral-primary)', wordBreak: 'keep-all' }}>
            {value}
          </span>
        )}
        {showBadge && badgeText && <RowInlineBadge text={badgeText} blurred={isBlur} />}
      </div>
    </div>
  )
}
