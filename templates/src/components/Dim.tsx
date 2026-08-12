/**
 * Dim — Figma node 221:2978 (랭킹 카드 하단 앵커 딤)
 *
 * 배경 사진 위에 까는 세로 그라디언트. 위는 투명, 아래로 갈수록 어두워져
 * 카드 하단 텍스트(RankInfoArea)의 가독성을 확보한다.
 * 부모(카드)를 꽉 채우는 absolute 레이어이며, 고정 px 크기를 갖지 않는다.
 *
 * 주의(토큰 밖 raw 색):
 *  - 딤 색 #020a17 은 딤 전용 색으로 피그마 토큰에 없다. 아래 DIM_COLOR 로컬 상수
 *    한 곳에만 둔다(여기저기 박지 말 것). tokens.json/css 는 수정하지 않는다.
 */

// 피그마 토큰 미포함, 딤 전용 로컬 색(여기 한 곳에만 둔다).
const DIM_COLOR = '2, 10, 23' // #020a17 의 R,G,B (rgba 알파만 바꿔 재사용)

export interface DimProps {
  /** 부모를 채우는 레이어라 레이아웃 props는 없다. className만 받는다. */
  className?: string
}

export default function Dim({ className }: DimProps) {
  return (
    <div
      className={className}
      data-node-id="221:2978"
      style={{
        // 부모(카드)를 꽉 채우는 absolute 레이어.
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none', // 딤은 입력을 가로채지 않는다.
        // 세로 그라디언트(위→아래). % 사용 = 카드 높이가 바뀌어도 안전(px로 안 박음).
        //  · 0~44.7%   완전 투명(상단 사진 선명)
        //  · 44.7~78.7% 투명 → #020a17 페이드
        //  · 78.7~100%  #020a17 솔리드
        background: `linear-gradient(180deg,
          rgba(${DIM_COLOR}, 0) 0%,
          rgba(${DIM_COLOR}, 0) 44.7%,
          rgba(${DIM_COLOR}, 1) 78.7%,
          rgba(${DIM_COLOR}, 1) 100%)`,
      }}
    />
  )
}
