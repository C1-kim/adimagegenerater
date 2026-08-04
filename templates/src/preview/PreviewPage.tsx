import { useEffect, useMemo, useState } from 'react'
import { buildCardList } from '../cards/Carousel'
import { formats } from '../../schemas/formats'
import { parseMd, MdParseError, type ParseResult } from './parseMd'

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

// 플랫폼 출력 규격(formats SSOT). 마스터 m3는 캐러셀로 이미 보여주므로 목록에선 함께 나열만.
const FORMAT_LIST = Object.values(formats)
const FORMAT_SCALE = 0.14 // 여러 규격을 한 줄에 비교하기 위한 공통 축소율

/**
 * FormatFrame — 플랫폼 규격 1개를 정확한 w×h로 축소 렌더한 플레이스홀더.
 * 파생 템플릿(m1/m2/m4 재배치)은 마스터 확정 후 구현 예정이라 지금은 규격 프레임만 표시.
 * 색은 테마 토큰을 써서 라이트/다크 토글을 그대로 따른다.
 */
function FormatFrame({ spec }: { spec: (typeof FORMAT_LIST)[number] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
      <div style={{ width: spec.w * FORMAT_SCALE, height: spec.h * FORMAT_SCALE, overflow: 'hidden' }}>
        <div
          style={{
            width: spec.w,
            height: spec.h,
            transform: `scale(${FORMAT_SCALE})`,
            transformOrigin: 'top left',
            boxSizing: 'border-box',
            background: 'var(--color-background-surface-card)',
            color: 'var(--color-foreground-neutral-primary)',
            border: '4px solid var(--color-stroke-outline-standard)',
            borderRadius: 'var(--radius-medium)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 140,
          }}
        >
          <div style={{ fontFamily: 'var(--typo-headline-family)', fontWeight: 800, fontSize: 180, lineHeight: 1 }}>{spec.id}</div>
          <div style={{ fontFamily: 'var(--typo-label-family)', fontWeight: 700, fontSize: 120, lineHeight: 1, opacity: 0.75 }}>{spec.ratio}</div>
          <div style={{ fontFamily: 'var(--typo-label-family)', fontWeight: 600, fontSize: 90, lineHeight: 1, opacity: 0.5 }}>
            {spec.w}×{spec.h}
          </div>
        </div>
      </div>
      <div style={{ ...mono, fontSize: 12, color: MUTED, maxWidth: spec.w * FORMAT_SCALE, lineHeight: 1.4 }}>
        <b style={{ color: TEXT }}>{spec.id}</b> · {spec.ratio} · {spec.w}×{spec.h}
        {spec.master ? ' · master' : ''}
        <br />
        {spec.placements.join(', ')}
      </div>
    </div>
  )
}

export default function PreviewPage() {
  const [selected, setSelected] = useState(FILE_NAMES[0] ?? '')
  const [mode, setMode] = useState<Mode>('dark') // 다크모드 디폴트

  // 토글 → html[data-theme] 세팅. 카드의 --color-* 변수가 캐스케이드로 다크 오버라이드를 받는다.
  useEffect(() => {
    const root = document.documentElement
    if (mode === 'dark') root.dataset.theme = 'dark'
    else delete root.dataset.theme
  }, [mode])

  const parsed: { result?: ParseResult; error?: string } = useMemo(() => {
    if (!selected) return { error: '선택된 MD가 없습니다' }
    try {
      return { result: parseMd(MD_FILES[selected]) }
    } catch (e) {
      return { error: e instanceof MdParseError ? e.message : `알 수 없는 오류: ${(e as Error).message}` }
    }
  }, [selected])

  const result = parsed.result
  const cards = result ? buildCardList(result.config) : []
  const totalCards = cards.length
  const blurRows = result
    ? result.config.content.flatMap((c) => c.rows.filter((r) => r.blur).map((r) => `${c.sectionTitle} · ${r.label}`))
    : []

  return (
    <div style={{ minHeight: '100vh', background: BG, color: TEXT, padding: 24, boxSizing: 'border-box' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontSize: 24, margin: '0 0 4px' }}>MD 콘텐츠 미리보기</h1>
        <p style={{ ...mono, fontSize: 13, color: MUTED, margin: '0 0 16px' }}>
          content/의 MD → 파서 → config → 캐러셀 렌더 (텍스트 스왑 확인)
        </p>

        {/* MD 선택 */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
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
              <li>theme: <b>{result.summary.theme}</b></li>
              <li>brandLabel: <b>{result.summary.brandLabel}</b></li>
              <li>content 카드 수: <b>{result.summary.contentCount}</b> · 총 <b>{totalCards}</b>장 (pagination 1/{totalCards}…{totalCards}/{totalCards})</li>
              <li>blur 처리 행: {blurRows.length > 0 ? blurRows.join(', ') : '없음'}</li>
            </ul>
          </div>
        )}

        {/* 실제 크기 배지 */}
        {result && (
          <div style={{ ...mono, fontSize: 13, color: MUTED, marginBottom: 8 }}>
            카드 {CARD_W}×{CARD_H} · {Math.round(SCALE * 100)}% · 좌우 스크롤
          </div>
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

      {/* 플랫폼 규격: 캐러셀처럼 축소해 한 줄에 나열(좌우 스크롤).
          m1/m2/m4 파생 템플릿은 마스터 확정 후 구현 예정 → 지금은 규격 프레임만. 테마 토글 반영. */}
      <div style={{ maxWidth: 1100, margin: '24px auto 8px' }}>
        <h2 style={{ fontSize: 18, margin: '0 0 4px' }}>플랫폼 규격</h2>
        <p style={{ ...mono, fontSize: 12, color: MUTED, margin: 0 }}>
          formats(SSOT) 전 규격 · {Math.round(FORMAT_SCALE * 100)}% 축소 · 파생 템플릿 미구현(플레이스홀더)
        </p>
      </div>
      <div style={{ overflowX: 'auto', paddingBottom: 24 }}>
        <div style={{ display: 'flex', gap: CARD_GAP, alignItems: 'flex-start', width: 'max-content', padding: '0 24px' }}>
          {FORMAT_LIST.map((spec) => (
            <FormatFrame key={spec.id} spec={spec} />
          ))}
        </div>
      </div>
    </div>
  )
}
