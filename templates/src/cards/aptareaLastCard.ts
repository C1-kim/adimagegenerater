import type { ContentData } from './types'

/** 근거 기본값(MD에 prediction.basis가 없을 때). */
export const DEFAULT_PREDICTION_BASIS = '실거래 ∙ 매물 ∙ 공급 ∙ 금리'

/**
 * 미래가격(aptarea) 캐러셀의 마지막 콘텐츠 카드 — 항상 이 "AI 예측" 카드로 고정.
 * Figma node 28:2136. 3개월/2년/4년 뒤 예측가는 blur(유료), 갱신·요약은 고정.
 * "근거"만 MD(prediction.basis)에서 주입한다.
 */
export function aptareaPredictionCard(basis: string = DEFAULT_PREDICTION_BASIS): ContentData {
  return {
    infoType: 'type2',
    sectionTitle: 'AI 예측',
    headline: '3개월 ∙ 2년 ∙ 4년 뒤 가격은?',
    rows: [
      { label: '3개월 뒤', value: '', badge: '유료입니다', blur: true },
      { label: '2년 뒤', value: '', badge: '유료입니다', blur: true },
      { label: '4년 뒤', value: '', badge: '유료입니다', blur: true },
      { label: '근거', value: basis }, // MD 주입
      { label: '갱신', value: '매월 데이터 반영' },
    ],
    summary: 'AI가 계산한 예측 가격을 리치고에서 확인하세요.\nhttps://m.richgo.ai/pc',
  }
}
