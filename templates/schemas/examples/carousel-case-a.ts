import { templateDef, type TemplateDef } from '../slot'

/**
 * 예시 템플릿 케이스 1개.
 *
 * 실제 피그마 디자인이 아직 없으므로 값은 모두 플레이스홀더다.
 * 색상·폰트는 여기서 지정하지 않는다(토큰에서 온다). 여기 있는 것은 슬롯 정의뿐.
 */
export const carouselCaseA: TemplateDef = templateDef.parse({
  id: 'carousel-case-a',
  channel: 'carousel',
  // 플레이스홀더 사이즈. 실제 값은 피그마 추출 후 교체.
  size: { w: 1080, h: 1080 },
  useWhen: '(플레이스홀더) 제품 1개를 헤드라인 + 대표 이미지로 소개할 때',
  slots: {
    headline: { kind: 'text', max: 24, lines: 2 },
    subcopy: { kind: 'text', max: 60, lines: 3 },
    cta: { kind: 'enum', options: ['지금 구매', '더 알아보기', '무료 체험'] },
    hero: { kind: 'image', ratio: '1:1', focal: { x: 0.5, y: 0.4 } },
  },
})
