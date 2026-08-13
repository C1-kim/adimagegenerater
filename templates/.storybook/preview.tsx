import type { Preview } from '@storybook/react-vite'

// 토큰 CSS 변수/유틸 클래스와 SUIT 웹폰트(index.css의 @import)를 모든 스토리에 전역 적용.
import '../src/index.css'
import '../src/tokens.css'

const preview: Preview = {
  parameters: {
    options: {
      /**
       * 사이드바 정렬 규칙: 작은 단위 → 큰 단위.
       * 같은 단위 스케일 안에서는 알파벳 순(대소문자 무시, 숫자 자연순).
       *
       *  Atoms      단일 시각 요소(자식 컴포넌트 없음)
       *  Molecules  atom·텍스트 몇 개를 묶은 작은 조합
       *  Organisms  카드 폭(2160)급 블록
       *  Carousels  완성 소재 카드 묶음
       *  Design Tokens / Internal  참고·파이프라인용(항상 맨 아래)
       *
       * 목록에 없는 그룹은 Carousels 뒤에 알파벳 순으로 붙는다(새 그룹이 맨 위로 튀지 않게).
       *
       * 제약(둘 다 어기면 빌드가 깨진다):
       *  1. 인라인 함수여야 한다 — Storybook이 정적 분석으로 이 노드를 찾는다.
       *  2. 함수 본문만 떼어내 격리 실행되므로 바깥 변수/헬퍼를 참조할 수 없다.
       *     그래서 GROUP_ORDER 도 본문 안에 둔다. TS 타입 주석도 금지(파서가 JS만 읽음).
       */
      storySort: (a, b) => {
        const GROUP_ORDER = [
          'Atoms',
          'Molecules',
          'Organisms',
          'Carousels',
          // ↑ 여기까지 단위 스케일 순 / ↓ 아래는 항상 맨 끝
          'Design Tokens',
          'Internal',
        ]
        const UNLISTED = GROUP_ORDER.indexOf('Carousels') + 0.5 // 미등록 그룹 자리
        const rank = (title) => {
          const i = GROUP_ORDER.indexOf(title.split('/')[0])
          return i === -1 ? UNLISTED : i
        }

        const diff = rank(a.title) - rank(b.title)
        if (diff !== 0) return diff
        // 같은 스케일 → 제목 알파벳 순 (BG/BgImage 같은 대소문자 차이는 무시)
        return a.title.localeCompare(b.title, 'en', { sensitivity: 'base', numeric: true })
      },
    },

    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;
