import type { Meta, StoryObj } from '@storybook/react-vite'
import Container from './Container'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof Container> = { title: 'Components/Container', component: Container }
export default meta
type Story = StoryObj<typeof Container>

/** 7:54 — 상단바(Header + pagination) */
export const Bar: Story = {
  render: () => (
    <Stack>
      <Scaled width={2160} height={310} scale={0.4}>
        <Container title="리치고 브리핑" pagination="1/5" />
      </Scaled>
    </Stack>
  ),
}
