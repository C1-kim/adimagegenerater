import illustRanking from '../assets/figma/briefing-illust-ranking.png'

/**
 * BriefingIllust — 단지브리핑 3D 일러스트 (유형별 세트)
 *
 * Figma z5gVatTImdrqQ3ib95pVT7 / 랭킹 노드 225:3394.
 * 유형별 투명 PNG를 렌더. 배경색·박스 없이 투명 이미지 그대로 얹는다(사진/딤 위 오버레이 용도).
 * 크기는 부모가 정한다(고정 px 없음 — width 100%, 비율은 이미지 파일 자체 유지).
 *
 * 에셋 주의: 원본 컴포넌트는 회색 배경(#d5d5d5)이 불투명하게 깔려 있어 통째 export하면
 * 회색 박스가 딸려온다. 그래서 투명 디자이너 원본(아파트·메달·덤불)에 돋보기를 합성해
 * 투명 배경 PNG로 만들었다(src/assets/figma/briefing-illust-ranking.png, 2950px 폭).
 */

// 앞으로 확장될 유형(지금은 ranking만 실제 에셋 연결).
export type BriefingIllustType = 'ranking' | '기본' | '호재' | '재건축' | '갭투자' | '대장주'

// 유형 → 투명 PNG. 미연결 유형은 null(렌더 생략). 에셋 추가 시 여기만 채운다.
const SRC: Record<BriefingIllustType, string | null> = {
  ranking: illustRanking,
  // TODO: 아래 유형은 에셋 추출 후 연결.
  기본: null,
  호재: null,
  재건축: null,
  갭투자: null,
  대장주: null,
}

export interface BriefingIllustProps {
  type: BriefingIllustType
}

export default function BriefingIllust({ type }: BriefingIllustProps) {
  const src = SRC[type]
  // 에셋 미연결 유형은 렌더 생략(구조만 확장 가능하게 유지).
  if (!src) return null

  return (
    <img
      src={src}
      alt=""
      data-node-id="225:3394"
      style={{ display: 'block', width: '100%', height: 'auto' }} // 부모가 크기 결정, 비율은 파일 유지
    />
  )
}
