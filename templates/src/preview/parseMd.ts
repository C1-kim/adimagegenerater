import { load } from 'js-yaml'
import auctionIllust from '../assets/figma/auction-illust.png'
import aptareaIllust from '../assets/figma/aptarea-illust.png'
import auctionEndingIllust from '../assets/figma/auction-ending-illust.png'
import aptareaEndingIllust from '../assets/figma/aptarea-ending-illust.png'
import { aptareaPredictionCard, DEFAULT_PREDICTION_BASIS } from '../cards/aptareaLastCard'
import { detectIllustVariant, type ThumbnailIllustVariant } from '../components/ThumbnailIllust'
import type {
  CalendarEventData,
  CalendarHighlightData,
  CalendarPostConfig,
  CarouselConfig,
  ContentData,
  RankContentData,
  RankEndingData,
  RankThumbnailData,
  RankingConfig,
  RowData,
  Theme,
} from '../cards/types'

/**
 * MD(YAML frontmatter) → 캐러셀 config 파서.
 *
 * MD 값은 반드시 이 파서를 거쳐 config로만 주입한다(하드코딩 금지).
 * 형식이 어긋나면 어떤 필드가 문제인지 MdParseError로 명확히 던진다.
 * template 에 따라 라우팅: auction/aptarea = 기존 캐러셀, ranking = 랭킹 캐러셀(구조가 다르다).
 */

export class MdParseError extends Error {}

export type TemplateId = 'auction' | 'aptarea' | 'ranking' | 'calendar'
/** 기존(캐러셀) 템플릿 — auction/aptarea 는 공통 CarouselConfig 구조. */
type CarouselTemplateId = 'auction' | 'aptarea'

/** 파싱 요약(스왑 검증 표시용). */
export interface ParsedSummary {
  template: CarouselTemplateId
  theme: Theme
  brandLabel: string
  contentCount: number
}

/** 랭킹 파싱 요약. */
export interface RankingSummary {
  template: 'ranking'
  channel: string
  format: string
  brandLabel: string
  contentCount: number
}

/** 기존 캐러셀(auction/aptarea) 파싱 결과. */
export interface CarouselParseResult {
  kind: 'carousel'
  config: CarouselConfig
  summary: ParsedSummary
}

/** 랭킹 캐러셀 파싱 결과. */
export interface RankingParseResult {
  kind: 'ranking'
  config: RankingConfig
  summary: RankingSummary
}

/** 달력 포스트 파싱 요약. */
export interface CalendarSummary {
  template: 'calendar'
  channel: string
  format: string
  brandLabel: string
  eventCount: number
}

/** 달력 단일 포스트 파싱 결과. */
export interface CalendarParseResult {
  kind: 'calendar'
  config: CalendarPostConfig
  summary: CalendarSummary
}

export type ParseResult = CarouselParseResult | RankingParseResult | CalendarParseResult

/** 템플릿별 기본 썸네일 일러스트. MD에 경로가 없으면 이걸 쓴다. */
const DEFAULT_ILLUST: Record<CarouselTemplateId, string> = {
  auction: auctionIllust,
  aptarea: aptareaIllust,
}

/** 템플릿별 엔딩 일러스트. */
const ENDING_ILLUST: Record<CarouselTemplateId, string> = {
  auction: auctionEndingIllust,
  aptarea: aptareaEndingIllust,
}

/** frontmatter 블록(--- ... ---)만 추출. 아래 본문은 무시. */
function extractFrontmatter(md: string): string {
  const m = md.match(/^﻿?---\s*\n([\s\S]*?)\n---\s*(\n|$)/)
  if (!m) throw new MdParseError('YAML frontmatter(--- ... ---)를 찾을 수 없습니다')
  return m[1]
}

