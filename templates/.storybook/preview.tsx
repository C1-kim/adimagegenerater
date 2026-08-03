import type { Preview } from '@storybook/react-vite'

// 토큰 CSS 변수/유틸 클래스와 SUIT 웹폰트(index.css의 @import)를 모든 스토리에 전역 적용.
import '../src/index.css'
import '../src/tokens.css'

const preview: Preview = {
  parameters: {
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