import { formats } from '../../schemas/formats'
import ButtonLarge from '../components/ButtonLarge'
import RichgoLogo from '../components/RichgoLogo'
import { M4_ILLUST_HEIGHT, M4_LOGO_INFO_GAP } from './constants'
import HeroBG from './HeroBG'
import HeroInfo from './HeroInfo'
import HeroIllust from './HeroIllust'
import ScaledFormat from './ScaledFormat'
import type { HeroData } from './heroData'

/**
 * FormatM4 — 9:16 세로 스토리(1080×1920), youtube_shorts / instagram_story_reels.
 * 정보(서브·훅·설명, 중앙) + 일러스트(중앙) + 하단 CTA(엔딩 버튼). 헤더 없음.
 * designW=2160 조립 후 scale=1080/2160=0.5. 세이프에어리어(출력 상/하 250) → design 500 패딩.
 */
const F = formats.m4
const DESIGN_W = 2160
const SCALE = F.w / DESIGN_W // 0.5
const SAFE_TOP = (F.safeArea?.top ?? 0) / SCALE
const SAFE_BOTTOM = (F.safeArea?.bottom ?? 0) / SCALE

export default function FormatM4({ hero, id }: { hero: HeroData; id?: string }) {
  return (
    <ScaledFormat outW={F.w} outH={F.h} designW={DESIGN_W} id={id}>
      <HeroBG w={DESIGN_W} h={(DESIGN_W * F.h) / F.w} theme={hero.theme}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '100%',
            paddingTop: SAFE_TOP,
            paddingBottom: SAFE_BOTTOM,
            paddingLeft: 'var(--padding-h-large)',
            paddingRight: 'var(--padding-h-large)',
            boxSizing: 'border-box',
          }}
        >
          {/* 최상단: 로고 + info (간격 2배) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: M4_LOGO_INFO_GAP }}>
            <RichgoLogo />
            {/* m4는 info를 살짝 키움 */}
            <HeroInfo hero={hero} align="center" scale={1.15} />
          </div>
          {/* 일러스트: 남는 중앙 공간 */}
          <HeroIllust hero={hero} height={M4_ILLUST_HEIGHT} />
          {/* 하단 CTA (엔딩 버튼) */}
          <ButtonLarge label={hero.cta} />
        </div>
      </HeroBG>
    </ScaledFormat>
  )
}
