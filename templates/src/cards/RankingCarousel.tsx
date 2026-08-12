import type { ReactNode } from 'react'
import RankThumbnailCard from './RankThumbnailCard'
import RankContentCard from './RankContentCard'
import RankEndingCard from './RankEndingCard'
import type { RankingConfig } from './types'

/**
 * RankingCarousel — RankingConfig → [Thumbnail, ...Content, Ending] 렌더.
 *
 * - pagination(N/총)은 총 카드 수(1 + content + 1)에서 자동 산출.
 * - brandLabel은 썸네일·콘텐츠 헤더에 일괄 전달(엔딩은 인터페이스 통일용).
 */

/**
 * 카드 요소 목록(pagination 자동). 프리뷰가 개별 카드 배치에 재사용.
 * theme: 콘텐츠 카드 하단(Dim+RankInfoArea) 톤. 썸네일/엔딩은 BG가 전역 테마를 따라간다.
 */
export function buildRankingCardList(config: RankingConfig, theme: 'light' | 'dark' = 'dark'): Array<{ key: string; node: ReactNode }> {
  const { brandLabel, thumbnail, content, ending } = config
  const total = 1 + content.length + 1
  const list: Array<{ key: string; node: ReactNode }> = [
    { key: 'thumbnail', node: <RankThumbnailCard brandLabel={brandLabel} pagination={`1/${total}`} {...thumbnail} /> },
  ]
  content.forEach((c, i) => {
    list.push({
      key: `content-${i}`,
      node: <RankContentCard brandLabel={brandLabel} pagination={`${i + 2}/${total}`} theme={theme} {...c} />,
    })
  })
  list.push({ key: 'ending', node: <RankEndingCard brandLabel={brandLabel} pagination={`${total}/${total}`} {...ending} /> })
  return list
}
