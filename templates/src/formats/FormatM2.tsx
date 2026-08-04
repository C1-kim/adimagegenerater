import { formats } from '../../schemas/formats'
import { M2_ILLUST_HEIGHT } from './constants'
import HeroBG from './HeroBG'
import HeroInfo from './HeroInfo'
import HeroIllust from './HeroIllust'
import ScaledFormat from './ScaledFormat'
import type { HeroData } from './heroData'

/**
 * FormatM2 — 1:1 정사각(2160×2160), google_all / meta_carousel.
 * Figma 125:3594 레이아웃: 상단 정보(서브·훅·설명, 중앙) + 하단 일러스트(중앙). 헤더·CTA 없음.
 * designW=2160(=출력폭)이라 스케일 1.0.
 */
const F = formats.m2
const DESIGN_W = 2160

export default function FormatM2({ hero, id }: { hero: HeroData; id?: string }) {
  return (
    <ScaledFormat outW={F.w} outH={F.h} designW={DESIGN_W} id={id}>
      <HeroBG w={DESIGN_W} h={(DESIGN_W * F.h) / F.w} theme={hero.theme}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            gap: 'var(--padding-h-large)', // 120 = padding-h-large 토큰
            paddingLeft: 'var(--padding-h-large)',
            paddingRight: 'var(--padding-h-large)',
            boxSizing: 'border-box',
          }}
        >
          <HeroInfo hero={hero} align="center" />
          <HeroIllust hero={hero} height={M2_ILLUST_HEIGHT} />
        </div>
      </HeroBG>
    </ScaledFormat>
  )
}
