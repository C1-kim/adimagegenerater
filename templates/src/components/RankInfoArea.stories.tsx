import type { Meta, StoryObj } from '@storybook/react-vite'
import RankInfoArea from './RankInfoArea'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof RankInfoArea> = { title: 'Components/RankInfoArea', component: RankInfoArea }
export default meta
type Story = StoryObj<typeof RankInfoArea>

// 지시서 예시 데이터.
const SAMPLE = {
  rank: 1,
  aptaddress: '서울 강서구 마곡동',
  aptname: '신안(327-53)',
  value: '77%',
  // 임의 20포인트(상승 추세 + 변동) — 미니차트 모양 확인용.
  graph: [42, 45, 44, 48, 50, 49, 53, 55, 58, 57, 60, 63, 62, 66, 70, 68, 72, 75, 74, 77],
  description:
    '최근 3개월 실거래 기준 상승세가 뚜렷합니다. 인근 개발 호재와 교통 개선 기대가 반영되며 매수 문의가 늘고 있습니다. 동일 평형 대비 저평가 구간으로 판단됩니다.',
}

// 카드는 2160 폭 → 축소 렌더. onDark는 어두운 배경을 깔아 흰 텍스트가 보이게 한다.
const FRAME_W = 2160
const FRAME_H = 760

export const OnDark: Story = {
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={0.4}>
        <div style={{ width: FRAME_W, minHeight: FRAME_H, background: '#0b0f19', display: 'flex', alignItems: 'center' }}>
          <RankInfoArea {...SAMPLE} tone="onDark" />
        </div>
      </Scaled>
    </Stack>
  ),
}

export const OnLight: Story = {
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={0.4}>
        <div style={{ width: FRAME_W, minHeight: FRAME_H, background: '#ffffff', display: 'flex', alignItems: 'center' }}>
          <RankInfoArea {...SAMPLE} tone="onLight" />
        </div>
      </Scaled>
    </Stack>
  ),
}
