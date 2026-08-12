import type { Meta, StoryObj } from '@storybook/react-vite'
import BgImage from './BgImage'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof BgImage> = { title: 'Components/BgImage', component: BgImage }
export default meta
type Story = StoryObj<typeof BgImage>

// 랭킹 카드 배경 프레임 비율(피그마 기준).
const FRAME_W = 2160
const FRAME_H = 2700
const SCALE = 0.22

/** 부모(카드) 박스: relative + 고정 크기. BgImage는 그 안에서 inset:0 로 채운다. */
function Frame({ w = FRAME_W, h = FRAME_H, children }: { w?: number; h?: number; children: React.ReactNode }) {
  return <div style={{ position: 'relative', width: w, height: h, background: '#e5e7eb' }}>{children}</div>
}

// src 미연결 시: 피그마 기본 단지 사진(심볼 225:3402 "낮")이 뜬다.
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

// cover 검증: 프레임 비율을 가로형/세로형으로 바꿔도 기본 사진이 안 깨지고 꽉 차며 중앙 크롭되는지 확인.
export const Cover: Story = {
  name: 'cover 크롭(프레임 비율 변형)',
  render: () => (
    <Stack>
      {/* 가로형 프레임(16:9) */}
      <Scaled width={2160} height={1215} scale={SCALE}>
        <Frame w={2160} h={1215}>
          <BgImage />
        </Frame>
      </Scaled>
      {/* 세로형 프레임(9:16) */}
      <Scaled width={1215} height={2160} scale={SCALE}>
        <Frame w={1215} h={2160}>
          <BgImage />
        </Frame>
      </Scaled>
    </Stack>
  ),
}
