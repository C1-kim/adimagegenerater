import type { ReactNode } from 'react'
import ThumbnailCard from './ThumbnailCard'
import ContentCard from './ContentCard'
import EndingCard from './EndingCard'
import type { CarouselConfig } from './types'

/**
 * Carousel — config를 받아 [Thumbnail, ...Content, Ending] 순으로 렌더.
 *
 * - pagination(N/총)은 총 카드 수에서 자동 계산(하드코딩 금지).
 * - theme/brandLabel을 모든 카드에 일괄 전달.
 */
export interface CarouselProps {
  config: CarouselConfig
  /** 카드 사이 간격(px). */
  gap?: number
  /** 배치 방향. 프리뷰는 좌우 스크롤을 위해 row. */
  direction?: 'row' | 'column'
}

/** 카드 요소 목록(pagination 자동 산출 포함). 프리뷰가 개별 카드 배치에 재사용. */
export function buildCardList(config: CarouselConfig): Array<{ key: string; node: ReactNode }> {
  const { theme, brandLabel, thumbnail, content, ending } = config
  const total = 1 + content.length + 1
  const list: Array<{ key: string; node: ReactNode }> = [
    { key: 'thumbnail', node: <ThumbnailCard theme={theme} brandLabel={brandLabel} pagination={`1/${total}`} {...thumbnail} /> },
  ]
  content.forEach((c, i) => {
    list.push({
      key: `content-${i}`,
      node: <ContentCard theme={theme} brandLabel={brandLabel} pagination={`${i + 2}/${total}`} {...c} />,
    })
  })
  list.push({ key: 'ending', node: <EndingCard theme={theme} brandLabel={brandLabel} pagination={`${total}/${total}`} {...ending} /> })
  return list
}

export default function Carousel({ config, gap = 120, direction = 'column' }: CarouselProps) {
  return (
    <div style={{ display: 'flex', flexDirection: direction, gap, alignItems: 'flex-start' }}>
      {buildCardList(config).map((c) => (
        <div key={c.key} style={{ flexShrink: 0 }}>{c.node}</div>
      ))}
    </div>
  )
}
