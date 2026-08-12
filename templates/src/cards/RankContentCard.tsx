import BgImage from '../components/BgImage'
import Dim from '../components/Dim'
import Container from '../components/Container'
import RankInfoArea from '../components/RankInfoArea'
import type { RankCardCommon, RankContentData } from './types'

/**
 * RankContentCard — Figma 221:2980 (rankingcarousel/content)
 *
 * 배경 사진(BgImage) + 딤(Dim)을 카드 전체에 absolute inset-0로 깔고,
 * 그 위에 Container(헤더) + RankInfoArea(하단, tone="onDark").
 * 좌표는 Figma 실측: Container y120(paddingTop120), RankInfoArea y1753(하단 정렬, paddingBottom122).
 * 신규 컴포넌트(BgImage/Dim/RankInfoArea/Container) 그대로 조립.
 */
export interface RankContentCardProps extends RankCardCommon, RankContentData {}

export default function RankContentCard({
  brandLabel,
  pagination,
  rank,
  aptaddress,
  aptname,
  value,
  graph,
  description,
  bgImage,
  mood = '낮',
}: RankContentCardProps) {
  return (
    <div style={{ position: 'relative', width: 2160, height: 2700, overflow: 'hidden' }}>
      {/* 배경 레이어: 사진 → 딤(둘 다 카드 전체) */}
      <BgImage src={bgImage} mood={mood} />
      <Dim />

      {/* 전경: 헤더(상단) + RankInfoArea(하단) */}
      <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', paddingTop: 120, paddingBottom: 122, boxSizing: 'border-box' }}>
        <Container title={brandLabel} pagination={pagination} />
        <div style={{ marginTop: 'auto' }}>
          <RankInfoArea rank={rank} aptaddress={aptaddress} aptname={aptname} value={value} graph={graph} description={description} tone="onDark" />
        </div>
      </div>
    </div>
  )
}
