import BG from '../components/BG'
import RichgoLogo from '../components/RichgoLogo'
import InfoArea from '../components/InfoArea'
import ButtonLarge from '../components/ButtonLarge'
import type { CardCommon, EndingData } from './types'

/**
 * EndingCard — auctioncarousel/case-a/ending (28:1853), aptareacarousel/case-a/ending (28:2150)
 *
 * BG(테마) 위에: 로고(top360) + 일러스트(Image Section) + 중앙 InfoArea(헤드라인+서브) + ButtonLarge.
 * (Figma 변경 반영: 로고와 텍스트 사이에 일러스트 추가)
 * brandLabel/pagination은 인터페이스 통일용으로만 받는다(엔딩엔 헤더 없음).
 */
export type EndingCardProps = CardCommon & EndingData

export default function EndingCard({ theme, illustration, headline, subtitle, buttonText }: EndingCardProps) {
  return (
    <BG variant={theme}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 2160 }}>
        <div style={{ marginTop: 360 }}>
          <RichgoLogo />
        </div>
        {/* 로고(top360,h160,bottom520) → Container(top720): 간격 200 */}
        <div style={{ marginTop: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 120, width: 2160 }}>
          {/* Image Section (h551, 일러스트 중앙) */}
          <div style={{ height: 551, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <img src={illustration} alt="" width={1131} height={678} style={{ objectFit: 'contain', display: 'block' }} />
          </div>
          {/* Text Section */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 80, width: 2160 }}>
            <InfoArea type="type3" align="center" headline={headline} description={subtitle} />
            <ButtonLarge label={buttonText} />
          </div>
        </div>
      </div>
    </BG>
  )
}
