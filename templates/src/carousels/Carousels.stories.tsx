import type { Meta, StoryObj } from '@storybook/react-vite'
import Carousel from '../cards/Carousel'
import type { CarouselConfig } from '../cards/types'
import { Scaled } from '../components/_story-utils'
import { auctionConfig } from './auction'
import { aptareaConfig } from './aptarea'

const GAP = 120
const CARD_H = 2700
/** 카드 수에 따른 전체 캐러셀 높이. */
const totalHeight = (config: CarouselConfig) => {
  const n = 1 + config.content.length + 1
  return n * CARD_H + (n - 1) * GAP
}

function Show({ config }: { config: CarouselConfig }) {
  return (
    <div style={{ padding: 24 }}>
      <Scaled width={2160} height={totalHeight(config)} scale={0.13}>
        <Carousel config={config} gap={GAP} />
      </Scaled>
    </div>
  )
}

const meta: Meta = { title: 'Carousels/case-a', parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj

/** 경매(auction) — theme blue, 5장(thumbnail + content×3 + ending) */
export const Auction: Story = { render: () => <Show config={auctionConfig} /> }

/** 미래가격(aptarea) — theme yellow, 3장(thumbnail + content×1 + ending) */
export const Aptarea: Story = { render: () => <Show config={aptareaConfig} /> }

// 콘텐츠 가변 확인: content 3개(→5장) / 5개(→7장). pagination 자동 산출 검증.
const content3: CarouselConfig = auctionConfig // content 3개
const content5: CarouselConfig = {
  ...auctionConfig,
  content: [...auctionConfig.content, auctionConfig.content[0], auctionConfig.content[1]],
}

export const ContentCount3: Story = { render: () => <Show config={content3} /> }
export const ContentCount5: Story = { render: () => <Show config={content5} /> }
