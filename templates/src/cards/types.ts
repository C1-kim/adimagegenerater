import type { InfoAreaType } from '../components/InfoArea'
import type { ThumbnailIllustVariant } from '../components/ThumbnailIllust'

/** 캐러셀 테마(BG 변형). */
export type Theme = 'blue' | 'purple'

/** 썸네일 카드 데이터. */
export interface ThumbnailData {
  illustration: string // 이미지 에셋 src (경매 등 배지형 썸네일)
  badges: string[] // 오버레이 배지 텍스트
  regionLabel: string // 지역·유형 (InfoArea subheadline)
  hook: string // 훅 (InfoArea headline, \n 줄바꿈 허용)
  sub: string // 서브 (InfoArea description, \n 허용)
  /** 배지 없는(단지) 썸네일의 일러스트 유형. 있으면 ThumbnailIllust 변형 사용. */
  illustVariant?: ThumbnailIllustVariant
}

/** 콘텐츠 카드의 라벨-값 행. */
export interface RowData {
  label: string
  value: string
  badge?: string // 값 옆 인라인 배지
  blur?: boolean // 배지 블러 처리(유료)
}

/** 콘텐츠 카드 데이터. */
export interface ContentData {
  infoType: InfoAreaType
  sectionTitle: string // InfoArea subheadline
  headline: string // InfoArea headline
  rows: RowData[]
  summary?: string // 하단 요약 박스(textcontainer)
}

/** 엔딩 카드 데이터. */
export interface EndingData {
  illustration: string // 엔딩 일러스트 에셋 src (템플릿 기본값)
  headline: string // 중앙 헤드라인(\n 허용)
  subtitle?: string // 보조 카피
  buttonText: string
}

/** 캐러셀 전체 config(스키마 형태). */
export interface CarouselConfig {
  theme: Theme
  brandLabel: string
  thumbnail: ThumbnailData
  content: ContentData[]
  ending: EndingData
}

/** 카드 공통 props(캐러셀이 일괄 주입). */
export interface CardCommon {
  theme: Theme
  brandLabel: string
  pagination: string // "N/총" — 캐러셀이 자동 산출
}
