/**
 * MiniChart — 시세 미니 스파크라인 (RankInfoArea의 slot.graph)
 *
 * number[] 데이터를 min~max로 정규화해 고정 박스(378×126)에 맞춘다.
 * 라인 + 아래 소프트 영역 채움, 색은 시맨틱 블루 토큰(하드코딩 금지).
 * 최소 구현(나중에 정교화). 데이터가 없거나 2점 미만이면 렌더 생략.
 */

// raw 레이아웃 수치(피그마 실측) — 여기 한 곳에만 둔다.
const W = 378
const H = 126
const PAD = 8 // 상하 여백(라인이 박스 끝에 붙지 않도록)

export interface MiniChartProps {
  graph: number[]
}

export default function MiniChart({ graph }: MiniChartProps) {
  if (!graph || graph.length < 2) return null

  const n = graph.length
  const min = Math.min(...graph)
  const max = Math.max(...graph)
  const range = max - min || 1 // 평평한 데이터 방어

  // 데이터 → 박스 좌표(y축 반전). 상하 PAD 안쪽에 맞춤.
  const x = (i: number) => (i / (n - 1)) * W
  const y = (v: number) => PAD + (1 - (v - min) / range) * (H - PAD * 2)

  const points = graph.map((v, i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`)
  const linePath = `M${points.join(' L')}`
  // 영역 채움: 라인 아래를 박스 바닥까지 닫는다.
  const areaPath = `${linePath} L${W},${H} L0,${H} Z`

  // gradient id는 고정(한 페이지에 여러 개여도 동일 정의라 무방).
  const gradId = 'minichart-fill'

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', flexShrink: 0 }} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-foreground-semantic-core)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-foreground-semantic-core)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke="var(--color-foreground-semantic-core)"
        strokeWidth={6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}
