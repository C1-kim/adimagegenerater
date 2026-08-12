import type { Meta, StoryObj } from '@storybook/react-vite'
import CalendarDay from './CalendarDay'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof CalendarDay> = { title: 'Components/CalendarDay', component: CalendarDay }
export default meta
type Story = StoryObj<typeof CalendarDay>

// day는 부모(주 행)가 flex-1로 폭을, 높이를 정한다. 여러 상태를 한 줄에 나열.
export const Variants: Story = {
  name: '상태 비교',
  render: () => (
    <Stack>
      <Scaled width={1920} height={294} scale={0.4}>
        <div style={{ display: 'flex', width: 1920, height: 294 }}>
          <CalendarDay day={3} variant="기본" event={{ text: '서울시\n부동산\n토론회' }} />
          <CalendarDay day={6} variant="공휴일" />
          <CalendarDay day={7} variant="기본" highlighted event={{ text: '강일/토지\n임대 청약' }} />
          <CalendarDay day={12} variant="공휴일" highlighted />
          <CalendarDay day={30} variant="기본" muted />
          <CalendarDay day={31} variant="공휴일" muted />
          <CalendarDay day={1} variant="기본" last />
        </div>
      </Scaled>
    </Stack>
  ),
}
