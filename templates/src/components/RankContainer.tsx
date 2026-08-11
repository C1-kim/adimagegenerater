/**
 * RankContainer — Figma node 221:3123 (순위 뱃지)
 *
 * 원형 뱃지 안에 순위 숫자 하나. 색은 rank에서 자동 도출한다.
 *   rank===1 → 금 / ===2 → 은 / ===3 → 동 / 그 외(4 이상) → 다크
 * 숫자 폰트·흰색은 tokens.css 변수/유틸만 사용(규칙: 하드코딩 금지).
 *
 * 주의(토큰 밖 raw 색):
 *  - 뱃지 4색(금·은·동·다크)과 겉 링색은 현재 피그마 토큰에 없다.
 *    아래 RANK_COLORS 로컬 상수 한 곳에만 모아둔다(순위 뱃지 전용).
 */

/** 순위 → 색 티어. rank 값에서 자동 도출한다(별도 state prop 없음). */
type RankTier = 'gold' | 'silver' | 'bronze' | 'dark'

// 피그마 토큰 미포함, 순위 뱃지 전용 로컬 색(여기 한 곳에만 둔다).
const RANK_COLORS: Record<RankTier, string> & { ring: string } = {
  gold: '#f9b005',
  silver: '#9ca2ab',
  bronze: '#c78064',
  dark: '#2e434e',
  // 겉 링(16px). 피그마 실측 rgba.
  ring: 'rgba(255,255,255,0.23)',
}

/** 1/2/3위는 금/은/동, 4위 이상은 다크. */
function tierOf(rank: number): RankTier {
  if (rank === 1) return 'gold'
  if (rank === 2) return 'silver'
  if (rank === 3) return 'bronze'
  return 'dark'
}

export interface RankContainerProps {
  /** 순위(1, 2, 3, 4, 5 …). 표시 숫자는 항상 이 값 그대로. */
  rank: number
}

export default function RankContainer({ rank }: RankContainerProps) {
  const tier = tierOf(rank)
  return (
    <div
      data-node-id="221:3123"
      style={{
        display: 'flex',
        alignItems: 'center', // 세로 중앙
        justifyContent: 'center', // 가로 중앙
        width: 140,
        height: 140,
        borderRadius: 999, // 완전 원
        border: `16px solid ${RANK_COLORS.ring}`, // 겉 링
        background: RANK_COLORS[tier],
        boxSizing: 'border-box', // 링 포함 140×140 유지
        flexShrink: 0,
      }}
    >
      <span
        className="typo-value"
        style={{ color: 'var(--color-foreground-on-button)' }} // 항상 흰색
      >
        {rank}
      </span>
    </div>
  )
}
