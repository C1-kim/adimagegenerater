import type { Meta, StoryObj } from '@storybook/react-vite'
import BgImage from './BgImage'
import { Scaled, Stack } from './_story-utils'
import { PHOTO_LANDSCAPE, PHOTO_PORTRAIT } from './_bgimage-fixtures'

const meta: Meta<typeof BgImage> = { title: 'Components/BgImage', component: BgImage }
export default meta
type Story = StoryObj<typeof BgImage>

// 랭킹 카드 배경 프레임 비율(피그마 기준).
const FRAME_W = 2160
const FRAME_H = 2700
const SCALE = 0.22

/** 부모(카드) 박스: relative + 고정 크기. BgImage는 그 안에서 inset:0 로 채운다. */
function Frame({ children }: { children: React.ReactNode }) {
  return <div style={{ position: 'relative', width: FRAME_W, height: FRAME_H, background: '#e5e7eb' }}>{children}</div>
}

// 가로형/세로형 사진 모두 카드를 꽉 채우고 중앙 크롭되는지 확인.
export const Cover: Story = {
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage src={PHOTO_LANDSCAPE} alt="가로형 단지 사진" />
        </Frame>
      </Scaled>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage src={PHOTO_PORTRAIT} alt="세로형 단지 사진" />
        </Frame>
      </Scaled>
    </Stack>
  ),
}

// src 미연결 시: 피그마 기본 단지 사진(심볼 225:3402 "낮")이 뜨는지 확인.
export const Default: Story = {
  name: '기본 이미지(src 미연결)',
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage />
        </Frame>
      </Scaled>
    </Stack>
  ),
}
