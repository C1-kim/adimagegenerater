import type { Meta, StoryObj } from '@storybook/react-vite'
import Row from './Row'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof Row> = { title: 'Components/Row', component: Row }
export default meta
type Story = StoryObj<typeof Row>

export const AllVariants: Story = {
  render: () => (
    <Stack>
      <Scaled width={2160} height={216} scale={0.4}>
        <Row label="면적" value="전용 53.82" badgeText="약 16평" variant="default" />
      </Scaled>
      <Scaled width={2160} height={216} scale={0.4}>
        <Row label="면적" value="전용 53.82" badgeText="유료입니다" variant="blur" />
      </Scaled>
    </Stack>
  ),
}
