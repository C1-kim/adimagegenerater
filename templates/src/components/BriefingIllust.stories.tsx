import type { Meta, StoryObj } from '@storybook/react-vite'
import BriefingIllust, { type BriefingIllustType } from './BriefingIllust'
import { Scaled } from './_story-utils'

const meta: Meta<typeof BriefingIllust> = { title: 'Components/BriefingIllust', component: BriefingIllust }
export default meta
type Story = StoryObj<typeof BriefingIllust>

// 에셋이 연결된 유형만(현재 ranking). 유형 추가 시 이 배열에 넣는다.
const VARIANTS: BriefingIllustType[] = ['ranking']

// 표시 규격. 폭 1475(원본 노드 폭), 높이는 에셋 비율(2950:2212) 유지.
const W = 1475
const H = Math.round(W * (2212 / 2950))

// ThumbnailIllust와 동일한 All Variants 형식 + 어두운 배경(투명 확인).
export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
        alignItems: 'flex-start',
        padding: 24,
        background: '#0b0f19',
      }}
    >
      {VARIANTS.map((v) => (
        <div key={v}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, marginBottom: 6, color: '#e8e8e8' }}>{v}</div>
          <Scaled width={W} height={H} scale={0.3}>
            <BriefingIllust type={v} />
          </Scaled>
        </div>
      ))}
    </div>
  ),
}
