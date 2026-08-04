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

type Mode = 'light' | 'dark'

/**
 * Show — 캐러셀을 지정 모드로 렌더. data-theme='dark'를 래퍼에 세팅하면
 * 카드의 --color-* 변수가 캐스케이드로 다크 오버라이드를 받는다(라이트는 :root 상속).
 * 프리뷰 배경도 모드에 맞춰 대비를 준다.
 */
function Show({ config, mode = 'light' }: { config: CarouselConfig; mode?: Mode }) {
  return (
    <div
      data-theme={mode === 'dark' ? 'dark' : undefined}
      style={{ padding: 24, background: mode === 'dark' ? '#070913' : '#ffffff' }}
    >
      <Scaled width={2160} height={totalHeight(config)} scale={0.13}>
        <Carousel config={config} gap={GAP} />
      </Scaled>
    </div>
  )
}

const meta: Meta = { title: 'Carousels/case-a', parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj

/** 경매(auction) — theme blue, 5장. 라이트 */
export const AuctionLight: Story = { render: () => <Show config={auctionConfig} mode="light" /> }

/** 경매(auction) — theme blue, 5장. 다크 */
export const AuctionDark: Story = { render: () => <Show config={auctionConfig} mode="dark" /> }

/** 미래가격(aptarea) — theme purple, 5장. 라이트 */
export const AptareaLight: Story = { render: () => <Show config={aptareaConfig} mode="light" /> }

/** 미래가격(aptarea) — theme purple, 5장. 다크 */
export const AptareaDark: Story = { render: () => <Show config={aptareaConfig} mode="dark" /> }
