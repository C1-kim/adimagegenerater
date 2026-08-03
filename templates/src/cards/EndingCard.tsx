import BG from '../components/BG'
import RichgoLogo from '../components/RichgoLogo'
import InfoArea from '../components/InfoArea'
import ButtonLarge from '../components/ButtonLarge'
import type { CardCommon, EndingData } from './types'

/**
 * EndingCard — auctioncarousel/case-a/ending (28:1853)
 *
 * BG(테마) 위에 로고 중심 + 중앙 InfoArea(헤드라인+서브) + ButtonLarge.
 * 이 카드에는 헤더/pagination이 없다(Figma 기준). brandLabel/pagination은 인터페이스 통일용으로만 받는다.
 */
export type EndingCardProps = CardCommon & EndingData

export default function EndingCard({ theme, headline, subtitle, buttonText }: EndingCardProps) {
  return (
    <BG variant={theme}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 2160, paddingTop: 360 }}>
        <RichgoLogo />
        {/* 로고(top360,h160) → 콘텐츠(top742): 간격 222 */}
        <div style={{ marginTop: 222, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 200, width: 2160 }}>
          <InfoArea type="type3" align="center" headline={headline} description={subtitle} />
          <ButtonLarge label={buttonText} />
        </div>
      </div>
    </BG>
  )
}
