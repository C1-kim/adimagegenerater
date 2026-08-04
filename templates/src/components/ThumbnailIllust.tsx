import illustBasic from '../assets/figma/thumb-illust-basic.png'
import illustHoje from '../assets/figma/thumb-illust-hoje.png'
import illustRebuild from '../assets/figma/thumb-illust-rebuild.png'
import illustGap from '../assets/figma/thumb-illust-gap.png'
import illustLeader from '../assets/figma/thumb-illust-leader.png'

/**
 * ThumbnailIllust — Figma component 118:2524 (property1 변형)
 *
 * 미래가격(단지) 썸네일 3D 일러스트. 유형별 5종.
 * 원본 비율 1624:969 (h880 기준).
 */
export type ThumbnailIllustVariant = '기본' | '호재' | '재건축' | '갭투자' | '대장주'

const SRC: Record<ThumbnailIllustVariant, string> = {
  기본: illustBasic,
  호재: illustHoje,
  재건축: illustRebuild,
  갭투자: illustGap,
  대장주: illustLeader,
}

export interface ThumbnailIllustProps {
  variant?: ThumbnailIllustVariant
  /** 렌더 높이(px). 폭은 비율(1624:969) 유지. */
  height?: number
}

const RATIO = 1624 / 969

export default function ThumbnailIllust({ variant = '기본', height = 880 }: ThumbnailIllustProps) {
  return (
    <img
      src={SRC[variant]}
      alt=""
      data-node-id="118:2524"
      width={height * RATIO}
      height={height}
      style={{ objectFit: 'contain', display: 'block', flexShrink: 0 }}
    />
  )
}
