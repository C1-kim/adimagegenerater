import type { Meta, StoryObj } from '@storybook/react-vite'
import Calendar from './Calendar'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof Calendar> = { title: 'Components/Calendar', component: Calendar }
export default meta
type Story = StoryObj<typeof Calendar>

// 샘플 일정·청약 구간(달력 포스트와 동일 더미).
const EVENTS = [
  { date: 3, text: '서울시\n부동산\n토론회' },
  { date: 7, text: '강일/토지\n임대 청약' },
  { date: 10, text: '강일/토지\n임대 마감' },
  { date: 14, text: '송파/특공\n청약' },
  { date: 15, text: '송파/특공\n마감' },
  { date: 21, text: '분당 청약' },
  { date: 23, text: '분당 마감' },
]
const HIGHLIGHTS = [
  { start: 7, end: 10 },
  { start: 14, end: 15 },
  { start: 21, end: 23 },
]

const CAL_W = 1920
const CAL_H = 1594
const SCALE = 0.32

function Frame({ year, month }: { year: number; month: number }) {
  return (
    <Scaled width={CAL_W} height={CAL_H} scale={SCALE}>
      <Calendar year={year} month={month} events={EVENTS} highlights={HIGHLIGHTS} />
    </Scaled>
  )
}

// 주 수는 year·month에서 자동. 전체 높이 1594 고정, 행이 균등 분배.
export const Rows4: Story = { name: '4줄 (2026-02)', render: () => <Stack><Frame year={2026} month={2} /></Stack> }
export const Rows5: Story = { name: '5줄 (2026-09)', render: () => <Stack><Frame year={2026} month={9} /></Stack> }
export const Rows6: Story = { name: '6줄 (2026-05)', render: () => <Stack><Frame year={2026} month={5} /></Stack> }
