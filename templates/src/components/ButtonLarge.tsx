/**
 * ButtonLarge — Figma node 7:2514
 *
 * CTA 버튼. semantic-core 배경 + button/overlay 그라디언트, on-button 텍스트.
 * 값 전부 tokens.css 변수. blur는 규칙1대로 --blur-standard(Figma raw 171.429px와 불일치 — 보고).
 * border는 Figma에서 width 0(border-0)이라 미표시.
 */
export interface ButtonLargeProps {
  label: string
}

export default function ButtonLarge({ label }: ButtonLargeProps) {
  return (
    <div
      data-node-id="7:2514"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-compact)',
        paddingLeft: 'var(--padding-h-large)',
        paddingRight: 'var(--padding-h-large)',
        paddingTop: 'var(--padding-v-large)',
        paddingBottom: 'var(--padding-v-large)',
        borderRadius: 'var(--radius-large)',
        // semantic-core 위에 (투명) button/overlay 그라디언트
        background:
          'linear-gradient(90deg, var(--color-button-overlay), var(--color-button-overlay)), var(--color-foreground-semantic-core)',
        backdropFilter: 'blur(var(--blur-standard))',
        WebkitBackdropFilter: 'blur(var(--blur-standard))',
      }}
    >
      <span
        className="typo-button"
        style={{ color: 'var(--color-foreground-on-button)', textAlign: 'right', wordBreak: 'keep-all' }}
      >
        {label}
      </span>
    </div>
  )
}
