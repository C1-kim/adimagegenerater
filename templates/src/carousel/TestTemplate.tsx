// TEMP: 스모크 테스트용 임시 컴포넌트. 실제 템플릿 이식 시 제거.
import type { TemplateProps } from './registry'

/**
 * 스모크 테스트 전용 임시 컴포넌트. 실제 디자인이 아니다.
 *
 * 목적: tokens.css 의 CSS 변수/유틸 클래스가 실제로 적용되는지 확인한다.
 *   - 배경: --color-background-surface-intense
 *   - 텍스트: --color-foreground-neutral-primary
 *   - 헤드라인: .typo-headline 유틸 클래스 (SUIT Variable 폰트)
 * hex·px 하드코딩 없이 토큰 변수만 사용한다(캡처 사이즈 인라인 지정 제외). (CLAUDE.md 규칙 1)
 *
 * 캡처 대상 노드에 고정 id="capture-root" 와 스키마 size(w,h)를 인라인 지정한다.
 */
export default function TestTemplate({ data, size }: TemplateProps) {
  return (
    <div
      id="capture-root"
      style={{
        // 스키마 size 그대로. 보정 금지. (캡처 크기만 인라인)
        width: size.w,
        height: size.h,
        boxSizing: 'border-box',
        // 디자인 값은 전부 토큰 변수에서.
        background: 'var(--color-background-surface-intense)',
        color: 'var(--color-foreground-neutral-primary)',
        padding: 'var(--padding-h-large)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-standard)',
      }}
    >
      <div className="typo-headline">{String(data.headline ?? '헤드라인')}</div>
      {Object.entries(data)
        .filter(([key]) => key !== 'headline')
        .map(([key, value]) => (
          <div key={key} style={{ display: 'flex', gap: 'var(--space-narrow)' }}>
            <strong className="typo-label">{key}</strong>
            <span className="typo-value">{String(value)}</span>
          </div>
        ))}
    </div>
  )
}
