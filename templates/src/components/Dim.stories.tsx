import type { Meta, StoryObj } from '@storybook/react-vite'
import Dim from './Dim'
import BgImage from './BgImage'
import { Scaled, Stack } from './_story-utils'
import { PHOTO_LANDSCAPE } from './_bgimage-fixtures'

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

// 밝은 사진 위에 Dim을 얹어 하단만 어두워지는지 확인.
export const OverPhoto: Story = {
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage src={PHOTO_LANDSCAPE} />
          <Dim />
        </Frame>
      </Scaled>
    </Stack>
  ),
}

// 합쳐보는 스토리: [사진 + 그 위 Dim] 겹쳐 실제 배경 느낌 확인(RankInfoArea는 넣지 않는다).
export const PhotoWithDim: Story = {
  name: '사진 + Dim 합성',
  render: () => (
    <Stack>
      <Scaled width={FRAME_W} height={FRAME_H} scale={SCALE}>
        <Frame>
          <BgImage src={PHOTO_LANDSCAPE} alt="단지 사진" />
          <Dim />
        </Frame>
      </Scaled>
    </Stack>
  ),
}
