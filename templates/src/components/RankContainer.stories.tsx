import type { Meta, StoryObj } from '@storybook/react-vite'
import RankContainer from './RankContainer'

const meta: Meta<typeof RankContainer> = { title: 'Components/RankContainer', component: RankContainer }
export default meta
type Story = StoryObj<typeof RankContainer>

// 금·은·동·다크를 한눈에 확인(rank 1/2/3 → 금/은/동, 7 → 다크).
export const AllTiers: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 40, alignItems: 'center', padding: 24 }}>
      <RankContainer rank={1} />
      <RankContainer rank={2} />
      <RankContainer rank={3} />
      <RankContainer rank={7} />
    </div>
  ),
}
