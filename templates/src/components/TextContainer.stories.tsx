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

// Variant2: 타이틀 + 라벨 뱃지 wrap(달력 포스트 하단 범례).
export const Variant2: Story = {
  render: () => (
    <Stack>
      <Scaled width={1920} height={340} scale={0.4}>
        <TextContainer variant="Variant2" title="이번 달 청약 캘린더" badges={['강일/토지임대', '송파/특공', '분당', '부동산 토론회']} />
      </Scaled>
    </Stack>
  ),
}
