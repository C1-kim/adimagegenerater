// TEMP: 스모크 테스트용 임시 컴포넌트. 실제 템플릿 이식 시 제거.
import type { TemplateProps } from './registry'

/**
 * 스모크 테스트 전용 임시 컴포넌트. 실제 디자인이 아니다.
 *
 * 목적: 슬롯 값(headline, price 등)을 텍스트로 렌더해 관통 캡처가 되는지만 확인.
 * 주의: 여기 있는 색상/폰트는 토큰 미연동 상태의 임시값이다. CLAUDE.md 규칙 1을 따르지 않는
 *       throwaway 컴포넌트이며, 실제 템플릿 구현 시 삭제·대체한다.
 *
 * 캡처 대상 노드에 고정 id="capture-root" 와 스키마 size(w,h)를 인라인 스타일로 지정한다.
 * renderer.py 는 #capture-root 를 이 사이즈 그대로 캡처한다.
 */
export default function TestTemplate({ data, size }: TemplateProps) {
  return (
    <div
      id="capture-root"
      style={{
        // 스키마 size 그대로. 보정 금지. (임시 검증용 인라인 지정)
        width: size.w,
        height: size.h,
        boxSizing: 'border-box',
        // 아래는 캡처가 빈 이미지가 아님을 눈으로 확인하기 위한 임시 스타일 (토큰 아님).
        background: 'white',
        color: 'black',
        padding: 48,
        fontFamily: 'sans-serif',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{ fontSize: 12, opacity: 0.5 }}>[SMOKE TEST — 임시 렌더]</div>
      {Object.entries(data).map(([key, value]) => (
        <div key={key} style={{ display: 'flex', gap: 8 }}>
          <strong style={{ minWidth: 120 }}>{key}</strong>
          <span>{String(value)}</span>
        </div>
      ))}
    </div>
  )
}
