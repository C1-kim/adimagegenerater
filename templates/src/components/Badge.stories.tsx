import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from './Badge'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof Badge> = { title: 'Components/Badge', component: Badge }
export default meta
type Story = StoryObj<typeof Badge>

// 배지 글로우(box-shadow 104px)가 잘리지 않도록 여백을 둔 래퍼.
const glowPad: React.CSSProperties = { padding: 160, background: '#ffffff', display: 'inline-block' }

export const AllVariants: Story = {
  render: () => (
    <Stack>
      <Scaled width={720} height={520} scale={0.6}>
        <div style={glowPad}>
          <Badge label="라벨값" variant="blue" />
        </div>
      </Scaled>
      <Scaled width={720} height={520} scale={0.6}>
        <div style={glowPad}>
          <Badge label="라벨값" variant="gray" />
        </div>
      </Scaled>
    </Stack>
  ),
}
