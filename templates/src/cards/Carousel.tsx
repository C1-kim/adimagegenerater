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
  /** 카드 사이 간격(스토리 미리보기용). 기본 0(실렌더는 개별 카드로 분리 출력). */
  gap?: number
}

export default function Carousel({ config, gap = 120 }: CarouselProps) {
  const { theme, brandLabel, thumbnail, content, ending } = config
  const total = 1 + content.length + 1 // thumbnail + contents + ending

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, alignItems: 'flex-start' }}>
      <ThumbnailCard theme={theme} brandLabel={brandLabel} pagination={`1/${total}`} {...thumbnail} />
      {content.map((c, i) => (
        <ContentCard
          key={`content-${i}`}
          theme={theme}
          brandLabel={brandLabel}
          pagination={`${i + 2}/${total}`}
          {...c}
        />
      ))}
      <EndingCard theme={theme} brandLabel={brandLabel} pagination={`${total}/${total}`} {...ending} />
    </div>
  )
}
