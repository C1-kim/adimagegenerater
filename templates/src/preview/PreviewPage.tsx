import type { ComponentType } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { buildCardList } from '../cards/Carousel'
import { buildRankingCardList } from '../cards/RankingCarousel'
import CalendarPost from '../cards/CalendarPost'
import { formats } from '../../schemas/formats'
import { FormatM1, FormatM2, FormatM4, deriveHero, type HeroData } from '../formats'
import { parseMd, MdParseError, type ParseResult } from './parseMd'

/** 단일 이미지 포맷(m1/m2/m4) 컴포넌트 매핑. m3는 마스터(캐러셀), logo는 미구현. */
const HERO_FORMATS: Record<string, ComponentType<{ hero: HeroData }>> = {
  m1: FormatM1,
  m2: FormatM2,
  m4: FormatM4,
}

/** 카드 렌더 테마(라이트/다크). html[data-theme]로 CSS 변수를 전환한다. */
type Mode = 'light' | 'dark'

// content/ 의 모든 md 파일을 raw 문자열로 로드(빌드 시 glob).
const MD_FILES = import.meta.glob('/content/*.md', { query: '?raw', eager: true, import: 'default' }) as Record<
  string,
  string
>
const FILE_NAMES = Object.keys(MD_FILES).sort()
const baseName = (path: string) => path.split('/').pop() ?? path

const CARD_W = 2160
const CARD_H = 2700
const SCALE = 0.16
const CARD_GAP = 32 // 카드 사이 간격(px)

const mono: React.CSSProperties = { fontFamily: 'ui-monospace, Consolas, monospace' }
const BG = '#1e1e1e'
const PANEL = '#2a2a2a'
const BORDER = '#444'
const TEXT = '#e8e8e8'
const MUTED = '#9a9a9a'

// 플랫폼 소재로 만드는 규격만(m1/m2/m4). m3(마스터=캐러셀)·logo는 히든.
const HERO_SPECS = Object.values(formats).filter((s) => HERO_FORMATS[s.id] != null)
const FORMAT_SCALE = 0.14 // 한 줄에 비교하기 위한 공통 축소율

/** 규격 1개를 실제 히어로 소재로 축소 렌더 + 규격 라벨. */
function FormatFrame({ spec, hero }: { spec: (typeof HERO_SPECS)[number]; hero: HeroData }) {
  const Hero = HERO_FORMATS[spec.id]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
      <div style={{ width: spec.w * FORMAT_SCALE, height: spec.h * FORMAT_SCALE, overflow: 'hidden' }}>
        <div style={{ width: spec.w, height: spec.h, transform: `scale(${FORMAT_SCALE})`, transformOrigin: 'top left' }}>
          <Hero hero={hero} />
        </div>
      </div>
      <div style={{ ...mono, fontSize: 12, color: MUTED, maxWidth: spec.w * FORMAT_SCALE, lineHeight: 1.4 }}>
        <b style={{ color: TEXT }}>{spec.id}</b> · {spec.ratio} · {spec.w}×{spec.h}
        <br />
        {spec.placements.join(', ')}
      </div>
    </div>
  )
}

