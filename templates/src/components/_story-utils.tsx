import type { ReactNode } from 'react'

/**
 * 스토리북 미리보기 축소 데코레이터.
 * 컴포넌트 자체엔 scale을 넣지 않고, 여기서만 transform: scale로 축소한다(규칙3).
 * 실제 크기 배지 "W×H · P%"를 함께 표시한다.
 */
export function Scaled({
  width,
  height,
  scale,
  children,
}: {
  width: number
  height: number
  scale: number
  children: ReactNode
}) {
  const pct = Math.round(scale * 100)
  return (
    <figure style={{ margin: 0, display: 'inline-block' }}>
      <figcaption
        style={{
          fontFamily: 'ui-monospace, Consolas, monospace',
          fontSize: 13,
          color: '#6b6375',
          marginBottom: 8,
        }}
      >
        {width}×{height} · {pct}%
      </figcaption>
      <div style={{ width: width * scale, height: height * scale, overflow: 'hidden' }}>
        <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}>{children}</div>
      </div>
    </figure>
  )
}

/** 여러 베리언트를 한 화면에 세로로 나열. */
export function Stack({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'flex-start', padding: 24 }}>{children}</div>
}
