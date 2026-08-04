import ThumbnailIllust from '../components/ThumbnailIllust'
import type { HeroData } from './heroData'

/**
 * HeroIllust — 플랫폼 소재의 일러스트. 캐러셀 썸네일(ThumbnailCard)과 동일한 선택 규칙:
 *  - 배지 있음(경매): illustration 이미지
 *  - 배지 없음(단지): ThumbnailIllust 변형(illustVariant, 기본값 '기본')
 * height로 크기를 지정하고 폭은 비율을 따른다.
 */
export default function HeroIllust({ hero, height }: { hero: HeroData; height: number }) {
  if (hero.badges.length === 0) {
    return <ThumbnailIllust variant={hero.illustVariant ?? '기본'} height={height} />
  }
  // ThumbnailIllust(비율 1624:969, flexShrink:0)와 동일 규칙: 폭 = height×비율(캡 없음).
  return <img src={hero.illustration} alt="" style={{ height, width: 'auto', objectFit: 'contain', display: 'block', flexShrink: 0 }} />
}
