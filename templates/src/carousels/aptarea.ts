import aptareaIllust from '../assets/figma/aptarea-illust.png'
import type { CarouselConfig } from '../cards/types'

/**
 * 미래가격 캐러셀 config — Figma aptareacarousel/case-a (28:2085)
 * theme=yellow, brandLabel="리치고 단지 브리핑". 텍스트·일러스트는 Figma 실제값.
 *
 * 카드/캐러셀 컴포넌트는 경매와 동일, config(테마·데이터)만 교체.
 * 참고: Figma 원본은 콘텐츠 3장(2~4/5)이나, 여기서는 대표 1장(2/5)만 포함(동일 패턴).
 *  → pagination 자동 산출로 3장 캐러셀(1/3,2/3,3/3)로 렌더됨.
 */
export const aptareaConfig: CarouselConfig = {
  theme: 'yellow',
  brandLabel: '리치고 단지 브리핑',
  thumbnail: {
    illustration: aptareaIllust,
    badges: [], // 미래가격 썸네일은 배지 없음(일러스트 중앙)
    regionLabel: '서울 송파구 ∙ 잠실동',
    hook: '5,678세대 잠실엘스,\n2년 뒤 집값은?',
    sub: '현재 33평 시세는 33억 2,000만 원.\n고점(2026년 02월) 대비 3.5% 낮습니다.',
  },
  content: [
    {
      infoType: 'type2',
      sectionTitle: '지금 시세',
      headline: '고점에서 3.5% 내려온 자리',
      rows: [
        { label: '현재 시세', value: '33억 2,000만 원', badge: '33평' },
        { label: '최근 실거래', value: '33억 8,500만 원', badge: '18층' },
        { label: '고점', value: '34억 4,000만 원', badge: '2026.02' },
        { label: '매물 최저', value: '30억 원', badge: '저층' },
        { label: '매물 수', value: '181건' },
      ],
      summary: '매물 최저가는 4주 전보다 5,000만 원 낮아졌습니다.',
    },
  ],
  ending: {
    headline: '더 많은 단지 정보를\n보고싶다면 리치고에서',
    subtitle: '프로필 링크 Click하여 확인해보세요!',
    buttonText: '리치고 경매 분석 보기',
  },
}
