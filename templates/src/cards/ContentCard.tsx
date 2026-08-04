import Container from '../components/Container'
import InfoArea from '../components/InfoArea'
import Row from '../components/Row'
import TextContainer from '../components/TextContainer'
import type { CardCommon, ContentData } from './types'

/**
 * ContentCard — auctioncarousel/case-a/content1 (28:1797)
 *
 * 흰 배경 위에 Container(Header+pagination) + InfoArea(섹션제목+헤드라인) +
 * Row 리스트(가변) + 선택적 요약 박스(TextContainer). 아톰 재사용.
 */
export interface ContentCardProps extends CardCommon, ContentData {}

export default function ContentCard({
  theme: _theme,
  brandLabel,
  pagination,
  infoType,
  sectionTitle,
  headline,
  rows,
  summary,
}: ContentCardProps) {
  return (
    <div style={{ position: 'relative', width: 2160, height: 2700, background: 'var(--color-background-surface-card)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 2160, height: 2700, paddingTop: 120, boxSizing: 'border-box' }}>
        <Container title={brandLabel} pagination={pagination} />

        <div style={{ flex: '1 0 0', minHeight: 0, display: 'flex', flexDirection: 'column', gap: 40, paddingBottom: 120 }}>
          <InfoArea type={infoType} subheadline={sectionTitle} headline={headline} />

          {/* Main frame */}
          <div style={{ flex: '1 0 0', minHeight: 0, display: 'flex', flexDirection: 'column', gap: 80, paddingLeft: 40, paddingRight: 40 }}>
            {/* Content container: Row 리스트 */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {rows.map((r, i) => (
                <Row
                  key={`${r.label}-${i}`}
                  label={r.label}
                  value={r.value}
                  variant={r.blur ? 'blur' : 'default'}
                  badgeText={r.badge}
                  showBadge={r.badge != null}
                  showDivider={i < rows.length - 1}
                />
              ))}
            </div>

            {summary != null && (
              // marginTop auto로 하단 고정. 내용 크기 유지(과도하게 늘어나지 않음).
              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', paddingLeft: 80, paddingRight: 80 }}>
                <TextContainer text={summary} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
