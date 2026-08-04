import type { ReactNode } from 'react'

/**
 * ScaledFormat — 포맷 내부를 마스터 밀도(designW=2160)로 조립한 뒤 출력 픽셀로 스케일.
 *
 * 타이포/간격 토큰은 2160-wide 마스터 기준 px로 확정돼 있어, 폭이 다른 포맷에서
 * 그대로 쓰면 상대 크기가 흔들린다. 그래서 내부는 항상 designW(2160)로 조립하고,
 * scale = outW/designW 로 출력 규격(outW×outH)에 맞춘다.
 *   - m1 2400폭 → scale 1.111,  m2 2160폭 → 1.0,  m4 1080폭 → 0.5
 * 캡처 대상 노드에는 id를 부여할 수 있다(렌더 파이프라인 #capture-root).
 */
export interface ScaledFormatProps {
  outW: number // 출력 폭(px, formats 스키마)
  outH: number // 출력 높이(px, formats 스키마)
  designW?: number // 내부 조립 폭(기본 2160 = 마스터)
  id?: string
  children: ReactNode
}

export default function ScaledFormat({ outW, outH, designW = 2160, id, children }: ScaledFormatProps) {
  const scale = outW / designW
  const designH = outH / scale // 스케일 후 outH가 되도록 역산
  return (
    <div id={id} style={{ width: outW, height: outH, overflow: 'hidden', position: 'relative' }}>
      <div style={{ width: designW, height: designH, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </div>
  )
}
