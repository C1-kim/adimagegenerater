import type { ComponentType } from 'react'
import type { TemplateDef } from '../../schemas/slot'

/**
 * 템플릿 케이스 레지스트리.
 *
 * 템플릿 id → { 정의(def), 컴포넌트 } 매핑의 단일 진입점.
 * 케이스를 추가할 때는 registry / schema / catalog 세 곳을 함께 갱신한다. (CLAUDE.md 규칙 7)
 *
 * 아직 실제 템플릿 컴포넌트는 구현하지 않으므로 빈 상태로 구조만 둔다.
 */

/** 템플릿 컴포넌트가 받는 props. 슬롯 값만 받는다(레이아웃 변경 금지). */
export interface TemplateProps {
  /** 슬롯 이름 → 값. RenderRoute가 검증 후 넘긴다. */
  data: Record<string, unknown>
}

/** 레지스트리 항목: 스키마 정의 + 렌더 컴포넌트. */
export interface TemplateEntry {
  def: TemplateDef
  component: ComponentType<TemplateProps>
}

/**
 * id → 항목 매핑.
 * TODO: 실제 케이스 추가 시 여기에 등록. (예: 'carousel-case-a')
 */
export const registry: Record<string, TemplateEntry> = {}

/** id로 항목을 찾는다. 없으면 undefined. */
export function getTemplate(id: string): TemplateEntry | undefined {
  return registry[id]
}