/** 소재 그룹(단지/경매): 라벨 + m1/m2/m4 한 줄. */
function PlatformGroup({ label, hero }: { label: string; hero: HeroData }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto 8px' }}>
        <h3 style={{ fontSize: 15, margin: 0, color: '#fff' }}>{label}</h3>
      </div>
      <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
        <div style={{ display: 'flex', gap: CARD_GAP, alignItems: 'flex-start', width: 'max-content', padding: '0 24px' }}>
          {HERO_SPECS.map((spec) => (
            <FormatFrame key={spec.id} spec={spec} hero={hero} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function PreviewPage() {
  const [selected, setSelected] = useState(FILE_NAMES[0] ?? '')
  const [mode, setMode] = useState<Mode>('dark') // 다크모드 디폴트

  const parsed: { result?: ParseResult; error?: string } = useMemo(() => {
    if (!selected) return { error: '선택된 MD가 없습니다' }
    try {
      return { result: parseMd(MD_FILES[selected]) }
    } catch (e) {
      return { error: e instanceof MdParseError ? e.message : `알 수 없는 오류: ${(e as Error).message}` }
    }
  }, [selected])

  // 토글 → html[data-theme] 세팅. 카드의 --color-* 변수가 캐스케이드로 다크 오버라이드를 받는다.
  // 달력 포스트는 흰 배경(워터마크) 라이트 전용 — 다크 토글과 무관하게 항상 라이트로 렌더.
  useEffect(() => {
    const root = document.documentElement
    const forceLight = parsed.result?.kind === 'calendar'
    if (mode === 'dark' && !forceLight) root.dataset.theme = 'dark'
    else delete root.dataset.theme
  }, [mode, parsed])

  const result = parsed.result
  // 랭킹은 별도 빌더, 달력은 단일 포스트 1장. auction·aptarea는 기존 캐러셀.
  const cards = !result
    ? []
    : result.kind === 'ranking'
      ? buildRankingCardList(result.config, mode)
      : result.kind === 'calendar'
        ? [
            {
              key: 'calendar',
              node: (
                <CalendarPost
                  brandLabel={result.config.brandLabel}
                  year={result.config.calendar.year}
                  month={result.config.calendar.month}
                  events={result.config.calendar.events}
                  holidays={result.config.calendar.holidays}
                  highlights={result.config.calendar.highlights}
                  title={result.config.textcontainer.title}
                  badges={result.config.textcontainer.badges}
                />
              ),
            },
          ]
        : buildCardList(result.config)
  const totalCards = cards.length
  const blurRows =
    result && result.kind === 'carousel'
      ? result.config.content.flatMap((c) => c.rows.filter((r) => r.blur).map((r) => `${c.sectionTitle} · ${r.label}`))
      : []

  // 플랫폼 소재 그룹: 콘텐츠 MD별로 파싱 → 캐러셀과 동일한 config(썸네일 일러스트 포함)로 히어로.
  // 그룹 라벨 = 브랜드(리치고 단지/경매 브리핑).
  const platformGroups = useMemo(
    () =>
      FILE_NAMES.map((f) => {
        try {
          const r = parseMd(MD_FILES[f])
          // 랭킹은 플랫폼 소재(m1/m2/m4)를 만들지 않는다 — 인스타 4:5 캐러셀 단독.
          if (r.kind !== 'carousel') return null
          return { label: r.config.brandLabel, hero: deriveHero(r.config) }
        } catch {
          return null
        }
      }).filter((g): g is { label: string; hero: HeroData } => g != null),
    [],
  )

  return (
    <div style={{ minHeight: '100vh', background: BG, color: TEXT, padding: 24, boxSizing: 'border-box' }}>
      {/* 스티키 상단 바 (전체폭): 제목 + 부제 + MD 선택 + 테마 토글 */}
      <div style={{ position: 'sticky', top: 0, zIndex: 20, margin: '-24px -24px 16px', padding: '24px 24px 16px', background: BG, borderBottom: `1px solid ${BORDER}`, boxSizing: 'border-box' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h1 style={{ fontSize: 24, margin: '0 0 4px', color: 'rgba(255, 255, 255, 1)' }}>MD 콘텐츠 미리보기</h1>
          <p style={{ ...mono, fontSize: 13, color: MUTED, margin: '0 0 16px' }}>
            content/의 MD → 파서 → config → 캐러셀 렌더 (텍스트 스왑 확인)
          </p>

          {/* MD 선택 */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <label htmlFor="md-select" style={{ fontWeight: 700 }}>
            MD 파일
          </label>
          <select
            id="md-select"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            style={{ ...mono, fontSize: 14, padding: '6px 10px', background: PANEL, color: TEXT, border: `1px solid ${BORDER}`, borderRadius: 6 }}
          >
            {FILE_NAMES.map((f) => (
              <option key={f} value={f}>
                {baseName(f)}
              </option>
            ))}
          </select>
          <span style={{ ...mono, fontSize: 13, color: MUTED }}>선택: {baseName(selected)}</span>

          {/* 라이트/다크 토글 */}
          <div role="group" aria-label="테마" style={{ marginLeft: 'auto', display: 'inline-flex', border: `1px solid ${BORDER}`, borderRadius: 6, overflow: 'hidden' }}>
            {(['light', 'dark'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                style={{
                  ...mono,
                  fontSize: 13,
                  padding: '6px 14px',
                  border: 'none',
                  cursor: 'pointer',
                  background: mode === m ? '#3182f6' : PANEL,
                  color: mode === m ? '#fff' : MUTED,
                  fontWeight: mode === m ? 700 : 400,
                }}
              >
                {m === 'light' ? '라이트' : '다크'}
              </button>
            ))}
          </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* 파싱 에러 */}
        {parsed.error && (
          <div style={{ padding: 16, border: '1px solid #e11', borderRadius: 8, background: '#3a1414', color: '#ff9a9a', marginBottom: 16 }}>
            <strong>파싱 실패:</strong> {parsed.error}
          </div>
        )}

        {/* 스왑 검증 요약 */}
        {result && (
          <div style={{ padding: 16, border: `1px solid ${BORDER}`, borderRadius: 8, marginBottom: 20, background: PANEL }}>
            <strong>파싱 요약</strong>
            <ul style={{ ...mono, fontSize: 13, margin: '8px 0 0', paddingLeft: 20, lineHeight: 1.8 }}>
              <li>template: <b>{result.summary.template}</b></li>
              {result.kind === 'carousel' && <li>theme: <b>{result.summary.theme}</b></li>}
              {result.kind === 'ranking' && (
                <>
                  <li>channel: <b>{result.summary.channel}</b></li>
                  <li>format: <b>{result.summary.format}</b> (인스타 4:5 단독 · 구글 소재 없음)</li>
                </>
              )}
              {result.kind === 'calendar' && (
                <>
                  <li>channel: <b>{result.summary.channel}</b></li>
                  <li>format: <b>{result.summary.format}</b> (인스타 4:5 단일 포스트 · 구글 소재 없음)</li>
                </>
              )}
              <li>brandLabel: <b>{result.summary.brandLabel}</b></li>
              {result.kind === 'calendar' ? (
                <li>일정: <b>{result.summary.eventCount}</b>개 · 단일 포스트 <b>1</b>장</li>
              ) : (
                <li>content 카드 수: <b>{result.summary.contentCount}</b> · 총 <b>{totalCards}</b>장 (pagination 1/{totalCards}…{totalCards}/{totalCards})</li>
              )}
              {result.kind === 'carousel' && <li>blur 처리 행: {blurRows.length > 0 ? blurRows.join(', ') : '없음'}</li>}
            </ul>
          </div>
        )}

        {/* 캐러셀 라벨 + 실제 크기 배지 */}
        {result && (
          <>
            <h2 style={{ fontSize: 18, margin: '4px 0 4px', color: '#fff' }}>
              {result.kind === 'ranking' ? '랭킹 캐러셀 (인스타 4:5)' : result.kind === 'calendar' ? '달력 포스트 (인스타 4:5)' : '마스터 캐러셀 (M3)'}
            </h2>
            <div style={{ ...mono, fontSize: 13, color: MUTED, marginBottom: 8 }}>
              카드 {CARD_W}×{CARD_H} · {Math.round(SCALE * 100)}% · 좌우 스크롤
            </div>
          </>
        )}
      </div>

      {/* 캐러셀: 좌우 스크롤 (카드 개별 축소, 간격 32px) */}
      {result && (
        <div style={{ overflowX: 'auto', paddingBottom: 16 }}>
          <div style={{ display: 'flex', gap: CARD_GAP, alignItems: 'flex-start', width: 'max-content', padding: '0 4px' }}>
            {cards.map((c) => (
              <div key={c.key} style={{ width: CARD_W * SCALE, height: CARD_H * SCALE, overflow: 'hidden', flexShrink: 0 }}>
                <div style={{ width: CARD_W, height: CARD_H, transform: `scale(${SCALE})`, transformOrigin: 'top left' }}>
                  {c.node}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 플랫폼 소재: 단지·경매 두 그룹, 각 m1/m2/m4(좌우 스크롤). m3·logo 히든. 테마 토글 반영.
          일러스트는 캐러셀 썸네일과 매칭.
          랭킹·달력 MD 선택 시에는 숨긴다 — 인스타 4:5 단독(플랫폼 소재 없음). */}
      {result?.kind === 'carousel' && (
        <>
          <div style={{ maxWidth: 1100, margin: '24px auto 12px' }}>
            <h2 style={{ fontSize: 18, margin: '0 0 4px', color: '#fff' }}>플랫폼 소재 (M1·M2·M4)</h2>
            <p style={{ ...mono, fontSize: 12, color: MUTED, margin: 0 }}>
              서브·훅·설명 + 썸네일 일러스트 · {Math.round(FORMAT_SCALE * 100)}% 축소 · m3(마스터=캐러셀)·logo 히든
            </p>
          </div>
          {platformGroups.map((g) => (
            <PlatformGroup key={g.label} label={g.label} hero={g.hero} />
          ))}
        </>
      )}
    </div>
  )
}
