import aptareaIllust from '../assets/figma/aptarea-illust.png'
import aptareaEndingIllust from '../assets/figma/aptarea-ending-illust.png'
import { aptareaPredictionCard } from '../cards/aptareaLastCard'
import type { CarouselConfig } from '../cards/types'

/**
 * 미래가격 캐러셀 config — Figma aptareacarousel/case-a (28:2085)
 * theme=purple, brandLabel="리치고 단지 브리핑". 텍스트·일러스트는 Figma 실제값.
 *
 * 카드/캐러셀 컴포넌트는 경매와 동일, config(테마·데이터)만 교체.
 * 콘텐츠 3장(2~4/5) 전체 포함 → 총 5장(1/5~5/5).
 */
export const aptareaConfig: CarouselConfig = {
  theme: 'purple',
  brandLabel: '리치고 단지 브리핑',
  thumbnail: {
    illustration: aptareaIllust,
    illustVariant: '기본', // 단지 썸네일 일러스트 유형(기본/호재/재건축/갭투자/대장주)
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
    {
      infoType: 'type2',
      sectionTitle: '단지 스펙',
      headline: '2008년 입주, 19년차 대단지',
      rows: [
        { label: '세대수', value: '5,678세대', badge: '72개 동' },
        { label: '층수', value: '최고 34층' },
        { label: '건출 밀도', value: '용적률 275% ∙ 건폐율 16%' },
        { label: '주차/난방', value: '세대당 1.35대 / 지역난방' },
        { label: '평형', value: '25 ∙ 33 ∙ 45평' },
      ],
      summary: '대림산업∙삼성물산∙현대건설∙현대산업개발 시공',
    },
    {
      infoType: 'type2',
      sectionTitle: '입지와 학군',
      headline: '잠실 학군, 걸어서 닿습니다',
      rows: [
        { label: '초등학교', value: '서울잠일초등학교' },
        { label: '중학교', value: '신천중학교' },
        { label: '고등학교', value: '영동일고등학교' },
        { label: '위치', value: '송파구 잠실동' },
        { label: '특징', value: '잠실 생활권 대단지' },
      ],
      summary: '학군∙교통편의시설은 리치고 단지 분석에서 함께 볼 수 있습니다.',
    },
    // 마지막 콘텐츠는 항상 AI 예측 카드로 고정(근거는 데이터 주입).
    aptareaPredictionCard('실거래 ∙ 매물 ∙ 공급 ∙ 금리 ∙ GTX 호재'),
  ],
  ending: {
    illustration: aptareaEndingIllust,
    headline: '더 많은 단지 정보를\n보고싶다면 리치고에서',
    buttonText: '리치고 단지 분석 보기',
  },
}
