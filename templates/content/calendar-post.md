---
# 부동산 달력 — 메타/인스타 단일 포스트 (캐러셀 아님, 1장)
template: calendar
channel: meta
format: insta-4x5          # 2160x2700
brandLabel: 리치고 부동산 캘린더

# ── 달력 본체 ──
calendar:
  year: 2026
  month: 9                 # 그리드는 년·월로 자동 생성(1일 요일·일수·전후월 스필오버)
  # 주말(토·일)은 자동 빨강. 아래는 추가 공휴일(평일이지만 빨강 처리).
  holidays: []
  # 일정: date에 매칭. 기본 type=text. 이미지 일정은 image 필드 사용.
  events:
    - { date: 3,  text: "서울시\n부동산\n토론회" }
    - { date: 7,  text: "강일/토지\n임대 청약" }
    - { date: 10, text: "강일/토지\n임대 마감" }
    - { date: 14, text: "송파/특공\n청약" }
    - { date: 15, text: "송파/특공\n마감" }
    - { date: 21, text: "분당 청약" }
    - { date: 23, text: "분당 마감" }
  # 청약 시작~마감 구간(구간 내 날짜 셀에 배경). 강일 7~10, 송파 14~15, 분당 21~23.
  highlights:
    - { start: 7,  end: 10 }
    - { start: 14, end: 15 }
    - { start: 21, end: 23 }

# ── 하단 텍스트 (textcontainer Variant2 = 타이틀+본문+라벨 뱃지) ──
textcontainer:
  variant: Variant2
  title: 이번 달 청약 캘린더
  badges:
    - 강일/토지임대
    - 송파/특공
    - 분당
    - 부동산 토론회
---

# ── 메모(파서 무시) ──
# - 일정·범례는 더미. 실제 발행 시 청약홈/공고 데이터로 교체.
# - event.text 안의 \n = 셀 안 줄바꿈.
# - 이미지 일정 필요 시: { date: N, image: "path.png" } (calendarcontent addimage 베리언트).
