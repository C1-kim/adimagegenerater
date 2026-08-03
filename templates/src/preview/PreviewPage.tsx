import { useMemo, useState } from 'react'
import Carousel from '../cards/Carousel'
import { Scaled } from '../components/_story-utils'
import { parseMd, MdParseError, type ParseResult } from './parseMd'

// content/ 의 모든 md 파일을 raw 문자열로 로드(빌드 시 glob).
const MD_FILES = import.meta.glob('/content/*.md', { query: '?raw', eager: true, import: 'default' }) as Record<
  string,
  string
>

const FILE_NAMES = Object.keys(MD_FILES).sort()
const baseName = (path: string) => path.split('/').pop() ?? path

const GAP = 120
const CARD_H = 2700
const PREVIEW_SCALE = 0.14

const mono: React.CSSProperties = { fontFamily: 'ui-monospace, Consolas, monospace' }

export default function PreviewPage() {
  const [selected, setSelected] = useState(FILE_NAMES[0] ?? '')

  const parsed: { result?: ParseResult; error?: string } = useMemo(() => {
    if (!selected) return { error: '선택된 MD가 없습니다' }
    try {
      return { result: parseMd(MD_FILES[selected]) }
    } catch (e) {
      return { error: e instanceof MdParseError ? e.message : `알 수 없는 오류: ${(e as Error).message}` }
    }
  }, [selected])

  const result = parsed.result
  const totalCards = result ? 1 + result.summary.contentCount + 1 : 0
  const totalHeight = totalCards * CARD_H + (totalCards - 1) * GAP
  const blurRows = result
    ? result.config.content.flatMap((c) => c.rows.filter((r) => r.blur).map((r) => `${c.sectionTitle} · ${r.label}`))
    : []

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto', color: 'var(--color-foreground-neutral-primary)' }}>
      <h1 style={{ fontSize: 24, margin: '0 0 4px' }}>MD 콘텐츠 미리보기</h1>
      <p style={{ ...mono, fontSize: 13, color: '#6b6375', margin: '0 0 16px' }}>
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
          style={{ ...mono, fontSize: 14, padding: '6px 10px' }}
        >
          {FILE_NAMES.map((f) => (
            <option key={f} value={f}>
              {baseName(f)}
            </option>
          ))}
        </select>
        <span style={{ ...mono, fontSize: 13, color: '#6b6375' }}>선택: {baseName(selected)}</span>
      </div>

      {/* 파싱 에러 */}
      {parsed.error && (
        <div style={{ padding: 16, border: '1px solid #e11', borderRadius: 8, background: '#fee', color: '#900', marginBottom: 16 }}>
          <strong>파싱 실패:</strong> {parsed.error}
        </div>
      )}

      {/* 스왑 검증 요약 */}
      {result && (
        <div style={{ padding: 16, border: '1px solid #e5e4e7', borderRadius: 8, marginBottom: 24, background: '#fafafa' }}>
          <strong>파싱 요약</strong>
          <ul style={{ ...mono, fontSize: 13, margin: '8px 0 0', paddingLeft: 20, lineHeight: 1.8 }}>
            <li>template: <b>{result.summary.template}</b></li>
            <li>theme: <b>{result.summary.theme}</b></li>
            <li>brandLabel: <b>{result.summary.brandLabel}</b></li>
            <li>content 카드 수: <b>{result.summary.contentCount}</b> → 총 <b>{totalCards}</b>장 (pagination 1/{totalCards}…{totalCards}/{totalCards})</li>
            <li>blur 처리 행: {blurRows.length > 0 ? blurRows.join(', ') : '없음'}</li>
          </ul>
        </div>
      )}

      {/* 캐러셀 렌더 (축소) */}
      {result && (
        <Scaled width={2160} height={totalHeight} scale={PREVIEW_SCALE}>
          <Carousel config={result.config} gap={GAP} />
        </Scaled>
      )}
    </div>
  )
}
