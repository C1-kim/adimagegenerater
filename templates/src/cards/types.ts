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

// ─────────────────────────────────────────────────────────────
// 랭킹 캐러셀(메타/인스타 단독) — auction/aptarea 와 별개 구조.
//  썸네일(BG+일러) / 콘텐츠(사진+딤+RankInfoArea) / 엔딩(로고+일러+CTA)
// ─────────────────────────────────────────────────────────────

/** 랭킹 썸네일 데이터. */
export interface RankThumbnailData {
  dateBadge: string // 기준일·조건 (InfoArea subheadline)
  hook: string // 훅 (InfoArea headline, \n 허용)
  sub: string // 보조 설명 (InfoArea description, \n 허용)
}

/** 랭킹 콘텐츠(단지 1개 = 카드 1장) 데이터. */
export interface RankContentData {
  rank: number // 순위 → RankContainer(금/은/동/다크 자동)
  aptaddress: string // 지역
  aptname: string // 단지명
  value: string // 지수(예 "77%")
  graph: number[] // 시세 → 미니차트
  description: string // 보조 설명
  bgImage?: string // 배경 사진 src. 없으면 BgImage 기본(낮) 사진.
  mood?: '낮' // 분위기(지금은 낮만)
}

/** 랭킹 엔딩 데이터. */
export interface RankEndingData {
  copy: string // 중앙 헤드라인(\n 허용)
  buttonText: string
}

/** 랭킹 캐러셀 config. 메타/인스타 4:5 단독. */
export interface RankingConfig {
  channel: 'meta'
  format: 'insta-4x5'
  brandLabel: string
  thumbnail: RankThumbnailData
  content: RankContentData[]
  ending: RankEndingData
}

/** 랭킹 카드 공통 props. */
export interface RankCardCommon {
  brandLabel: string
  pagination: string // "N/총"
}

// ─────────────────────────────────────────────────────────────
// 달력 단일 포스트(calendarpost) — 캐러셀이 아닌 1장짜리.
// ─────────────────────────────────────────────────────────────

/** 달력 일정(날짜별). */
export interface CalendarEventData {
  date: number
  text?: string
  image?: string
}

/** 청약 시작~마감 구간(양끝 포함). 구간 내 셀에 배경. */
export interface CalendarHighlightData {
  start: number
  end: number
}

/** 달력 포스트 config. 메타/인스타 4:5 단일 페이지. */
export interface CalendarPostConfig {
  channel: 'meta'
  format: 'insta-4x5'
  brandLabel: string
  calendar: {
    year: number
    month: number // 1-12
    holidays: number[]
    events: CalendarEventData[]
    highlights: CalendarHighlightData[]
  }
  textcontainer: {
    title: string
    badges: string[]
  }
}
