import type { ComponentType } from 'react'
import type { TemplateDef } from '../../schemas/slot'
import { smokeTokens } from '../../schemas/examples/_smoke-tokens'
import TestTemplate from './TestTemplate'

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
 * 실제 캐러셀 템플릿은 피그마 마스터 대기.
 * 현재는 토큰 배선 확인용 TEMP 스모크 항목만 등록(실제 템플릿 구현 시 제거).
 */
export const registry: Record<string, TemplateEntry> = {
  smoke_tokens: { def: smokeTokens, component: TestTemplate },
}

/** id로 항목을 찾는다. 없으면 undefined. */
export function getTemplate(id: string): TemplateEntry | undefined {
  return registry[id]
}
