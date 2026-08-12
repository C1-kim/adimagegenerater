/**
 * BgImage — Figma node 225:3401 (심볼 225:3402) 랭킹 카드 배경 사진 슬롯
 *
 * 카드 배경으로 깔리는 단지 사진. 단지마다 바뀌는 이미지 슬롯이다.
 * 부모(카드)를 꽉 채우는 absolute 레이어이며, 어떤 비율 사진이 와도 cover로
 * 카드를 채우고 중앙 크롭한다. 고정 px 크기를 갖지 않는다(부모가 카드 크기를 정함).
 *
 * src 미연결 시: 피그마 심볼(225:3402 "낮")의 기본 단지 사진을 fallback으로 쓴다.
 */
import bgImageDefault from '../assets/figma/bg-image-default.png'

/** 분위기. 지금은 "낮"(순수 사진)만. 밤 등은 나중에 필터를 붙일 여지로 열어둔다. */
export type BgImageMood = '낮'

export interface BgImageProps {
  /** 단지 사진 URL/경로. */
  src?: string
  /** 분위기(기본 "낮"). 확장 시 여기서 필터를 분기한다. */
  mood?: BgImageMood
  /** 대체 텍스트(기본 ""). */
  alt?: string
  /** 부모를 채우는 레이어라 레이아웃 props는 없다. className만 받는다. */
  className?: string
}

// mood → 이미지 필터. "낮"은 색보정·필터 없음(순수 사진).
// 밤 등 확장 시 이 맵에만 값을 추가한다(구조만 열어둔 자리).
const MOOD_FILTER: Record<BgImageMood, string | undefined> = {
  낮: undefined,
}

export default function BgImage({ src, mood = '낮', alt = '', className }: BgImageProps) {
  // 슬롯 미연결(src 없음) 시 피그마 기본 사진으로 대체한다.
  const resolvedSrc = src ?? bgImageDefault
  return (
    <div
      className={className}
      data-node-id="225:3401"
      style={{
        // 부모(카드)를 꽉 채우는 absolute 레이어.
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
      }}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover', // 어떤 비율이 와도 카드를 꽉 채우고
          objectPosition: 'center', // 중앙 크롭
          display: 'block',
          filter: MOOD_FILTER[mood], // "낮"은 undefined(필터 없음)
        }}
      />
    </div>
  )
}
