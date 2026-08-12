import BG from '../components/BG'
import Container from '../components/Container'
import Calendar, { type CalendarEvent } from '../components/Calendar'
import TextContainer from '../components/TextContainer'
import calendarIcon from '../assets/figma/calendar-icon.png'

/**
 * CalendarPost — Figma 240:3566 (calendarpost, 2160×2700 단일 포스트)
 *
 * BG(워터마크) 위에 Container(헤더: 브랜드 + 년월) + Calendar(월 그리드) +
 * textcontainer(Variant2: 타이틀+본문+뱃지) + 우하단 달력 아이콘(image46).
 * 좌표는 Figma 실측: Container y120, Frame y449(Calendar y0 → 80 → textcontainer y1674).
 * 기존 컴포넌트(BG·Container·TextContainer) 재사용 — 새로 만들지 않는다.
 */
export interface CalendarPostProps {
  brandLabel: string
  year: number
  month: number // 1-12
  events?: CalendarEvent[]
  holidays?: number[]
  /** 하단 textcontainer(Variant2). */
  title: string
  body: string
  badges: string[]
}

export default function CalendarPost({ brandLabel, year, month, events = [], holidays = [], title, body, badges }: CalendarPostProps) {
  return (
    <BG variant="워터마크">
      <div style={{ display: 'flex', flexDirection: 'column', width: 2160, height: 2700, paddingTop: 120, boxSizing: 'border-box' }}>
        {/* 헤더: 브랜드라벨 + 우측 년월(pagination 슬롯 재사용) */}
        <Container title={brandLabel} pagination={`${year}년 ${month}월`} />

        {/* 본문 프레임(y449): 달력 + 하단 텍스트 + 우하단 달력 아이콘 */}
        <div style={{ position: 'relative', marginTop: 28, width: 2160, boxSizing: 'border-box' }}>
          <div style={{ paddingLeft: 120, paddingRight: 120, boxSizing: 'border-box', width: 2160 }}>
            <Calendar year={year} month={month} events={events} holidays={holidays} />
            <div style={{ marginTop: 80 }}>
              <TextContainer variant="Variant2" title={title} body={body} badges={badges} />
            </div>
          </div>
          {/* image46: 우하단 장식 달력 아이콘 (Frame 기준 절대배치) */}
          <img src={calendarIcon} alt="" aria-hidden style={{ position: 'absolute', left: 1789, top: 1944, width: 362, height: 242, display: 'block' }} />
        </div>
      </div>
    </BG>
  )
}
