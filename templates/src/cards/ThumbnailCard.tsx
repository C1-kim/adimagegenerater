import BG from '../components/BG'
import Container from '../components/Container'
import Badge from '../components/Badge'
import InfoArea from '../components/InfoArea'
import ThumbnailIllust from '../components/ThumbnailIllust'
import type { CardCommon, ThumbnailData } from './types'

/**
 * ThumbnailCard — auctioncarousel/case-a/thumbnail (28:1787)
 *
 * BG(테마) 위에 Container(Header+pagination) + 일러스트+배지 오버레이 + InfoArea(type1).
 * 아톰 재사용(BG/Container/Badge/InfoArea). 새 색·행을 그리지 않음.
 *
 * 주의: 배지 3개는 Figma가 일러스트 위에 절대배치한 오버레이라, 그룹 1개만 position:absolute로
 *  두고 내부는 flex column(오토레이아웃 성격). rule3의 "auto-layout→flex"는 유지, 오버레이만 예외.
 */
export interface ThumbnailCardProps extends CardCommon, ThumbnailData {}

// Figma 배지 오프셋(right/top). top은 균등(222) → flex column gap 40. right는 스태거.
const BADGE_MARGIN_RIGHT = [334, 0, 288.5] // (각 배지 right 530/196/484.5 - 최소 196)

export default function ThumbnailCard({
  theme,
  brandLabel,
  pagination,
  illustration,
  badges,
  regionLabel,
  hook,
  sub,
  illustVariant,
}: ThumbnailCardProps) {
  return (
    <BG variant={theme}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 80,
          width: 2160,
          height: 2700,
          paddingTop: 120,
          paddingBottom: 240,
          boxSizing: 'border-box',
        }}
      >
        <Container title={brandLabel} pagination={pagination} />

        {/* 일러스트 (+ 배지 오버레이). 배지가 있으면 좌측 정렬+오버레이(경매),
            없으면 중앙 정렬(미래가격). 데이터(badges)에 따라 두 Figma 썸네일에 대응. */}
        {badges.length > 0 ? (
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', height: 880, paddingLeft: 200, width: '100%', boxSizing: 'border-box' }}>
            <img src={illustration} alt="" width={1311} height={851} style={{ objectFit: 'contain', flexShrink: 0 }} />
            <div style={{ position: 'absolute', top: 124, right: 196, display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'flex-end' }}>
              {badges.slice(0, 3).map((text, i) => (
                <div key={text} style={{ marginRight: BADGE_MARGIN_RIGHT[i] ?? 0 }}>
                  <Badge label={text} variant="blue" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 880, width: '100%' }}>
            {/* 단지 썸네일: 유형별 일러스트 컴포넌트(118:2524) */}
            <ThumbnailIllust variant={illustVariant ?? '기본'} height={880} />
          </div>
        )}

        <InfoArea type="type1" subheadline={regionLabel} headline={hook} description={sub} />
      </div>
    </BG>
  )
}
