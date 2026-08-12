import type { Meta, StoryObj } from '@storybook/react-vite'
import BG from './BG'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof BG> = { title: 'Components/BG', component: BG }
export default meta
type Story = StoryObj<typeof BG>

export const AllVariants: Story = {
  render: () => (
    <Stack>
      <Scaled width={2160} height={2700} scale={0.22}>
        <BG variant="blue" />
      </Scaled>
      <Scaled width={2160} height={2700} scale={0.22}>
        <BG variant="purple" />
      </Scaled>
      <Scaled width={2160} height={2700} scale={0.22}>
        <BG variant="워터마크" />
      </Scaled>
    </Stack>
  ),
}
