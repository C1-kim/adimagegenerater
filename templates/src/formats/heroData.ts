import type { ThumbnailIllustVariant } from '../components/ThumbnailIllust'
import type { CarouselConfig, Theme } from '../cards/types'

/**
 * 히어로 소재 데이터 — 단일 이미지 포맷(m1/m2/m4)이 공유한다.
 *
 * 캐러셀 config(마스터 m3용)에서 한 장 광고에 필요한 값만 추린다.
 * 레이아웃은 각 포맷 컴포넌트가 비율에 맞게 정하고, 여기선 "무엇을 담을지"(데이터)만 넘긴다.
 * (히어로 배너형: 브랜드 + 서브 + 훅 + 일러스트 + CTA)
 */
export interface HeroData {
  theme: Theme
  brand: string // 브랜드 라벨 (예: "리치고 경매 브리핑")
  subheadline: string // 지역·유형 (예: "서울 양천구 ∙ 재건축 경매")
  hook: string // 대표 문구 (\n 줄바꿈 허용)
  description: string // 보조 설명 (썸네일 sub, \n 허용)
  cta: string // CTA 버튼 텍스트
  // 일러스트: 캐러셀 썸네일과 매칭. 배지 있으면(경매) illustration 이미지, 없으면(단지) illustVariant.
  illustration: string // 일러스트 에셋 src (배지형 썸네일용)
  badges: string[] // 썸네일 배지 유무로 일러스트 종류 결정
  illustVariant?: ThumbnailIllustVariant // 배지 없는 썸네일의 일러스트 변형
}

/** 캐러셀 config → 히어로 데이터. 썸네일 훅 + 엔딩 CTA를 조합한다. */
export function deriveHero(config: CarouselConfig): HeroData {
  return {
    theme: config.theme,
    brand: config.brandLabel,
    subheadline: config.thumbnail.regionLabel,
    hook: config.thumbnail.hook,
    description: config.thumbnail.sub,
    cta: config.ending.buttonText,
    illustration: config.thumbnail.illustration,
    badges: config.thumbnail.badges,
    illustVariant: config.thumbnail.illustVariant,
  }
}
