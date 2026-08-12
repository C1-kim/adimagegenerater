import BG from '../components/BG'
import Container from '../components/Container'
import InfoArea from '../components/InfoArea'
import ThumbnailIllust from '../components/ThumbnailIllust'
import rankGlow from '../assets/figma/rank-glow.svg'
import type { RankCardCommon, RankThumbnailData } from './types'

/**
 * RankThumbnailCard — Figma 221:3297 (rankingcarousel/thumbnail)
 *
 * BG(purple) 위에 Container(헤더) + 일러영역(글로우 + 랭킹 일러) + InfoArea(type1).
 * 좌표는 Figma 실측: paddingTop120 → Container(h301) → gap80 → 일러(h880) → gap80 → InfoArea.
 * 아톰 재사용(BG/Container/InfoArea/ThumbnailIllust). 신규 컴포넌트 재작성 없음.
 */
export interface RankThumbnailCardProps extends RankCardCommon, RankThumbnailData {}

// 글로우: Figma Ellipse(1210×880)에 blur 확장 inset(-34.09% 상하 / -24.79% 좌우) 적용.
const GLOW_W = 1210
const GLOW_H = 880

export default function RankThumbnailCard({ brandLabel, pagination, dateBadge, hook, sub }: RankThumbnailCardProps) {
  return (
    <BG variant="purple">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 80, width: 2160, paddingTop: 120, boxSizing: 'border-box' }}>
        <Container title={brandLabel} pagination={pagination} />

        {/* 일러영역(y501, h880): 뒤 글로우 + 랭킹 3D 일러(빌딩+메달+돋보기) 중앙 */}
        <div style={{ position: 'relative', height: GLOW_H, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* 글로우: 중앙 상단, blur 확장분 포함해 절대배치 */}
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: GLOW_W, height: GLOW_H }}>
            <img src={rankGlow} alt="" aria-hidden style={{ position: 'absolute', top: '-34.09%', bottom: '-34.09%', left: '-24.79%', right: '-24.79%', width: 'auto', height: 'auto', display: 'block' }} />
          </div>
          {/* 일러는 글로우(absolute) 위에 와야 한다 — positioned+zIndex로 최상단 고정(안 그러면 글로우가 덮어 어두워짐) */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <ThumbnailIllust variant="랭킹" height={GLOW_H} />
          </div>
        </div>

        {/* InfoArea(y1461): 기준일(sub) + 훅(head) + 설명(desc) */}
        <InfoArea type="type1" subheadline={dateBadge} headline={hook} description={sub} />
      </div>
    </BG>
  )
}
