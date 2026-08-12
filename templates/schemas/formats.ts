import { z } from 'zod'

/**
 * 포맷 = 렌더 "출력 설정" (템플릿/컴포넌트가 아니다).
 *
 * M3(4:5)가 마스터이며 M1/M2/M4는 개발이 파생하는 출력 규격이다.
 * (파생·재배치 로직은 마스터 디자인 확정 후 구현. 여기서는 규격만 정의한다.)
 *
 * 메타는 파일 상한 30MB지만 구글과 공용 소재이므로 더 빡빡한 구글 기준(5120KB)을 공통 적용한다.
 */

const pixelSize = z.object({
  w: z.number().int().positive(),
  h: z.number().int().positive(),
})

/** 세이프에어리어(px). 상/하단 등 안전 여백. */
const safeArea = z.object({
  top: z.number().int().nonnegative().optional(),
  bottom: z.number().int().nonnegative().optional(),
  left: z.number().int().nonnegative().optional(),
  right: z.number().int().nonnegative().optional(),
})

/** 출력 포맷 규격. */
export const formatSpec = z.object({
  /** 포맷 id (m1~m4, logo). */
  id: z.string().min(1),
  /** 비율 표기(사람이 읽는 값). 예: "4:5". */
  ratio: z.string(),
  /** 출력 픽셀. DSF 1.0이면 이게 최종 픽셀. */
  w: z.number().int().positive(),
  h: z.number().int().positive(),
  /** 이 규격이 나가는 게재 위치들. */
  placements: z.array(z.string()).nonempty(),
  /** 출력 이미지 포맷. */
  format: z.enum(['png', 'jpg']),
  /** 최대 파일 용량(KB). */
  maxFileSizeKB: z.number().int().positive(),
  /** 마스터 규격 여부(파생의 기준). */
  master: z.boolean().optional(),
  /** 세이프에어리어(선택). */
  safeArea: safeArea.optional(),
})

export type FormatSpec = z.infer<typeof formatSpec>
export type PixelSize = z.infer<typeof pixelSize>

/** 포맷 정의(SSOT). 값은 zod로 검증해 확정한다. */
export const formats: Record<string, FormatSpec> = {
  m1: formatSpec.parse({
    id: 'm1',
    ratio: '1.91:1',
    w: 2400,
    h: 1256,
    placements: ['google_discover', 'gmail', 'gdn'],
    format: 'jpg',
    maxFileSizeKB: 5120,
  }),
  m2: formatSpec.parse({
    id: 'm2',
    ratio: '1:1',
    w: 2160,
    h: 2160,
    placements: ['google_all', 'meta_carousel'],
    format: 'jpg',
    maxFileSizeKB: 5120,
  }),
  m3: formatSpec.parse({
    id: 'm3',
    ratio: '4:5',
    w: 2160,
    h: 2700,
    placements: ['google_all', 'instagram_feed'],
    format: 'jpg',
    maxFileSizeKB: 5120,
    master: true,
  }),
  m4: formatSpec.parse({
    id: 'm4',
    ratio: '9:16',
    w: 1080,
    h: 1920,
    placements: ['youtube_shorts', 'instagram_story_reels'],
    format: 'jpg',
    maxFileSizeKB: 5120,
    safeArea: { top: 250, bottom: 250 },
  }),
  logo: formatSpec.parse({
    id: 'logo',
    ratio: '1:1',
    w: 1200,
    h: 1200,
    placements: ['google_logo'],
    format: 'png',
    maxFileSizeKB: 150,
  }),
  // 랭킹 캐러셀 전용 출력 규격 — 인스타 4:5(2160×2700) 단독. 구글 비율은 생성하지 않는다.
  'insta-4x5': formatSpec.parse({
    id: 'insta-4x5',
    ratio: '4:5',
    w: 2160,
    h: 2700,
    placements: ['instagram_feed'],
    format: 'jpg',
    maxFileSizeKB: 5120,
  }),
}

/**
 * 캐러셀 종류 → 출력 포맷 id 목록.
 *
 * 랭킹(메타/인스타 단독)은 insta-4x5 하나만 낸다 — 구글 비율(1.91:1·1:1·9:16·로고) 매트릭스 없음.
 * auction/aptarea 의 포맷 매트릭스(m1~m4)는 기존 파이프라인 그대로 두고 여기서 건드리지 않는다.
 */
export const carouselFormats: Record<string, string[]> = {
  rankingcarousel: ['insta-4x5'],
  calendarpost: ['insta-4x5'], // 달력 단일 포스트도 인스타 4:5 단독
}
