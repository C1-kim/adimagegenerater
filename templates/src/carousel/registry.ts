import type { ComponentType } from 'react'
import type { TemplateDef } from '../../schemas/slot'

/**
 * 템플릿(캐러셀 카드) 레지스트리.
 *
 * 템플릿 id → { 정의(def), 컴포넌트 } 매핑의 단일 진입점.
 * 캐러셀 카드 컴포넌트/스키마는 피그마 마스터 확정 후 구현한다(현재 비어 있음).
 * 참고: 캐러셀 구조 명세는 docs/carousel-structure.md.
 * 케이스 추가 시 registry / schema / catalog 세 곳을 함께 갱신한다. (CLAUDE.md 규칙 7)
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
 * 현재 등록된 템플릿 없음 (피그마 마스터 대기).
 */
export const registry: Record<string, TemplateEntry> = {}

/** id로 항목을 찾는다. 없으면 undefined. */
export function getTemplate(id: string): TemplateEntry | undefined {
  return registry[id]
}
