import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from './Badge'
import Row from './Row'
import InfoArea from './InfoArea'

/**
 * 실측 대조용 캡처 스토리(1:1, 축소 없음). Playwright가 각 노드를 id로 캡처한다.
 * 스토리북 UI에는 노출되나 대조 전용이다.
 */
const meta: Meta = { title: 'Internal/Capture' }
export default meta
type Story = StoryObj

const box: React.CSSProperties = { background: '#ffffff', display: 'inline-block', alignSelf: 'flex-start' }
const H = 'headline이 들어갑니다. 이 영역에 들어갑니다.'.replace('headline', '헤드라인')
const D = '디스크립션 내용이 들어갑니다. 최대 두줄이 들어가고 안넘어가게해주세요.'

export const Targets: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 120, padding: 40, background: '#ffffff' }}>
      <div id="cap-badge-blue" style={{ ...box, padding: 160 }}><Badge label="라벨값" variant="blue" /></div>
      <div id="cap-badge-gray" style={{ ...box, padding: 160 }}><Badge label="라벨값" variant="gray" /></div>
      <div id="cap-row-default" style={box}><Row label="면적" value="전용 53.82" badgeText="약 16평" variant="default" /></div>
      <div id="cap-row-blur" style={box}><Row label="면적" value="전용 53.82" badgeText="유료입니다" variant="blur" /></div>
      <div id="cap-info-type1" style={box}><InfoArea type="type1" subheadline="서브헤드라인" headline={H} description={D} /></div>
      <div id="cap-info-type2" style={box}><InfoArea type="type2" subheadline="서브헤드라인" headline={H} /></div>
      <div id="cap-info-type3" style={box}><InfoArea type="type3" headline={H} description={D} /></div>
    </div>
  ),
}
