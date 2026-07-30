import type { ComponentType } from 'react'
import type { TemplateDef } from '../../schemas/slot'
import { carouselCaseA } from '../../schemas/examples/carousel-case-a'
import { metaCaseA } from '../../schemas/examples/meta-case-a'
import { googleVerticalA } from '../../schemas/examples/google-vertical-a'
import TestTemplate from './TestTemplate'

/**
 * 템플릿 케이스 레지스트리.
 *
 * 템플릿 id → { 정의(def), 컴포넌트 } 매핑의 단일 진입점.
 * def는 templates/schemas/examples/ 를 그대로 참조한다(스키마가 단일 진실 원천).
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
 * id → 항목 매핑.
 * 현재 컴포넌트는 모두 스모크 테스트용 임시 TestTemplate. 실제 템플릿 이식 시 교체한다.
 */
export const registry: Record<string, TemplateEntry> = {
  carousel_case_a: { def: carouselCaseA, component: TestTemplate },
  meta_case_a: { def: metaCaseA, component: TestTemplate },
  google_vertical_a: { def: googleVerticalA, component: TestTemplate },
}

/** id로 항목을 찾는다. 없으면 undefined. */
export function getTemplate(id: string): TemplateEntry | undefined {
  return registry[id]
}
