import type { Meta, StoryObj } from '@storybook/react-vite'
import ThumbnailCard from '../cards/ThumbnailCard'
import ContentCard from '../cards/ContentCard'
import EndingCard from '../cards/EndingCard'
import { auctionConfig } from './auction'
import { aptareaConfig } from './aptarea'

/** 실측 대조용 1:1 카드 캡처(축소 없음). Playwright가 id로 캡처. */
const meta: Meta = { title: 'Internal/CardCapture' }
export default meta
type Story = StoryObj

const a = auctionConfig
const p = aptareaConfig

export const Targets: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 80, alignItems: 'flex-start' }}>
      <div id="cap-auction-thumb">
        <ThumbnailCard theme={a.theme} brandLabel={a.brandLabel} pagination="1/5" {...a.thumbnail} />
      </div>
      <div id="cap-auction-content1">
        <ContentCard theme={a.theme} brandLabel={a.brandLabel} pagination="2/5" {...a.content[0]} />
      </div>
      <div id="cap-auction-ending">
        <EndingCard theme={a.theme} brandLabel={a.brandLabel} pagination="5/5" {...a.ending} />
      </div>
      <div id="cap-aptarea-thumb">
        <ThumbnailCard theme={p.theme} brandLabel={p.brandLabel} pagination="1/3" {...p.thumbnail} />
      </div>
      <div id="cap-aptarea-content1">
        <ContentCard theme={p.theme} brandLabel={p.brandLabel} pagination="2/3" {...p.content[0]} />
      </div>
    </div>
  ),
}
