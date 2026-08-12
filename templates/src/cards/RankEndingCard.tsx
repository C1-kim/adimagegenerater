import BG from '../components/BG'
import RichgoLogo from '../components/RichgoLogo'
import InfoArea from '../components/InfoArea'
import ButtonLarge from '../components/ButtonLarge'
import endingIllust from '../assets/figma/aptarea-ending-illust.png'
import rankGlow from '../assets/figma/rank-glow.svg'
import type { RankCardCommon, RankEndingData } from './types'

/**
 * RankEndingCard — Figma 225:3434 (rankingcarousel/ending)
 *
 * BG(purple) 위에 로고(상단중앙) + Image Section(글로우 + 엔딩 일러 image29) + Text Section(InfoArea + CTA).
 * image29 일러는 기존 aptarea 엔딩 에셋 재사용(새로 export하지 않음 — Figma에서 동일 일러 확인).
 * 좌표는 Figma 실측: 로고 y360 → 200 → Container y720(ImageSection h551, gap120, TextSection).
 */
export interface RankEndingCardProps extends RankCardCommon, RankEndingData {}

const GLOW_W = 1210
const GLOW_H = 880

export default function RankEndingCard({ copy, buttonText }: RankEndingCardProps) {
  return (
    <BG variant="purple">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 2160 }}>
        <div style={{ marginTop: 360 }}>
          <RichgoLogo />
        </div>

        {/* 로고(끝 y520) → 200 → Container(y720) */}
        <div style={{ marginTop: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 120, width: 2160 }}>
          {/* Image Section(h551): 글로우 + 엔딩 일러(중앙, 상하로 살짝 넘침) */}
          <div style={{ position: 'relative', width: 2160, height: 551 }}>
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: GLOW_W, height: GLOW_H }}>
              <img src={rankGlow} alt="" aria-hidden style={{ position: 'absolute', top: '-34.09%', bottom: '-34.09%', left: '-24.79%', right: '-24.79%', width: 'auto', height: 'auto', display: 'block' }} />
            </div>
            {/* image 29: left515 top-63 w1130 h678 (Figma 실측) */}
            <img src={endingIllust} alt="" style={{ position: 'absolute', left: 515, top: -63, width: 1130, height: 678, objectFit: 'cover', display: 'block' }} />
          </div>

          {/* Text Section: 헤드라인(중앙) + CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 80, width: 2160 }}>
            <InfoArea type="type3" align="center" headline={copy} />
            <ButtonLarge label={buttonText} />
          </div>
        </div>
      </div>
    </BG>
  )
}
