/**
 * WeekLabel — Figma node 241:4167 (Calendar 요일 헤더)
 *
 * 일~토 7칸, 다크 네이비 바 + 흰 텍스트. 칸 사이 흰색 반투명 구분선.
 * 높이는 부모(Calendar)가 정한다. 폭은 7등분(flex-1).
 *
 * 주의(토큰 밖 raw 색):
 *  - 바 배경 네이비(#18253d)는 Figma navy/900. 대응 "배경" 토큰이 없어(값은 neutral-primary와 같지만
 *    의미가 전경색이라) 로컬 상수로 둔다. 구분선(흰 16%)도 토큰 없음.
 */

// 달력 전용 로컬 색(토큰 미포함, 여기 한 곳).
const CAL_NAVY = '#18253d' // 요일 헤더 바 (Figma navy/900)
const CAL_DIVIDER = 'rgba(255, 255, 255, 0.16)' // 칸 구분선 (white/16)

const DAYS = ['일', '월', '화', '수', '목', '금', '토'] as const

export default function WeekLabel() {
  return (
    <div data-node-id="241:4167" style={{ display: 'flex', alignItems: 'center', width: '100%', height: '100%' }}>
      {DAYS.map((d, i) => (
        <div
          key={d}
          style={{
            flex: '1 0 0',
            minWidth: 0,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: CAL_NAVY,
            borderRight: i < 6 ? `4px solid ${CAL_DIVIDER}` : undefined, // 마지막 칸은 구분선 없음
            overflow: 'hidden',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingLeft: 32, paddingRight: 32, paddingTop: 24, paddingBottom: 24, width: '100%' }}>
            {/* SUIT Heavy 54, 흰색 */}
            <span style={{ fontFamily: 'var(--typo-value-family)', fontWeight: 900, fontSize: 54, lineHeight: '77px', letterSpacing: '-1.08px', color: 'var(--color-foreground-on-button)', textAlign: 'center', width: '100%' }}>
              {d}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
