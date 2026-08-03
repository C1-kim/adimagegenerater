/**
 * Badge — Figma node 20:2719 (variants: blue 7:1953, gray 20:2720)
 *
 * 라벨 텍스트 + 색 테마(그림자) 배지.
 * 디자인 값은 tokens.css 변수/유틸만 사용. 변형은 variant prop.
 *
 * 주의(토큰 밖 raw 효과):
 *  - box-shadow: tokens에 shadow 토큰 카테고리가 없어 Figma 효과값을 그대로 사용.
 *  - backdrop-blur: 규칙1대로 유일 blur 토큰 var(--blur-standard) 사용.
 *    (Figma raw 값 30.2px ≠ 토큰 60px — 값 불일치 보고 대상)
 */
export type BadgeVariant = 'blue' | 'gray'

export interface BadgeProps {
  label: string
  variant?: BadgeVariant
}

// 변형별 그림자 (Figma 효과값 — 토큰 카테고리 없음)
const SHADOW: Record<BadgeVariant, string> = {
  blue: '0px 0px 104px 0px rgba(164,195,247,0.6)',
  gray: '0px 0px 104px 0px rgba(170,170,170,0.31)',
}

export default function Badge({ label, variant = 'blue' }: BadgeProps) {
  return (
    <div
      data-node-id="20:2719"
      style={{
        display: 'inline-flex', // 내용에 맞게 hug (Figma auto width)
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-narrow)',
        paddingLeft: 'var(--padding-h-medium)',
        paddingRight: 'var(--padding-h-medium)',
        paddingTop: 'var(--padding-v-compact)',
        paddingBottom: 'var(--padding-v-compact)',
        borderRadius: 'var(--radius-medium)',
        background: 'var(--color-background-surface-badge)',
        backdropFilter: 'blur(var(--blur-standard))',
        WebkitBackdropFilter: 'blur(var(--blur-standard))',
        boxShadow: SHADOW[variant],
      }}
    >
      <span
        className="typo-badge-label"
        style={{ color: 'var(--color-foreground-neutral-primary)', wordBreak: 'keep-all' }}
      >
        {label}
      </span>
    </div>
  )
}
