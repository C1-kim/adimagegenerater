import type { Meta, StoryObj } from '@storybook/react-vite'
import TextContainer from './TextContainer'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof TextContainer> = { title: 'Components/TextContainer', component: TextContainer }
export default meta
type Story = StoryObj<typeof TextContainer>

export const Default: Story = {
  render: () => (
    <Stack>
      <Scaled width={1920} height={400} scale={0.4}>
        <TextContainer text="오르빗은 개발과 디자인 프로세스의 최대 효율화를 목적으로 한다." />
      </Scaled>
    </Stack>
  ),
}
