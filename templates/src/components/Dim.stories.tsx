import type { Meta, StoryObj } from '@storybook/react-vite'
import Dim from './Dim'
import BgImage from './BgImage'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof Dim> = { title: 'Components/Dim', component: Dim }
export default meta
type Story = StoryObj<typeof Dim>

// 랭킹 카드 배경 프레임 비율(피그마 기준).
const FRAME_W = 2160
const FRAME_H = 2700
const SCALE = 0.22

/** 부모(카드) 박스: relative + 고정 크기. 자식 레이어는 그 안에서 inset:0 로 채운다. */
function Frame({ children }: { children: React.ReactNode }) {
  return <div style={{ position: 'relative', width: FRAME_W, height: FRAME_H }}>{children}</div>
}

// 다크: 아래로 갈수록 어두워짐(#020a17). 흰 텍스트용(콘텐츠 카드 다크모드).
export const Dark: Story = {
  name: '사진 + Dim (다크)',
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage />
          <Dim tone="dark" />
        </Frame>
      </Scaled>
    </Stack>
  ),
}

// 라이트: 아래로 갈수록 밝아짐(흰색). 어두운 텍스트용(콘텐츠 카드 라이트모드).
export const Light: Story = {
  name: '사진 + Dim (라이트·화이트)',
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage />
          <Dim tone="light" />
        </Frame>
      </Scaled>
    </Stack>
  ),
}

// 다크/라이트 나란히 비교.
export const ToneCompare: Story = {
  name: '다크 vs 라이트 비교',
  render: () => (
    <div style={{ display: 'flex', gap: 24, padding: 24, flexWrap: 'wrap' }}>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage />
          <Dim tone="dark" />
        </Frame>
      </Scaled>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage />
          <Dim tone="light" />
        </Frame>
      </Scaled>
    </div>
  ),
}
