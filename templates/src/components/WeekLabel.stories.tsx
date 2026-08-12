import type { Meta, StoryObj } from '@storybook/react-vite'
import WeekLabel from './WeekLabel'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof WeekLabel> = { title: 'Components/WeekLabel', component: WeekLabel }
export default meta
type Story = StoryObj<typeof WeekLabel>

// 요일 헤더는 부모가 높이를 정한다(Calendar에서 h125). 폭 1920.
export const Default: Story = {
  render: () => (
    <Stack>
      <Scaled width={1920} height={125} scale={0.4}>
        <div style={{ width: 1920, height: 125 }}>
          <WeekLabel />
        </div>
      </Scaled>
    </Stack>
  ),
}