// 행(row) 플로우 매핑에서 값에 쉼표가 있으면(가격 등) YAML 플로우 구분자로 오인된다.
// 알려진 키(label/value/badge/blur) 기준으로 값을 잘라 자동으로 따옴표를 씌워 정규화한다.
// (값을 하드코딩하지 않고, 사용자가 쓴 값 그대로 안전하게 감싸는 것.)
const ROW_KEYS = 'label|value|badge|blur'
function normalizeRowFlow(inner: string): string {
  const re = new RegExp(`(${ROW_KEYS})\\s*:`, 'g')
  const matches = [...inner.matchAll(re)]
  if (matches.length === 0) return `{${inner}}`
  const parts: string[] = []
  for (let i = 0; i < matches.length; i++) {
    const key = matches[i][1]
    const start = (matches[i].index ?? 0) + matches[i][0].length
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? inner.length) : inner.length
    let val = inner.slice(start, end).trim().replace(/,\s*$/, '').trim()
    if (key === 'blur') {
      parts.push(`${key}: ${val}`) // boolean은 그대로
    } else {
      const unq = val.replace(/^["']|["']$/g, '') // 기존 감싼 따옴표 제거 후 재적용
      parts.push(`${key}: "${unq.replace(/"/g, '\\"')}"`)
    }
  }
  return `{ ${parts.join(', ')} }`
}

/** `- { ... }` 형태의 행 플로우 매핑 줄만 정규화. (badges 등 블록 리스트는 영향 없음) */
function preprocessFrontmatter(fm: string): string {
  return fm.replace(/^(\s*-\s*)\{(.+)\}\s*$/gm, (_m, pre: string, inner: string) => pre + normalizeRowFlow(inner))
}

/**
 * 연도 표기 정규화: MD에 '년'이 없어도 연도 뒤에 항상 '년'을 붙인다. (CLAUDE.md 규칙)
 *  - "2026.07" → "2026년 7월"
 *  - "2024" / "2026 하반기" → "2024년" / "2026년 하반기"
 *  - 이미 '년'이 붙었거나(1979년), 사건번호(2026타경…), 소수/연속숫자는 건드리지 않는다.
 */
function normalizeYears(s: string): string {
  let out = s.replace(/(19|20)(\d{2})\.(\d{1,2})(?!\d)/g, (_m, c, yy, mm) => `${c}${yy}년 ${parseInt(mm, 10)}월`)
  out = out.replace(/(19|20)\d{2}(?![년\d.타])/g, '$&년')
  return out
}

function asString(v: unknown, field: string): string {
  if (typeof v !== 'string' || v.trim() === '') {
    throw new MdParseError(`'${field}'는 비어있지 않은 문자열이어야 합니다`)
  }
  return normalizeYears(v.trim())
}

function asOptStringArray(v: unknown, field: string): string[] {
  if (v == null) return []
  if (!Array.isArray(v) || v.some((x) => typeof x !== 'string')) {
    throw new MdParseError(`'${field}'는 문자열 배열이어야 합니다`)
  }
  return v.map((s) => normalizeYears(String(s).trim()))
}

function asNumber(v: unknown, field: string): number {
  if (typeof v !== 'number' || !Number.isFinite(v)) {
    throw new MdParseError(`'${field}'는 숫자여야 합니다`)
  }
  return v
}

function asNumberArray(v: unknown, field: string): number[] {
  if (!Array.isArray(v) || v.length < 2 || v.some((x) => typeof x !== 'number' || !Number.isFinite(x))) {
    throw new MdParseError(`'${field}'는 숫자 2개 이상의 배열이어야 합니다`)
  }
  return v as number[]
}

/** 랭킹 콘텐츠(단지 1개 = 카드 1장) 파싱. */
function parseRankContent(raw: unknown): RankContentData[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new MdParseError(`'content'는 비어있지 않은 배열이어야 합니다`)
  }
  return raw.map((c, i) => {
    if (c == null || typeof c !== 'object') throw new MdParseError(`'content[${i}]'가 객체가 아닙니다`)
    const card = c as Record<string, unknown>
    const ctx = `content[${i}]`
    // bgImage: "placeholder.jpg"(더미)면 undefined → BgImage 기본(낮) 사진 사용. 그 외엔 그대로 src.
    const rawBg = typeof card.bgImage === 'string' ? card.bgImage.trim() : ''
    const bgImage = rawBg === '' || rawBg === 'placeholder.jpg' ? undefined : rawBg
    // mood: 지금은 "낮"만 허용.
    const mood = typeof card.mood === 'string' && card.mood.trim() !== '' ? card.mood.trim() : '낮'
    if (mood !== '낮') throw new MdParseError(`'${ctx}.mood'는 현재 "낮"만 지원합니다 (받은 값: ${mood})`)
    return {
      rank: asNumber(card.rank, `${ctx}.rank`),
      aptaddress: asString(card.aptaddress, `${ctx}.aptaddress`),
      aptname: asString(card.aptname, `${ctx}.aptname`),
      value: asString(card.value, `${ctx}.value`),
      graph: asNumberArray(card.graph, `${ctx}.graph`),
      description: asString(card.description, `${ctx}.description`),
      bgImage,
      mood,
    }
  })
}

