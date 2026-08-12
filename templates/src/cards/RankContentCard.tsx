import { useEffect, useState } from 'react'
import BgImage from '../components/BgImage'
import Dim from '../components/Dim'
import Container from '../components/Container'
import RankInfoArea from '../components/RankInfoArea'
import bgImageDefault from '../assets/figma/bg-image-default.png'
import type { RankCardCommon, RankContentData } from './types'

/**
 * RankContentCard — Figma 221:2980 (rankingcarousel/content)
 *
 * 배경 사진(BgImage) + 딤(Dim)을 카드 전체에 absolute inset-0로 깔고,
 * 그 위에 Container(헤더) + RankInfoArea(하단, tone="onDark").
 * 좌표는 Figma 실측: Container y120(paddingTop120), RankInfoArea y1753(하단 정렬, paddingBottom122).
 *
 * 헤더 텍스트색: 배경 사진 상단 밝기를 자동 감지해 전환한다.
 *  - 상단이 밝으면(하늘 등) 어두운 텍스트, 어두우면 흰 텍스트 → 어떤 사진이 와도 헤더 가독성 확보.
 *  - 하단 Dim+RankInfoArea는 theme에 따라 전환:
 *    dark = 어두운 딤 + 흰 텍스트 / light = 흰 딤 + 어두운 텍스트.
 */
export interface RankContentCardProps extends RankCardCommon, RankContentData {
  /** 카드 테마. 하단 Dim/RankInfoArea 톤을 정한다(기본 dark). */
  theme?: 'light' | 'dark'
}

// 헤더 온-라이트(밝은 배경 위) 텍스트색. 토큰 테마 스코프가 카드 로컬에 안 걸려(전역 다크 상속)
// 여기서 직접 지정한다. 흰색은 on-button 토큰을 쓰고, 어두운색만 로컬 상수(= tokens 라이트 neutral값).
// Dim(#020a17)·RankContainer 뱃지색과 동일한 "토큰 밖 로컬 예외" 취급.
const HEADER_ONLIGHT_PRIMARY = '#18253d' // = tokens :root --color-foreground-neutral-primary
const HEADER_ONLIGHT_SECONDARY = '#18253d99'

/** 헤더 뒤 배경(사진 상단 밴드) 평균 휘도로 밝음/어두움 판정. 실패(외부이미지 CORS 등) 시 어두움 가정(흰 텍스트). */
function useHeaderOnLight(src: string): boolean {
  const [onLight, setOnLight] = useState(false)
  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      try {
        const bandH = Math.max(1, Math.floor(img.naturalHeight * 0.2)) // 상단 20%(헤더 영역)
        const cvs = document.createElement('canvas')
        cvs.width = 24
        cvs.height = 6
        const cx = cvs.getContext('2d')
        if (!cx) return
        cx.drawImage(img, 0, 0, img.naturalWidth, bandH, 0, 0, 24, 6)
        const d = cx.getImageData(0, 0, 24, 6).data
        let sum = 0
        for (let i = 0; i < d.length; i += 4) sum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
        const avg = sum / (d.length / 4) // 0(검정)~255(흰색)
        setOnLight(avg > 150) // 밝으면 어두운 텍스트
      } catch {
        setOnLight(false) // tainted canvas 등 → 흰 텍스트 유지
      }
    }
    img.onerror = () => {
      if (!cancelled) setOnLight(false)
    }
    img.src = src
    return () => {
      cancelled = true
    }
  }, [src])
  return onLight
}

export default function RankContentCard({
  brandLabel,
  pagination,
  rank,
  aptaddress,
  aptname,
  value,
  graph,
  description,
  bgImage,
  mood = '낮',
  theme = 'dark',
}: RankContentCardProps) {
  const isLight = theme === 'light'
  const resolvedSrc = bgImage ?? bgImageDefault
  const headerOnLight = useHeaderOnLight(resolvedSrc)

  // 헤더 텍스트색: 밝은 배경이면 어두운색(로컬), 어두운 배경이면 흰색(on-button 토큰).
  const headerVars = (
    headerOnLight
      ? { '--color-foreground-neutral-primary': HEADER_ONLIGHT_PRIMARY, '--color-foreground-neutral-secondary': HEADER_ONLIGHT_SECONDARY }
      : { '--color-foreground-neutral-primary': 'var(--color-foreground-on-button)', '--color-foreground-neutral-secondary': 'rgba(255,255,255,0.6)' }
  ) as React.CSSProperties

  return (
    <div style={{ position: 'relative', width: 2160, height: 2700, overflow: 'hidden' }}>
      {/* 배경 레이어: 사진 → 딤(둘 다 카드 전체). 딤 방향은 테마에 따라(어두움/밝음). */}
      <BgImage src={bgImage} mood={mood} />
      <Dim tone={isLight ? 'light' : 'dark'} />

      {/* 전경: 헤더(상단) + RankInfoArea(하단) */}
      <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', paddingTop: 120, paddingBottom: 122, boxSizing: 'border-box' }}>
        {/* 헤더: 배경 밝기에 따라 텍스트색 전환(CSS 변수 로컬 오버라이드) */}
        <div style={headerVars}>
          <Container title={brandLabel} pagination={pagination} />
        </div>
        <div style={{ marginTop: 'auto' }}>
          <RankInfoArea rank={rank} aptaddress={aptaddress} aptname={aptname} value={value} graph={graph} description={description} tone={isLight ? 'onLight' : 'onDark'} />
        </div>
      </div>
    </div>
  )
}
