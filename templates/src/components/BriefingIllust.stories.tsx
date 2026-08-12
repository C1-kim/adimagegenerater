import type { Meta, StoryObj } from '@storybook/react-vite'
import BriefingIllust from './BriefingIllust'

const meta: Meta<typeof BriefingIllust> = { title: 'Components/BriefingIllust', component: BriefingIllust }
export default meta
type Story = StoryObj<typeof BriefingIllust>

// 어두운 배경 위에 올려 회색 박스 없이 투명하게 보이는지 확인.
// 부모(width 900)가 크기를 정하고, 일러스트는 비율 유지하며 스케일된다.
export const Ranking: Story = {
  render: () => (
    <div style={{ background: '#0b0f19', padding: 48, display: 'inline-block' }}>
      <div style={{ width: 900 }}>
        <BriefingIllust type="ranking" />
      </div>
    </div>
  ),
}

// 부모 크기에 따라 비율 유지하며 스케일되는지(작은 폭) 확인.
export const RankingSmall: Story = {
  render: () => (
    <div style={{ background: '#0b0f19', padding: 48, display: 'inline-block' }}>
      <div style={{ width: 420 }}>
        <BriefingIllust type="ranking" />
      </div>
    </div>
  ),
}
