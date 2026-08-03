import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(HERE, '../..') // 프로젝트 루트 (tokens/tokens.json 접근용)

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-mcp',
  ],
  framework: '@storybook/react-vite',
  // tokens/tokens.json 은 Vite root(templates/) 밖이므로 fs 접근을 명시 허용한다.
  viteFinal: async (viteConfig) => {
    viteConfig.server ??= {}
    viteConfig.server.fs ??= {}
    viteConfig.server.fs.allow = [...(viteConfig.server.fs.allow ?? []), REPO_ROOT]
    return viteConfig
  },
}
export default config
