import { templateDef, type TemplateDef } from '../slot'

/**
 * (B) 메타 광고 — 4:5
 * 기본 포맷 jpg, 최대 30MB. 텍스트 권장: 제목 최대 27자, 본문 50~150자.
 */
export const metaCaseA: TemplateDef = templateDef.parse({
  id: 'meta_case_a',
  channel: 'meta',
  size: { w: 1440, h: 1800 }, // 4:5
  format: 'jpg',
  maxFileSizeKB: 30720, // 30MB
  useWhen: '(플레이스홀더) 메타 피드 광고 4:5',
  slots: {
    headline: { kind: 'text', max: 27, lines: 2 },
    body: { kind: 'text', max: 150, min: 50, lines: 6 },
    cta: { kind: 'enum', options: ['지금 구매', '더 알아보기'] },
  },
})
