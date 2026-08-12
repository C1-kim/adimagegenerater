/**
 * CalendarContent — Figma 세트 241:3678 (text 241:3677 / addimage 241:3676)
 *
 * 날짜 셀(CalendarDay) 하단에 얹는 일정 표시. 셀 안 absolute bottom 영역(h230)에 놓인다.
 *  - text: 일정 텍스트(\n 줄바꿈), SUIT Bold 52, navy, 중앙.
 *  - image: 이미지 일정(썸네일).
 */
export interface CalendarContentProps {
  type?: 'text' | 'image'
  /** type=text 일정 문구(\n 줄바꿈). */
  text?: string
  /** type=image 이미지 src. */
  image?: string
}

export default function CalendarContent({ type = 'text', text, image }: CalendarContentProps) {
  return (
    <div
      data-node-id="241:3678"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 230,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingLeft: 32,
        paddingRight: 32,
        paddingTop: 48,
        paddingBottom: 48,
        boxSizing: 'border-box',
      }}
    >
      {type === 'image' && image ? (
        <img src={image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }} />
      ) : text ? (
        <div style={{ flex: '1 0 0', minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%' }}>
          {/* SUIT Bold 52, navy, 중앙, \n 줄바꿈 */}
          <p style={{ margin: 0, fontFamily: 'var(--typo-value-family)', fontWeight: 700, fontSize: 52, lineHeight: 1.2, letterSpacing: '-1.56px', color: 'var(--color-foreground-neutral-primary)', textAlign: 'center', whiteSpace: 'pre-line', wordBreak: 'keep-all', width: '100%' }}>
            {text}
          </p>
        </div>
      ) : null}
    </div>
  )
}