/** 랭킹 캐러셀(메타/인스타 단독) 파싱. auction/aptarea 와 config 구조가 다르다. */
function parseRanking(r: Record<string, unknown>): RankingParseResult {
  const channel = asString(r.channel, 'channel')
  if (channel !== 'meta') throw new MdParseError(`ranking의 'channel'은 "meta"여야 합니다 (받은 값: ${channel})`)
  const format = asString(r.format, 'format')
  if (format !== 'insta-4x5') throw new MdParseError(`ranking의 'format'은 "insta-4x5"여야 합니다 (받은 값: ${format})`)
  const brandLabel = asString(r.brandLabel, 'brandLabel')

  // thumbnail
  if (r.thumbnail == null || typeof r.thumbnail !== 'object') throw new MdParseError(`'thumbnail'이 없습니다`)
  const th = r.thumbnail as Record<string, unknown>
  const thumbnail: RankThumbnailData = {
    dateBadge: asString(th.dateBadge, 'thumbnail.dateBadge'),
    hook: asString(th.hook, 'thumbnail.hook'),
    sub: asString(th.sub, 'thumbnail.sub'),
  }

  const content = parseRankContent(r.content)

  // ending
  if (r.ending == null || typeof r.ending !== 'object') throw new MdParseError(`'ending'이 없습니다`)
  const en = r.ending as Record<string, unknown>
  const ending: RankEndingData = {
    copy: asString(en.copy, 'ending.copy'),
    buttonText: asString(en.buttonText, 'ending.buttonText'),
  }

  const config: RankingConfig = { channel: 'meta', format: 'insta-4x5', brandLabel, thumbnail, content, ending }
  return {
    kind: 'ranking',
    config,
    summary: { template: 'ranking', channel, format, brandLabel, contentCount: content.length },
  }
}

/** 숫자 배열(0개 이상 허용). holidays 등 선택 필드용. */
function asOptNumberArray(v: unknown, field: string): number[] {
  if (v == null) return []
  if (!Array.isArray(v) || v.some((x) => typeof x !== 'number' || !Number.isFinite(x))) {
    throw new MdParseError(`'${field}'는 숫자 배열이어야 합니다`)
  }
  return v as number[]
}

/** 달력 일정(날짜별) 파싱. */
function parseCalendarEvents(raw: unknown): CalendarEventData[] {
  if (raw == null) return []
  if (!Array.isArray(raw)) throw new MdParseError(`'calendar.events'는 배열이어야 합니다`)
  return raw.map((e, i) => {
    if (e == null || typeof e !== 'object') throw new MdParseError(`'calendar.events[${i}]'가 객체가 아닙니다`)
    const ev = e as Record<string, unknown>
    const out: CalendarEventData = { date: asNumber(ev.date, `calendar.events[${i}].date`) }
    if (ev.text != null) out.text = asString(ev.text, `calendar.events[${i}].text`)
    if (ev.image != null) out.image = asString(ev.image, `calendar.events[${i}].image`)
    return out
  })
}

/** 청약 시작~마감 구간 파싱. */
function parseCalendarHighlights(raw: unknown): CalendarHighlightData[] {
  if (raw == null) return []
  if (!Array.isArray(raw)) throw new MdParseError(`'calendar.highlights'는 배열이어야 합니다`)
  return raw.map((h, i) => {
    if (h == null || typeof h !== 'object') throw new MdParseError(`'calendar.highlights[${i}]'가 객체가 아닙니다`)
    const hl = h as Record<string, unknown>
    const start = asNumber(hl.start, `calendar.highlights[${i}].start`)
    const end = asNumber(hl.end, `calendar.highlights[${i}].end`)
    if (end < start) throw new MdParseError(`'calendar.highlights[${i}]'는 end >= start 여야 합니다`)
    return { start, end }
  })
}

