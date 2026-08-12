/**
 * 스토리 전용 더미 "단지 사진" (실사진 아님).
 * 오프라인에서도 cover 크롭을 확인할 수 있도록 밝은 SVG를 data URI로 만든다.
 * 비율이 다른 2종(가로형/세로형)을 두어 어떤 비율이 와도 중앙 크롭되는지 검증한다.
 */

// 밝은 하늘 + 건물 실루엣. w×h 비율만 바꿔 가로/세로형을 만든다.
function photo(w: number, h: number): string {
  // 건물 몇 채(밝은 톤). 좌표는 뷰포트(w×h) 기준.
  const y = h * 0.55
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bfe3ff"/>
        <stop offset="1" stop-color="#eaf6ff"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <circle cx="${w * 0.8}" cy="${h * 0.2}" r="${h * 0.08}" fill="#fff2b0"/>
    <rect x="${w * 0.08}" y="${y}" width="${w * 0.14}" height="${h - y}" fill="#cdd7e0"/>
    <rect x="${w * 0.26}" y="${y - h * 0.12}" width="${w * 0.16}" height="${h}" fill="#b8c4d0"/>
    <rect x="${w * 0.46}" y="${y - h * 0.05}" width="${w * 0.14}" height="${h}" fill="#d5dee6"/>
    <rect x="${w * 0.64}" y="${y - h * 0.18}" width="${w * 0.18}" height="${h}" fill="#c2cdd8"/>
    <rect x="${w * 0.86}" y="${y - h * 0.03}" width="${w * 0.12}" height="${h}" fill="#dbe4ec"/>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

/** 가로형 더미 사진(16:9). */
export const PHOTO_LANDSCAPE = photo(1600, 900)
/** 세로형 더미 사진(9:16). */
export const PHOTO_PORTRAIT = photo(900, 1600)
