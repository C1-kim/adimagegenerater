import { z } from 'zod'

/**
 * 슬롯 스키마 정의 (단일 진실 원천).
 *
 * 템플릿이 외부에서 교체받는 값은 여기 정의된 슬롯뿐이다.
 * 레이아웃·색상·폰트는 슬롯이 아니다. (CLAUDE.md 규칙 3, 4)
 */

/** 텍스트 슬롯: 최소·최대 글자 수와 최대 줄 수(lines)를 강제한다. */
export const textSlot = z.object({
  kind: z.literal('text'),
  /** 최대 글자 수. 초과 시 렌더는 에러를 던진다. 임의 말줄임 금지. (규칙 5) */
  max: z.number().int().positive(),
  /** 최소 글자 수(선택). 미만이면 렌더 에러. */
  min: z.number().int().nonnegative().optional(),
  /** 최대 줄 수. */
  lines: z.number().int().positive().default(1),
  /** 필수 여부. 필수인데 값이 비면 렌더 에러. */
  required: z.boolean().default(true),
})

/** 이미지 슬롯: 비율(ratio)과 초점(focal)을 지정한다. */
export const imageSlot = z.object({
  kind: z.literal('image'),
  /** 종횡비. 예: "1:1", "4:5", "16:9". */
  ratio: z.string().regex(/^\d+:\d+$/, 'ratio는 "w:h" 형식이어야 한다'),
  /** 초점 위치 (0~1 정규화 좌표). 크롭 기준점. */
  focal: z
    .object({
      x: z.number().min(0).max(1),
      y: z.number().min(0).max(1),
    })
    .default({ x: 0.5, y: 0.5 }),
  /** 필수 여부. */
  required: z.boolean().default(true),
})

/** enum 슬롯: 허용된 옵션 중 하나만 받는다. */
export const enumSlot = z.object({
  kind: z.literal('enum'),
  /** 허용 옵션 목록. */
  options: z.array(z.string()).nonempty(),
  /** 필수 여부. */
  required: z.boolean().default(true),
})

/** 슬롯 타입 유니온. */
export const slot = z.discriminatedUnion('kind', [textSlot, imageSlot, enumSlot])

export type TextSlot = z.infer<typeof textSlot>
export type ImageSlot = z.infer<typeof imageSlot>
export type EnumSlot = z.infer<typeof enumSlot>
export type Slot = z.infer<typeof slot>

/** 지원 채널. */
export const channel = z.enum(['carousel', 'google', 'meta'])
export type Channel = z.infer<typeof channel>

/** 출력 이미지 포맷. */
export const imageFormat = z.enum(['png', 'jpg'])
export type ImageFormat = z.infer<typeof imageFormat>

/** 픽셀 사이즈. */
const pixelSize = z.object({
  w: z.number().int().positive(),
  h: z.number().int().positive(),
})

/**
 * 템플릿 정의 타입.
 * size는 스키마 값 그대로 렌더에 쓴다. 보정 금지. (규칙 6)
 */
export const templateDef = z.object({
  /** 템플릿 케이스 고유 id. registry 키와 일치해야 한다. */
  id: z.string().min(1),
  /** 채널. */
  channel,
  /** 렌더 사이즈(px). 반올림·보정 없이 그대로 사용. DSF 1.0이면 이게 최종 픽셀. */
  size: pixelSize,
  /** 출력 포맷. */
  format: imageFormat,
  /** 최대 파일 용량(KB, 선택). 초과 시 렌더 실패 처리. 임의 사이즈 축소 금지. */
  maxFileSizeKB: z.number().int().positive().optional(),
  /** 최소 허용 사이즈(선택, 참고용 메타). */
  minSize: pixelSize.optional(),
  /** 이 케이스를 언제 쓰는지 사람이 읽는 사용 조건. */
  useWhen: z.string(),
  /** 슬롯 이름 → 슬롯 정의. */
  slots: z.record(z.string(), slot),
})

export type TemplateDef = z.infer<typeof templateDef>
