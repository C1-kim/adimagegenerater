import type { ComponentType } from 'react'
import { templateDef, type TemplateDef } from '../../schemas/slot'
import TestTemplate from './TestTemplate'

/**
 * 템플릿 케이스 레지스트리.
 *
 * 템플릿 id → { 정의(def), 컴포넌트 } 매핑의 단일 진입점.
 * 케이스를 추가할 때는 registry / schema / catalog 세 곳을 함께 갱신한다. (CLAUDE.md 규칙 7)
 */

/** 템플릿 컴포넌트가 받는 props. 슬롯 값과 렌더 사이즈만 받는다(레이아웃 변경 금지). */
export interface TemplateProps {
  /** 슬롯 이름 → 값. RenderRoute가 검증 후 넘긴다. */
  data: Record<string, unknown>
  /** 스키마 size 그대로. 컴포넌트가 capture-root 크기로 사용. */
  size: { w: number; h: number }
}

/** 레지스트리 항목: 스키마 정의 + 렌더 컴포넌트. */
export interface TemplateEntry {
  def: TemplateDef
  component: ComponentType<TemplateProps>
}

/**
 * 스모크 테스트용 임시 케이스 정의.
 * 실제 피그마 디자인 전이므로 값은 플레이스홀더. (id는 URL과 맞춰 carousel_case_a)
 */
const carouselCaseADef: TemplateDef = templateDef.parse({
  id: 'carousel_case_a',
  channel: 'carousel',
  size: { w: 1080, h: 1080 },
  useWhen: '(스모크 테스트) 슬롯 값을 텍스트로 렌더해 관통 캡처 확인',
  slots: {
    headline: { kind: 'text', max: 24, lines: 2 },
    price: { kind: 'text', max: 16, lines: 1 },
    cta: { kind: 'enum', options: ['지금 구매', '더 알아보기'] },
  },
})

/**
 * id → 항목 매핑.
 * 현재는 스모크 테스트용 임시 컴포넌트 1개만 등록. (실제 케이스는 이후 추가)
 */
export const registry: Record<string, TemplateEntry> = {
  carousel_case_a: { def: carouselCaseADef, component: TestTemplate },
}

/** id로 항목을 찾는다. 없으면 undefined. */
export function getTemplate(id: string): TemplateEntry | undefined {
  return registry[id]
}
