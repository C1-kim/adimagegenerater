import { templateDef, type TemplateDef } from '../slot'

/**
 * (C) 구글 광고 — 세로형 9:16
 * jpg, 최대 5MB(반드시 준수). minSize는 참고용 메타 필드.
 */
export const googleVerticalA: TemplateDef = templateDef.parse({
  id: 'google_vertical_a',
  channel: 'google',
  size: { w: 900, h: 1600 }, // 9:16 권장
  minSize: { w: 600, h: 1067 }, // 최소 크기(참고용)
  format: 'jpg',
  maxFileSizeKB: 5120, // 5MB. 초과 시 렌더 실패.
  useWhen: '(플레이스홀더) 구글 세로형 9:16 소재',
  slots: {
    headline: { kind: 'text', max: 24, lines: 2 },
    body: { kind: 'text', max: 90, lines: 4 },
    cta: { kind: 'enum', options: ['자세히 보기', '설치하기'] },
  },
})
