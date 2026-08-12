import CalendarContent from './CalendarContent'

/**
 * CalendarDay — Figma 세트 241:3669 (기본 241:3667 / 공휴일 241:3668)
 *
 * 달력 날짜 셀: 상단 숫자 + 하단 일정(CalendarContent).
 *  - 기본 = 네이비 숫자 / 공휴일 = 빨강 숫자(토·일·지정공휴일).
 *  - muted = 전후월 날짜: 원색(빨강/네이비) 그대로 두고 opacity 0.2 (Figma 실측).
 *  - highlighted = 청약 시작~마감 구간 셀: 배경 surface-intense.
 * 폭은 부모(주 행)가 flex-1로, 높이는 부모가 정한다. 오른쪽 구분선(outline-standard).
 */
export type CalendarDayVariant = '기본' | '공휴일'

export interface CalendarDayProps {
  day: number
  variant?: CalendarDayVariant
  /** 전후월 날짜면 true → opacity 0.2. */
  muted?: boolean
  /** 청약 시작~마감 구간이면 true → 셀 배경(surface-intense). */
  highlighted?: boolean
  /** 이 날짜의 일정(있으면 하단에 렌더). */
  event?: { text?: string; image?: string }
  /** 주 행에서 마지막 칸이면 오른쪽 구분선 생략. */
  last?: boolean
}

// 공휴일 빨강은 대응 토큰이 없어 로컬(달력 전용).
const HOLIDAY_RED = '#fe2121'

export default function CalendarDay({ day, variant = '기본', muted = false, highlighted = false, event, last = false }: CalendarDayProps) {
  // 색은 항상 원색(공휴일 빨강 / 기본 네이비). 전후월은 opacity로만 흐린다.
  const numColor = variant === '공휴일' ? HOLIDAY_RED : 'var(--color-foreground-neutral-primary)'
  return (
    <div
      data-node-id="241:3669"
      style={{
        position: 'relative',
        flex: '1 0 0',
        minWidth: 0,
        height: '100%',
        background: highlighted ? 'var(--color-background-surface-intense)' : undefined,
        borderRight: last ? undefined : '4px solid var(--color-stroke-outline-standard)',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* 상단 날짜 숫자: SUIT Heavy 54. 전후월(muted)은 opacity 0.2 */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingLeft: 32, paddingRight: 32, paddingTop: 12, paddingBottom: 12, boxSizing: 'border-box', opacity: muted ? 0.2 : 1 }}>
        <span style={{ fontFamily: 'var(--typo-value-family)', fontWeight: 900, fontSize: 54, lineHeight: '77px', letterSpacing: '-1.08px', color: numColor, width: '100%' }}>
          {day}
        </span>
      </div>

      {/* 하단 일정(당월 날짜에만 전달됨) */}
      {event != null && <CalendarContent type={event.image ? 'image' : 'text'} text={event.text} image={event.image} />}
    </div>
  )
}