/** 달력 단일 포스트(메타/인스타 단독) 파싱. 캐러셀이 아닌 1장짜리 템플릿. */
function parseCalendar(r: Record<string, unknown>): CalendarParseResult {
  const channel = asString(r.channel, 'channel')
  if (channel !== 'meta') throw new MdParseError(`calendar의 'channel'은 "meta"여야 합니다 (받은 값: ${channel})`)
  const format = asString(r.format, 'format')
  if (format !== 'insta-4x5') throw new MdParseError(`calendar의 'format'은 "insta-4x5"여야 합니다 (받은 값: ${format})`)
  const brandLabel = asString(r.brandLabel, 'brandLabel')

  // calendar 본체
  if (r.calendar == null || typeof r.calendar !== 'object') throw new MdParseError(`'calendar'가 없습니다`)
  const cal = r.calendar as Record<string, unknown>
  const year = asNumber(cal.year, 'calendar.year')
  const month = asNumber(cal.month, 'calendar.month')
  if (month < 1 || month > 12) throw new MdParseError(`'calendar.month'는 1~12 여야 합니다 (받은 값: ${month})`)
  const holidays = asOptNumberArray(cal.holidays, 'calendar.holidays')
  const events = parseCalendarEvents(cal.events)
  const highlights = parseCalendarHighlights(cal.highlights)

  // textcontainer(Variant2)
  if (r.textcontainer == null || typeof r.textcontainer !== 'object') throw new MdParseError(`'textcontainer'가 없습니다`)
  const tc = r.textcontainer as Record<string, unknown>
  const title = asString(tc.title, 'textcontainer.title')
  const badges = asOptStringArray(tc.badges, 'textcontainer.badges')

  const config: CalendarPostConfig = {
    channel: 'meta',
    format: 'insta-4x5',
    brandLabel,
    calendar: { year, month, holidays, events, highlights },
    textcontainer: { title, badges },
  }
  return {
    kind: 'calendar',
    config,
    summary: { template: 'calendar', channel, format, brandLabel, eventCount: events.length },
  }
}

function parseRows(raw: unknown, ctx: string): RowData[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new MdParseError(`'${ctx}.rows'는 비어있지 않은 배열이어야 합니다`)
  }
  return raw.map((r, i) => {
    if (r == null || typeof r !== 'object') {
      throw new MdParseError(`'${ctx}.rows[${i}]'가 객체가 아닙니다`)
    }
    const row = r as Record<string, unknown>
    const out: RowData = {
      label: asString(row.label, `${ctx}.rows[${i}].label`),
      value: asString(row.value, `${ctx}.rows[${i}].value`),
    }
    if (row.badge != null) out.badge = asString(row.badge, `${ctx}.rows[${i}].badge`)
    if (row.blur != null) {
      if (typeof row.blur !== 'boolean') throw new MdParseError(`'${ctx}.rows[${i}].blur'는 boolean이어야 합니다`)
      out.blur = row.blur
    }
    return out
  })
}

function parseContent(raw: unknown): ContentData[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new MdParseError(`'content'는 비어있지 않은 배열이어야 합니다`)
  }
  return raw.map((c, i) => {
    if (c == null || typeof c !== 'object') throw new MdParseError(`'content[${i}]'가 객체가 아닙니다`)
    const card = c as Record<string, unknown>
    const ctx = `content[${i}]`
    const out: ContentData = {
      infoType: 'type2', // MD 콘텐츠는 섹션제목+헤드라인(type2)
      sectionTitle: asString(card.sectionTitle, `${ctx}.sectionTitle`),
      headline: asString(card.headline, `${ctx}.headline`),
      rows: parseRows(card.rows, ctx),
    }
    if (card.summary != null) out.summary = asString(card.summary, `${ctx}.summary`)
    return out
  })
}

/** aptarea 예측 카드 '근거'를 MD(prediction.basis)에서 읽는다. 없으면 기본값. */
function readPredictionBasis(r: Record<string, unknown>): string {
  const pred = r.prediction
  if (pred != null && typeof pred === 'object') {
    const basis = (pred as Record<string, unknown>).basis
    if (typeof basis === 'string' && basis.trim() !== '') return normalizeYears(basis.trim())
  }
  return DEFAULT_PREDICTION_BASIS
}

