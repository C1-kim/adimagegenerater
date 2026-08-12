/**
 * Dim — Figma node 221:2978 (랭킹 카드 하단 앵커 딤)
 *
 * 배경 사진 위에 까는 세로 그라디언트. 위는 투명, 아래로 갈수록 짙어져
 * 카드 하단 텍스트(RankInfoArea)의 가독성을 확보한다.
 * 부모(카드)를 꽉 채우는 absolute 레이어이며, 고정 px 크기를 갖지 않는다.
 *
 * tone:
 *  - dark(기본): 아래로 갈수록 어두워짐(#020a17). 흰 텍스트용.
 *  - light: 아래로 갈수록 밝아짐(흰색). 라이트모드 — 어두운 텍스트용.
 *
 * 주의(토큰 밖 raw 색):
 *  - 딤 두 색은 피그마 토큰에 없다. 아래 DIM_COLORS 로컬 상수 한 곳에만 둔다(여기저기 박지 말 것).
 *    tokens.json/css 는 수정하지 않는다.
 */

export type DimTone = 'dark' | 'light'

// 피그마 토큰 미포함, 딤 전용 로컬 색(여기 한 곳에만 둔다). rgba 알파만 바꿔 재사용.
const DIM_COLORS: Record<DimTone, string> = {
  dark: '2, 10, 23', // #020a17
  light: '255, 255, 255', // #ffffff
}

// 그라디언트 stop(%): fade=투명→솔리드 페이드 시작, solid=완전 솔리드 시작.
// light는 어두운 텍스트를 확실히 덮도록 dark보다 더 위(작은 %)에서 차오른다.
const DIM_STOPS: Record<DimTone, { fade: number; solid: number }> = {
  dark: { fade: 44.7, solid: 78.7 },
  light: { fade: 34, solid: 68 },
}

export interface DimProps {
  /** 부모를 채우는 레이어라 레이아웃 props는 없다. className만 받는다. */
  className?: string
  /** 딤 방향. dark=아래로 어두워짐(기본), light=아래로 밝아짐. */
  tone?: DimTone
}

export default function Dim({ className, tone = 'dark' }: DimProps) {
  const rgb = DIM_COLORS[tone]
  const { fade, solid } = DIM_STOPS[tone]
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
        //  · 44.7~78.7% 투명 → 솔리드로 페이드
        //  · 78.7~100%  솔리드
        background: `linear-gradient(180deg,
          rgba(${rgb}, 0) 0%,
          rgba(${rgb}, 0) ${fade}%,
          rgba(${rgb}, 1) ${solid}%,
          rgba(${rgb}, 1) 100%)`,
      }}
    />
  )
}
