/**
 * RankInfoArea — Figma node 221:3027 (랭킹 카드 텍스트 오버레이 블록)
 *
 * 순위 뱃지 + 지역/단지명 + 미니차트/지수 + 설명. 배경 사진·딤은 포함하지 않는다(다음 단계).
 * 디자인 값은 tokens.css 변수/유틸만 사용. 예외 raw 수치는 아래 RAW 한 곳에만 둔다.
 *
 * tone:
 *  - onLight: 밝은 배경용. 피그마 정의대로 neutral 토큰(테마값)을 그대로 사용.
 *  - onDark(기본): 사진/딤 위 카드용. 텍스트를 항상 흰색으로 강제(테마 무관).
 */
import RankContainer from './RankContainer'
import MiniChart from './MiniChart'

// raw 레이아웃 수치(피그마 실측, 토큰 미바인딩) — 흩뿌리지 않고 여기 한 곳에.
const RAW = {
  frameWidth: 2160, // 카드 폭
  leftGroupGap: 80, // 뱃지 ↔ 텍스트 그룹
  contentGap: 4, // 지역 ↔ 단지명
  valueWidth: 260, // 지수 우측 고정폭
  descMaxLines: 3, // 설명 최대 줄(자동 truncate는 하지 않음 — 넘겨도 그대로)
}

export type RankTone = 'onDark' | 'onLight'

export interface RankInfoAreaProps {
  rank: number
  aptaddress: string // 지역
  aptname: string // 단지명
  value: string // 지수(예 "77%")
  graph: number[] // 시세 데이터 → 미니차트
  description: string // 보조 설명(1~3줄)
  tone?: RankTone
}

export default function RankInfoArea({
  rank,
  aptaddress,
  aptname,
  value,
  graph,
  description,
  tone = 'onDark',
}: RankInfoAreaProps) {
  const isDark = tone === 'onDark'

  // 주 텍스트 색: onDark는 항상 흰색(on-button, 테마 무관) / onLight는 neutral primary(테마값).
  const cPrimary = isDark ? 'var(--color-foreground-on-button)' : 'var(--color-foreground-neutral-primary)'
  // 보조 텍스트(지역): onLight는 secondary 토큰.
  // onDark는 흰색-보조 토큰이 없어 흰색 + opacity 0.7로 로컬 처리(주석 표기 규칙).
  const secondaryStyle: React.CSSProperties = isDark
    ? { color: 'var(--color-foreground-on-button)', opacity: 0.7 }
    : { color: 'var(--color-foreground-neutral-secondary)' }

  return (
    <div
      data-node-id="221:3027"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--radius-large)', // 64
        paddingLeft: 'var(--padding-h-extra-wide)', // 180
        paddingRight: 'var(--padding-h-extra-wide)',
        paddingTop: 'var(--padding-v-standard)', // 78
        paddingBottom: 'var(--padding-v-standard)',
        width: RAW.frameWidth,
        alignItems: 'flex-start',
        boxSizing: 'border-box',
      }}
    >
      {/* 상단행: 왼쪽(뱃지+텍스트, flex-1) + 오른쪽(그래프+지수, 우측 고정) */}
      <div style={{ display: 'flex', gap: 'var(--padding-h-medium)', alignItems: 'center', width: '100%' }}>
        {/* 왼쪽 그룹 */}
        <div style={{ display: 'flex', gap: RAW.leftGroupGap, alignItems: 'center', flex: '1 1 0', minWidth: 0 }}>
          <RankContainer rank={rank} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: RAW.contentGap, minWidth: 0, textAlign: 'left' }}>
            <span className="typo-subtitle" style={{ ...secondaryStyle, wordBreak: 'keep-all' }}>
              {aptaddress}
            </span>
            <span className="typo-header-title" style={{ color: cPrimary, wordBreak: 'keep-all' }}>
              {aptname}
            </span>
          </div>
        </div>

        {/* 오른쪽 그룹(Graph Container) */}
        <div style={{ display: 'flex', gap: 'var(--padding-h-medium)', alignItems: 'center', flexShrink: 0 }}>
          <MiniChart graph={graph} />
          <span
            className="typo-header-title"
            style={{ color: cPrimary, width: RAW.valueWidth, textAlign: 'right', flexShrink: 0 }}
          >
            {value}
          </span>
        </div>
      </div>

      {/* 설명: 카피를 최대 3줄로 작성(RAW.descMaxLines). 코드는 자동 truncate하지 않는다 — 넘쳐도 그대로.
          높이는 3줄분으로 고정한다 — 설명이 1·2줄이어도 카드마다 RankInfoArea 세로 크기가 같게 보이도록.
          (line-height 토큰 × 줄 수 = 최소 높이. 1em = 폰트 크기 기준.) */}
      <span
        className="typo-subtitle"
        style={{
          color: cPrimary,
          width: '100%',
          wordBreak: 'keep-all',
          textAlign: 'left',
          display: 'block',
          minHeight: `calc(var(--typo-subtitle-line-height) * ${RAW.descMaxLines}em)`,
        }}
      >
        {description}
      </span>
    </div>
  )
}
