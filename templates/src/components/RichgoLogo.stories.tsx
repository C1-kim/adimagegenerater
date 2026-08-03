import type { Meta, StoryObj } from '@storybook/react-vite'
import RichgoLogo from './RichgoLogo'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof RichgoLogo> = { title: 'Components/RichgoLogo', component: RichgoLogo }
export default meta
type Story = StoryObj<typeof RichgoLogo>

export const Default: Story = {
  render: () => (
    <Stack>
      <Scaled width={544} height={160} scale={0.8}>
        <RichgoLogo />
      </Scaled>
    </Stack>
  ),
}
