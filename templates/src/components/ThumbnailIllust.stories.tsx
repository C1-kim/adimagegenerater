import type { Meta, StoryObj } from '@storybook/react-vite'
import ThumbnailIllust, { type ThumbnailIllustVariant } from './ThumbnailIllust'
import { Scaled, Stack } from './_story-utils'

const meta: Meta<typeof ThumbnailIllust> = { title: 'Components/ThumbnailIllust', component: ThumbnailIllust }
export default meta
type Story = StoryObj<typeof ThumbnailIllust>

const VARIANTS: ThumbnailIllustVariant[] = ['기본', '호재', '재건축', '갭투자', '대장주', '경매', '경매엔딩', '단지엔딩', '랭킹']

export const AllVariants: Story = {
  render: () => (
    <Stack>
      {VARIANTS.map((v) => (
        <div key={v}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, marginBottom: 6 }}>{v}</div>
          <Scaled width={1475} height={880} scale={0.3}>
            <ThumbnailIllust variant={v} height={880} />
          </Scaled>
        </div>
      ))}
    </Stack>
  ),
}
