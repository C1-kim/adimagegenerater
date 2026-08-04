import { formats } from '../../schemas/formats'
import { M1_ILLUST_COL_WIDTH, M1_ILLUST_HEIGHT } from './constants'
import HeroBG from './HeroBG'
import HeroInfo from './HeroInfo'
import HeroIllust from './HeroIllust'
import ScaledFormat from './ScaledFormat'
import type { HeroData } from './heroData'

/**
 * FormatM1 — 1.91:1 가로 배너(2400×1256), google_discover / gmail / gdn.
 * Figma 125:3561 레이아웃: 왼쪽 정보(서브·훅·설명, 좌측정렬) + 오른쪽 일러스트. 헤더·CTA 없음.
 * designW=2160 조립 후 scale=2400/2160≈1.111.
 */
const F = formats.m1
const DESIGN_W = 2160
const DESIGN_H = (DESIGN_W * F.h) / F.w // ≈1130

export default function FormatM1({ hero, id }: { hero: HeroData; id?: string }) {
  return (
    <ScaledFormat outW={F.w} outH={F.h} designW={DESIGN_W} id={id}>
      <HeroBG w={DESIGN_W} h={DESIGN_H} theme={hero.theme}>
        <div
          style={{
            display: 'flex',
            height: '100%',
            alignItems: 'center',
            paddingLeft: 'var(--padding-h-large)',
            paddingRight: 'var(--padding-h-medium)',
            boxSizing: 'border-box',
            gap: 'var(--space-standard)',
          }}
        >
          <div style={{ flex: '1 1 0', minWidth: 0 }}>
            <HeroInfo hero={hero} align="start" />
          </div>
          <div style={{ flexShrink: 0, width: M1_ILLUST_COL_WIDTH, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <HeroIllust hero={hero} height={M1_ILLUST_HEIGHT} />
          </div>
        </div>
      </HeroBG>
    </ScaledFormat>
  )
}
