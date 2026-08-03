/**
 * TextContainer — Figma node 26:2987 (Figma name: "textcontainer")
 *
 * 둥근 서라운드 박스 + 본문 텍스트.
 * 토큰 미바인딩이 많아 아래는 raw 재현 + 보고 대상:
 *  - bg: Figma 변수 Slate/500-06(#56698f0f) — tokens에 이름 없음. 값이 동일한
 *    --color-background-surface-intense 로 매핑(이름 불일치 보고).
 *  - radius 48 / padding 96·72: tokens 스케일에 없는 raw 값.
 *  - 본문 폰트 SUIT SemiBold 72px: 대응 Typo 토큰 없음(근접: label 74 / row-badge 54) — 토큰 누락.
 */
export interface TextContainerProps {
  text: string
  /** 부모의 남은 세로 공간을 채운다(카드 내 요약박스). Figma flex-1. */
  fill?: boolean
}

export default function TextContainer({ text, fill = false }: TextContainerProps) {
  return (
    <div
      data-node-id="26:2987"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start', // 좌측 정렬
        justifyContent: 'flex-start', // 상단 정렬

        width: 1920, // raw
        height: fill ? '100%' : undefined, // fill: 남은 세로 공간 채움
        paddingLeft: 96, // raw (토큰 없음)
        paddingRight: 96,
        paddingTop: 72,
        paddingBottom: 72,
        borderRadius: 48, // raw (토큰 없음)
        background: 'var(--color-background-surface-intense)', // = Slate/500-06 값
        boxSizing: 'border-box',
      }}
    >
      {/* 본문: 대응 Typo 토큰 없어 색만 토큰, 폰트는 raw(72px SemiBold) — 토큰 누락 보고 */}
      <p
        style={{
          margin: 0,
          width: '100%',
          fontFamily: 'var(--typo-badge-label-family)',
          fontWeight: 600,
          fontSize: 72,
          lineHeight: 1.5,
          letterSpacing: '-1.44px',
          color: 'var(--color-foreground-neutral-secondary)',
          wordBreak: 'keep-all',
          textAlign: 'left',
        }}
      >
        {text}
      </p>
    </div>
  )
}
