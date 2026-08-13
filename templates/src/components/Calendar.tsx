import WeekLabel from './WeekLabel'
import CalendarDay from './CalendarDay'

/**
 * Calendar — Figma 세트 247:6189 (4줄 247:6908 / 5줄 241:4983 / 6줄 247:6190, 모두 1920×1594)
 *
 * 요일 헤더(WeekLabel) + 월 그리드. year·month로 1일 요일·일수를 계산해 자동 생성한다.
 *  - 앞뒤 빈칸을 전월·다음월 날짜로 채우되 muted(회색).
 *  - 토(6)·일(0)·holidays = 공휴일(빨강), 평일 = 기본(네이비).
 *  - events.date 셀에 일정(text/image) 렌더.
 *
 * 주 수(4·5·6줄)는 year·month에서 자동 도출한다: rows = ceil((1일 요일 오프셋 + 일수) / 7).
 * 전체 높이 1594는 고정, 요일헤더(125)를 뺀 나머지를 주 행이 flex로 균등 분배한다
 * (4줄=행 높음 / 6줄=행 낮음). 주 수를 prop으로 받지 않는다.
 */
export interface CalendarEvent {
  date: number
  text?: string
  image?: string
}

/** 청약 시작~마감 구간(양끝 포함). 구간 내 날짜 셀에 배경이 깔린다. */
export interface CalendarHighlight {
  start: number
  end: number
}

export interface CalendarProps {
  year: number
  month: number // 1-12
  events?: CalendarEvent[]
  holidays?: number[]
  /** 청약 시작~마감 구간들. 구간 내 당월 날짜에 surface-intense 배경. */
  highlights?: CalendarHighlight[]
}

const CAL_W = 1920 // raw (Figma)
const CAL_H = 1594 // 전체 높이 고정(4·5·6줄 공통)
const WEEKLABEL_H = 125 // 요일 헤더 높이. 나머지를 주 행이 flex로 균등 분배.
const CAL_RADIUS = 48 // raw (Figma rounded 48, tokens 스케일에 없음 — TextContainer와 동일)

interface Cell {
  day: number
  muted: boolean
  variant: '기본' | '공휴일'
  highlighted: boolean
  event?: CalendarEvent
}

/** year·month(1-12)로 달력 셀 배열(전월 스필오버 + 당월 + 다음월 스필오버)을 만든다. */
function buildCells(year: number, month: number, events: CalendarEvent[], holidays: number[], highlights: CalendarHighlight[]): Cell[] {
  const firstDow = new Date(year, month - 1, 1).getDay() // 0=일
  const daysInMonth = new Date(year, month, 0).getDate()
  const prevMonthDays = new Date(year, month - 1, 0).getDate()
  const eventMap = new Map(events.map((e) => [e.date, e]))
  const inHighlight = (d: number) => highlights.some((h) => d >= h.start && d <= h.end)

  const cells: Cell[] = []
  // 앞: 전월 말일들(muted)
  for (let i = firstDow - 1; i >= 0; i--) cells.push({ day: prevMonthDays - i, muted: true, variant: '기본', highlighted: false })
  // 당월
  for (let d = 1; d <= daysInMonth; d++) {
    const dow = (firstDow + d - 1) % 7
    const isHoliday = dow === 0 || dow === 6 || holidays.includes(d)
    cells.push({ day: d, muted: false, variant: isHoliday ? '공휴일' : '기본', highlighted: inHighlight(d), event: eventMap.get(d) })
  }
  // 뒤: 다음월 초(7의 배수 채움, muted)
  let next = 1
  while (cells.length % 7 !== 0) cells.push({ day: next++, muted: true, variant: '기본', highlighted: false })
  return cells
}

export default function Calendar({ year, month, events = [], holidays = [], highlights = [] }: CalendarProps) {
  const cells = buildCells(year, month, events, holidays, highlights)
  const weeks: Cell[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))

  return (
    <div
      data-node-id="247:6189"
      style={{
        width: CAL_W,
        height: CAL_H,
        display: 'flex',
        flexDirection: 'column',
        // 전체 외곽 테두리 + radius + 클립(요일헤더 상단 corner까지 둥글게). Figma 실측.
        border: '4px solid var(--color-stroke-outline-standard)',
        borderRadius: CAL_RADIUS,
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* 요일 헤더(고정 높이) */}
      <div style={{ height: WEEKLABEL_H, flexShrink: 0 }}>
        <WeekLabel />
      </div>
      {/* 주 행: 각 주 = day 7개. 남은 높이를 주 수(4·5·6)에 따라 균등 분배(flex 1).
          각 주 행 하단에 구분선(outline-standard). 단, 맨 아래 주 행은 스트로크 없음(Figma 실측). */}
      {weeks.map((week, wi) => (
        <div
          key={wi}
          style={{
            display: 'flex',
            flex: '1 0 0',
            minHeight: 0,
            borderBottom: wi < weeks.length - 1 ? '4px solid var(--color-stroke-outline-standard)' : undefined,
            boxSizing: 'border-box',
          }}
        >
          {week.map((c, di) => (
            <CalendarDay
              key={di}
              day={c.day}
              variant={c.variant}
              muted={c.muted}
              highlighted={c.highlighted}
              event={c.muted ? undefined : c.event}
              last={di === 6}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
