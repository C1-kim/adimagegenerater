import { templateDef, type TemplateDef } from '../slot'

/**
 * TEMP: 토큰 배선 확인용 스모크 스키마. 실제 카드/유형 템플릿이 아니다.
 * 실제 캐러셀 템플릿을 구현하면 이 파일과 registry의 smoke_tokens 등록을 제거한다.
 *
 * size는 제작 해상도(2160-wide 마스터, M3 4:5) 기준. 토큰 px 값이 이 해상도 기준이므로 그대로 확인.
 */
export const smokeTokens: TemplateDef = templateDef.parse({
  id: 'smoke_tokens',
  channel: 'carousel',
  size: { w: 2160, h: 2700 },
  format: 'jpg',
  maxFileSizeKB: 5120,
  useWhen: '(임시) tokens.css 변수·SUIT 폰트가 렌더에 반영되는지 확인',
  slots: {
    headline: { kind: 'text', max: 40, lines: 2 },
    price: { kind: 'text', max: 20, lines: 1 },
    cta: { kind: 'enum', options: ['지금 구매', '더 알아보기'] },
  },
})
