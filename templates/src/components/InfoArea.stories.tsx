import type { Meta, StoryObj } from '@storybook/react-vite'
import InfoArea from './InfoArea'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof InfoArea> = { title: 'Components/InfoArea', component: InfoArea }
export default meta
type Story = StoryObj<typeof InfoArea>

const HEADLINE = '헤드라인이 들어갑니다. 이 영역에 들어갑니다.'
const DESC = '디스크립션 내용이 들어갑니다. 최대 두줄이 들어가고 안넘어가게해주세요.'

export const AllTypes: Story = {
  render: () => (
    <Stack>
      <Scaled width={2160} height={1080} scale={0.3}>
        <InfoArea type="type1" subheadline="서브헤드라인" headline={HEADLINE} description={DESC} />
      </Scaled>
      <Scaled width={2160} height={720} scale={0.3}>
        <InfoArea type="type2" subheadline="서브헤드라인" headline={HEADLINE} />
      </Scaled>
      <Scaled width={2160} height={900} scale={0.3}>
        <InfoArea type="type3" headline={HEADLINE} description={DESC} />
      </Scaled>
    </Stack>
  ),
}
