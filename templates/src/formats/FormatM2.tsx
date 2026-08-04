import { formats } from '../../schemas/formats'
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
            gap: 120,
            paddingLeft: 'var(--padding-h-large)',
            paddingRight: 'var(--padding-h-large)',
            boxSizing: 'border-box',
          }}
        >
          <HeroInfo hero={hero} align="center" />
          {/* 이미지 70% 스케일감 → height 640 */}
          <HeroIllust hero={hero} height={640} />
        </div>
      </HeroBG>
    </ScaledFormat>
  )
}
