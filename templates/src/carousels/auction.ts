import auctionIllust from '../assets/figma/auction-illust.png'
import auctionEndingIllust from '../assets/figma/auction-ending-illust.png'
import type { CarouselConfig } from '../cards/types'

/**
 * 경매 캐러셀 config — Figma auctioncarousel/case-a (28:1786)
 * theme=blue, brandLabel="리치고 경매 브리핑". 텍스트·일러스트는 Figma 실제값.
 */
export const auctionConfig: CarouselConfig = {
  theme: 'blue',
  brandLabel: '리치고 경매 브리핑',
  thumbnail: {
    illustration: auctionIllust,
    badges: ['2025타경9827', '서울남부지방법원', '입찰8월20일'],
    regionLabel: '서울 양천구 ∙ 재건축 경매',
    hook: '1987년 준공 목동신시가지,\n2회 유찰됐습니다',
    sub: '39년차 아파트가 법원 경매에 나왔습니다.\n감정가는 15억 8,000만 원입니다.',
  },
  content: [
    {
      infoType: 'type2',
      sectionTitle: '물건 요약',
      headline: '전용 16평, 15층 중 11층',
      rows: [
        { label: '면적', value: '전용 53.82', badge: '약 16평' },
        { label: '감정가', value: '15억 8,000만 원' },
        { label: '최저매각가', value: '감정가의 64%', badge: '유료입니다', blur: true },
        { label: '유찰', value: '재매각 물건', badge: '2회' },
        { label: '입찰일', value: '8월 20일', badge: '목요일' },
      ],
      summary: '2회 유찰로 최저가 감정가의 64%까지 내려왔습니다.',
    },
    {
      infoType: 'type2',
      sectionTitle: '입지와 환경',
      headline: '2호선 역세권, 초등학교 도보권',
      rows: [
        { label: '지하철', value: '신정네거리역 인근', badge: '2호선' },
        { label: '학교', value: '서울양명초 북동측 인근', badge: '약 16평' },
        { label: '주변', value: '아파트단지 ∙ 학교 ∙ 근린생활시설', badge: '약 16평' },
        { label: '도로', value: '중로2류 적합', badge: '15M~20M' },
        { label: '난방', value: '지역난방', badge: '열병합' },
      ],
      summary: '감정평가서상 주위환경 ∙ 대중교통 여건모두 양호로 기재',
    },
    {
      infoType: 'type2',
      sectionTitle: '재건축 포인트',
      headline: '39년차, 절차는 어디까지 왔나',
      rows: [
        { label: '연한', value: '1987.07.30', badge: '39년차' },
        { label: '용도', value: '제3종일반주거지역' },
        { label: '계획', value: '지구단위계획구역' },
        { label: '신호', value: '개발행위허가제한지역', badge: '2023.07' },
        { label: '구조', value: '철근콘크리트조', badge: '15층' },
      ],
      summary: '개발행위허가제한은 정비계획이 움직일 때 지정되는 경우가 많습니다.',
    },
  ],
  ending: {
    illustration: auctionEndingIllust,
    headline: '더 많은 경매 정보를\n보고싶다면 리치고에서',
    subtitle: '프로필 링크 Click하여 확인해보세요!',
    buttonText: '리치고 경매 분석 보기',
  },
}
