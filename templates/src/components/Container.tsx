import Header from './Header'

/**
 * Container — Figma node 7:54
 *
 * 카드 상단바: 왼쪽 Header(로고+타이틀, Header 컴포넌트 재사용) + 오른쪽 pagination.
 * padding/색/타이포는 tokens.css 변수. width 2160(raw 마스터 폭).
 */
export interface ContainerProps {
  title: string
  /** 페이지 표기(예: "1/5"). */
  pagination: string
}

export default function Container({ title, pagination }: ContainerProps) {
  return (
    <div
      data-node-id="7:54"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 2160,
        paddingLeft: 'var(--padding-h-extra-wide)',
        paddingRight: 'var(--padding-h-extra-wide)',
        paddingTop: 'var(--padding-v-standard)',
        paddingBottom: 'var(--padding-v-standard)',
        boxSizing: 'border-box',
      }}
    >
      <Header title={title} />
      <span
        className="typo-pagination"
        style={{ color: 'var(--color-foreground-neutral-secondary)', wordBreak: 'keep-all', whiteSpace: 'nowrap' }}
      >
        {pagination}
      </span>
    </div>
  )
}
