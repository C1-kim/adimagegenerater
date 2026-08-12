import illustBasic from '../assets/figma/thumb-illust-basic.png'
import illustHoje from '../assets/figma/thumb-illust-hoje.png'
import illustRebuild from '../assets/figma/thumb-illust-rebuild.png'
import illustGap from '../assets/figma/thumb-illust-gap.png'
import illustLeader from '../assets/figma/thumb-illust-leader.png'
import illustAuction from '../assets/figma/auction-illust.png'
import illustAuctionEnding from '../assets/figma/auction-ending-illust.png'
import illustAptareaEnding from '../assets/figma/aptarea-ending-illust.png'
import illustRanking from '../assets/figma/thumb-illust-ranking.png'

/**
 * ThumbnailIllust — Figma component 118:2524 (property1 변형)
 *
 * 미래가격(단지) 썸네일 3D 일러스트. 유형별 5종.
 * 원본 비율 1624:969 (h880 기준).
 */
export type ThumbnailIllustVariant = '기본' | '호재' | '재건축' | '갭투자' | '대장주' | '경매' | '경매엔딩' | '단지엔딩' | '랭킹'

const SRC: Record<ThumbnailIllustVariant, string> = {
  기본: illustBasic,
  호재: illustHoje,
  재건축: illustRebuild,
  갭투자: illustGap,
  대장주: illustLeader,
  경매: illustAuction, // 경매 썸네일 일러스트(빌딩+경매봉)
  경매엔딩: illustAuctionEnding, // 경매 엔딩 일러스트
  단지엔딩: illustAptareaEnding, // 단지 엔딩 일러스트
  랭킹: illustRanking, // 랭킹 일러스트(아파트 무리+별 메달+돋보기, 투명 배경)
}

/** 캐러셀 성격(텍스트)에서 일러스트 유형을 자동 감지. 매칭 없으면 '기본'. */
export function detectIllustVariant(text: string): ThumbnailIllustVariant {
  if (/재건축|재개발|정비사업|조합원/.test(text)) return '재건축'
  if (/GTX|호재|역세권|개통|더블\s*역세권|교통/.test(text)) return '호재'
  if (/갭투자|전세가|갭\s|매매가\s*[·∙]\s*전세가/.test(text)) return '갭투자'
  if (/대장주|랜드마크|대장|최고가|시세\s*1위/.test(text)) return '대장주'
  return '기본'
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
