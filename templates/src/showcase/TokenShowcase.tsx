import { useEffect, useState } from 'react'
// SSOT: 값은 하드코딩하지 않고 tokens.json 을 그대로 읽어 map으로 렌더한다.
import tokensJson from '../../../tokens/tokens.json'

type NumMap = Record<string, number>
const tokens = tokensJson as unknown as {
  $meta: Record<string, string>
  color: Record<string, Record<string, string>>
  space: NumMap
  'padding-h': NumMap
  'padding-v': NumMap
  radius: NumMap
  blur: NumMap
  typography: Record<
    string,
    { family: string; weight: number; size: number; lineHeight: number | string; letterSpacing: number }
  >
}

/** 알파 포함 hex 여부(#rrggbbaa = 9자). */
function hasAlpha(hex: string): boolean {
  return hex.length === 9
}

/** 체커보드(투명도 확인용) 배경. */
const CHECKER: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0',
}

const box: React.CSSProperties = { border: '1px solid #e5e4e7', borderRadius: 8, padding: 16 }
const mono: React.CSSProperties = { fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 13 }

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 48 }}>
      <h2 style={{ fontSize: 20, margin: '0 0 16px', borderBottom: '2px solid #08060d', paddingBottom: 6 }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

/** 상단 검수 메모: SUIT 폰트 로드 상태 + 스케일 안내. */
function ReviewNote() {
  const [fontState, setFontState] = useState('확인 중…')
  useEffect(() => {
    let alive = true
    const check = async () => {
      try {
        await document.fonts.load('800 140px "SUIT Variable"')
        await document.fonts.ready
        if (alive) setFontState(document.fonts.check('800 140px "SUIT Variable"') ? '로드됨 ✅' : '미로드(대체 폰트) ⚠️')
      } catch {
        if (alive) setFontState('확인 실패 ⚠️')
      }
    }
    void check()
    return () => {
      alive = false
    }
  }, [])

  return (
    <div style={{ ...box, background: '#fffbe6', borderColor: '#f0d000', marginBottom: 32 }}>
      <strong>검수 포인트</strong>
      <ul style={{ margin: '8px 0 0', paddingLeft: 20, lineHeight: 1.7 }}>
        <li>
          SUIT Variable 웹폰트 상태: <b>{fontState}</b> — 아래 타이포 표본이 SUIT로 보이는지 육안 확인.
        </li>
        <li>
          값은 제작 해상도(2160 마스터) 기준 px 스케일이라 <b>실물이 큼</b>. 카드 미리보기는 축소로 볼 예정.
        </li>
      </ul>
      <div style={{ ...mono, marginTop: 8, color: '#6b6375' }}>source: {tokens.$meta.source}</div>
    </div>
  )
}

export default function TokenShowcase() {
  const colorGroups = Object.entries(tokens.color)
  const typoEntries = Object.entries(tokens.typography)
  const colorCount = colorGroups.reduce((n, [, g]) => n + Object.keys(g).length, 0)
  const spacingGroups: Array<[string, NumMap]> = [
    ['space', tokens.space],
    ['padding-h', tokens['padding-h']],
    ['padding-v', tokens['padding-v']],
    ['radius', tokens.radius],
    ['blur', tokens.blur],
  ]
  const spacingCount = spacingGroups.reduce((n, [, g]) => n + Object.keys(g).length, 0)

  const sampleKo = '리치고 경매 브리핑 2025타경9827'
  const sampleNum = '15억 8,000만원'

  return (
    <div style={{ padding: 32, maxWidth: 1200, margin: '0 auto', color: 'var(--color-foreground-neutral-primary)' }}>
      <h1 style={{ fontSize: 28, margin: '0 0 8px' }}>디자인 토큰 쇼케이스</h1>
      <p style={{ ...mono, color: '#6b6375', margin: '0 0 24px' }}>
        color {colorCount} · typography {typoEntries.length} · spacing류 {spacingCount} (tokens.json 자동 반영)
      </p>

      <ReviewNote />

      {/* ── Color ── */}
      <Section title={`Color (${colorCount})`}>
        {colorGroups.map(([group, colors]) => (
          <div key={group} style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, margin: '0 0 10px', color: '#6b6375' }}>{group}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
              {Object.entries(colors).map(([name, hex]) => (
                <div key={name} style={{ ...box, display: 'flex', gap: 12, alignItems: 'center', padding: 12 }}>
                  <div style={{ ...(hasAlpha(hex) ? CHECKER : {}), borderRadius: 6, flexShrink: 0 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 6, background: hex, border: '1px solid #0002' }} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ ...mono, fontSize: 12 }}>--color-{group}-{name}</div>
                    <div style={{ ...mono, fontSize: 12, color: '#6b6375' }}>
                      {hex}
                      {hasAlpha(hex) ? ' (alpha)' : ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>

      {/* ── Typography ── */}
      <Section title={`Typography (${typoEntries.length})`}>
        {typoEntries.map(([name, t]) => (
          <div key={name} style={{ ...box, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              <span style={{ ...mono, fontWeight: 700 }}>.typo-{name}</span>
              <span style={{ ...mono, fontSize: 12, color: '#6b6375' }}>
                {t.size}px · w{t.weight} · lh {String(t.lineHeight)} · ls {t.letterSpacing}px
              </span>
            </div>
            {/* 대형 폰트가 잘리지 않도록 컨테이너에서 가로/세로 스크롤 허용 */}
            <div style={{ overflow: 'auto', maxHeight: 260, background: '#fafafa', borderRadius: 6, padding: 12 }}>
              <div className={`typo-${name}`} style={{ whiteSpace: 'nowrap' }}>
                {sampleKo} {sampleNum}
              </div>
            </div>
          </div>
        ))}
      </Section>

      {/* ── Spacing / Padding / Radius ── */}
      <Section title={`Spacing · Padding · Radius (${spacingCount})`}>
        {(['space', 'padding-h', 'padding-v'] as const).map((group) => (
          <div key={group} style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, margin: '0 0 10px', color: '#6b6375' }}>{group}</h3>
            {Object.entries(tokens[group]).map(([name, val]) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ ...mono, width: 220, fontSize: 12 }}>
                  --{group}-{name}: {val}px
                </div>
                <div
                  style={{
                    background: 'var(--color-foreground-semantic-core)',
                    height: group === 'padding-v' ? val : 16,
                    width: group === 'padding-v' ? 16 : val,
                    borderRadius: 3,
                  }}
                />
              </div>
            ))}
          </div>
        ))}
        <div>
          <h3 style={{ fontSize: 15, margin: '0 0 10px', color: '#6b6375' }}>radius</h3>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {Object.entries(tokens.radius).map(([name, val]) => (
              <div key={name} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: val,
                    background: 'var(--color-brand-logo-secondary)',
                    marginBottom: 6,
                  }}
                />
                <div style={{ ...mono, fontSize: 12 }}>
                  --radius-{name}
                  <br />
                  {val}px
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Blur ── */}
      <Section title={`Blur (${Object.keys(tokens.blur).length})`}>
        {Object.entries(tokens.blur).map(([name, val]) => (
          <div key={name}>
            <div style={{ ...mono, fontSize: 12, marginBottom: 8 }}>
              --blur-{name}: {val}px
            </div>
            <div style={{ position: 'relative', width: 360, height: 160, borderRadius: 8, overflow: 'hidden' }}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(135deg, #3b82f6, #98dcff 40%, #91a7f4 70%, #18253d)',
                  fontSize: 40,
                  fontWeight: 800,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                리치고 15억
              </div>
              {/* 오른쪽 절반에 blur backdrop 적용 */}
              <div
                style={{
                  position: 'absolute',
                  inset: '0 0 0 50%',
                  backdropFilter: `blur(${val}px)`,
                  WebkitBackdropFilter: `blur(${val}px)`,
                  borderLeft: '2px solid #fff8',
                }}
              />
            </div>
          </div>
        ))}
      </Section>
    </div>
  )
}
