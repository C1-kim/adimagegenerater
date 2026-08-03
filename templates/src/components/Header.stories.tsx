import type { Meta, StoryObj } from '@storybook/react-vite'
import Header from './Header'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof Header> = { title: 'Components/Header', component: Header }
export default meta
type Story = StoryObj<typeof Header>

export const Default: Story = {
  render: () => (
    <Stack>
      <Scaled width={900} height={170} scale={0.7}>
        <Header title="리치고 경매 브리핑" />
      </Scaled>
    </Stack>
  ),
}
