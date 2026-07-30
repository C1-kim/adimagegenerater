import { templateDef, type TemplateDef } from '../slot'

/**
 * (A) 인스타 캐러셀 — 4:5
 * 실제 피그마 디자인 전이므로 슬롯 값은 플레이스홀더. 색상·폰트는 여기서 지정하지 않는다.
 */
export const carouselCaseA: TemplateDef = templateDef.parse({
  id: 'carousel_case_a',
  channel: 'carousel',
  size: { w: 1080, h: 1350 }, // 4:5
  format: 'png',
  // maxFileSizeKB 없음 (제한 두지 않음)
  useWhen: '(플레이스홀더) 인스타 캐러셀 4:5 슬라이드',
  slots: {
    headline: { kind: 'text', max: 24, lines: 2 },
    price: { kind: 'text', max: 16, lines: 1 },
    cta: { kind: 'enum', options: ['지금 구매', '더 알아보기'] },
    // 선택 슬롯(required:false). 있으면 options 안의 값이어야 한다.
    badge: { kind: 'enum', options: ['NEW', 'BEST', 'SALE'], required: false },
  },
})