export function parseMd(md: string): ParseResult {
  let raw: unknown
  try {
    raw = load(preprocessFrontmatter(extractFrontmatter(md)))
  } catch (e) {
    if (e instanceof MdParseError) throw e
    throw new MdParseError(`YAML 파싱 실패: ${(e as Error).message}`)
  }
  if (raw == null || typeof raw !== 'object') throw new MdParseError('frontmatter가 객체가 아닙니다')
  const r = raw as Record<string, unknown>

  const template = asString(r.template, 'template')
  if (template === 'ranking') return parseRanking(r)
  if (template === 'calendar') return parseCalendar(r)
  if (template !== 'auction' && template !== 'aptarea') {
    throw new MdParseError(`'template'는 "auction", "aptarea", "ranking", "calendar" 중 하나여야 합니다 (받은 값: ${template})`)
  }
  const theme = asString(r.theme, 'theme')
  if (theme !== 'blue' && theme !== 'purple') {
    throw new MdParseError(`'theme'는 "blue" 또는 "purple"여야 합니다 (받은 값: ${theme})`)
  }
  const brandLabel = asString(r.brandLabel, 'brandLabel')

  // thumbnail
  if (r.thumbnail == null || typeof r.thumbnail !== 'object') throw new MdParseError(`'thumbnail'이 없습니다`)
  const th = r.thumbnail as Record<string, unknown>
  const illustration =
    typeof th.illustration === 'string' && th.illustration.trim() !== ''
      ? th.illustration.trim()
      : DEFAULT_ILLUST[template]

  const regionLabel = asString(th.region, 'thumbnail.region')
  const hook = asString(th.hook, 'thumbnail.hook')
  const sub = asString(th.sub, 'thumbnail.sub')

  // 콘텐츠(aptarea는 마지막에 AI 예측 카드 고정 추가).
  const content: ContentData[] =
    template === 'aptarea'
      ? [...parseContent(r.content), aptareaPredictionCard(readPredictionBasis(r))]
      : parseContent(r.content)

  // 단지 썸네일 일러스트 유형: MD가 명시하면 override, 아니면 캐러셀 성격에서 자동 감지.
  let illustVariant: ThumbnailIllustVariant | undefined
  if (template === 'aptarea') {
    const VALID: readonly string[] = ['기본', '호재', '재건축', '갭투자', '대장주']
    const override = typeof th.illustVariant === 'string' ? th.illustVariant.trim() : ''
    if (VALID.includes(override)) {
      illustVariant = override as ThumbnailIllustVariant
    } else {
      const detectText = [
        regionLabel,
        hook,
        sub,
        ...content.map((c) => `${c.sectionTitle} ${c.headline} ${c.rows.map((row) => `${row.label} ${row.value}`).join(' ')}`),
      ].join(' ')
      illustVariant = detectIllustVariant(detectText)
    }
  }

  // ending
  if (r.ending == null || typeof r.ending !== 'object') throw new MdParseError(`'ending'이 없습니다`)
  const en = r.ending as Record<string, unknown>
  const copy = asOptStringArray(en.copy, 'ending.copy')
  if (copy.length === 0) throw new MdParseError(`'ending.copy'는 최소 1줄이 필요합니다`)

  const config: CarouselConfig = {
    theme,
    brandLabel,
    thumbnail: {
      illustration,
      illustVariant,
      badges: asOptStringArray(th.badges, 'thumbnail.badges'),
      regionLabel,
      hook,
      sub,
    },
    content,
    ending: {
      illustration: ENDING_ILLUST[template],
      // copy 배열 전체 = 다중행 헤드라인
      headline: copy.join('\n'),
      // 서브타이틀은 Figma에서 제거됨. MD가 명시할 때만 렌더(기본 없음).
      subtitle:
        typeof en.subtitle === 'string' && en.subtitle.trim() !== ''
          ? asString(en.subtitle, 'ending.subtitle')
          : undefined,
      buttonText: asString(en.buttonText, 'ending.buttonText'),
    },
  }

  return {
    kind: 'carousel',
    config,
    summary: { template, theme, brandLabel, contentCount: config.content.length },
  }
}
