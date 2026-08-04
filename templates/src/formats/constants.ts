/**
 * 플랫폼 소재(M1/M2/M4) 레이아웃·사이징 상수 (design px, 2160 마스터 기준).
 *
 * 여기엔 **대응 디자인 토큰이 없는 값**(일러스트 크기·컬럼 폭·소재 전용 간격 등,
 * 사용자가 비율로 조정하는 레이아웃 값)만 모은다.
 * 색·간격·radius 등 토큰이 있는 값은 여기 두지 말고 tokens.css의 CSS 변수를 쓴다. (CLAUDE.md 규칙 1)
 */

// 일러스트 렌더 높이(폭은 비율 1624:969 유지)
export const M1_ILLUST_HEIGHT = 440
export const M2_ILLUST_HEIGHT = 640
export const M4_ILLUST_HEIGHT = 891

// M1 오른쪽 일러스트 컬럼 폭
export const M1_ILLUST_COL_WIDTH = 640

// M4 로고 ↔ info 간격
export const M4_LOGO_INFO_GAP = 280
