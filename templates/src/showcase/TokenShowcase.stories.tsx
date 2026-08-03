import type { Meta, StoryObj } from '@storybook/react-vite'
import TokenShowcase from './TokenShowcase'

/**
 * 디자인 토큰 쇼케이스.
 * tokens/tokens.json(SSOT)을 읽어 색/타이포/간격/블러를 자동 렌더한다(하드코딩 없음).
 */
const meta: Meta<typeof TokenShowcase> = {
  title: 'Design Tokens/Showcase',
  component: TokenShowcase,
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

type Story = StoryObj<typeof TokenShowcase>

export const Showcase: Story = {}
