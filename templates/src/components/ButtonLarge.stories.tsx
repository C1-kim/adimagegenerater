import type { Meta, StoryObj } from '@storybook/react-vite'
import ButtonLarge from './ButtonLarge'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof ButtonLarge> = { title: 'Components/ButtonLarge', component: ButtonLarge }
export default meta
type Story = StoryObj<typeof ButtonLarge>

export const Default: Story = {
  render: () => (
    <Stack>
      <Scaled width={1400} height={400} scale={0.45}>
        <ButtonLarge label="리치고 경매 분석 보기" />
      </Scaled>
    </Stack>
  ),
}
