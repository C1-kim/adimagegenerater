---
# 랭킹 캐러셀 세트 — 메타/인스타 단독 (구글 광고 없음)
template: ranking
channel: meta
format: insta-4x5          # 2160x2700, 이 세트는 인스타 캐러셀 단독
brandLabel: 리치고 아파트 랭킹

# ── 1/7 썸네일 ──
thumbnail:
  dateBadge: "26.01.01 기준 · 5년 이내"
  hook: |
    전세 대비 저평가 된
    서울 아파트 TOP 5, 어디?
  sub: |
    전세 대비 저평가된 단지를 지수로 줄 세웠습니다.
    상위 단지를 공개합니다.

# ── 2/7 ~ 6/7 콘텐츠 (단지 1개 = 카드 1장) ──
content:
  - rank: 1
    aptaddress: 서울 강서구 마곡동
    aptname: 신안(327-53)
    value: "77%"
    # 피그마 slot.graph(신안) 참고: 변동 심한 지그재그 + 중간 급락 후 회복 상승
    graph: [48, 66, 52, 70, 50, 44, 62, 40, 58, 61, 57, 64, 60, 67, 63, 72]
    description: |
      전세가가 매매가에 바짝 붙어 저평가 지수가 가장 높은 단지.
      마곡 업무지구 배후 수요가 탄탄해 전세가 방어력이 강합니다.
    bgImage: placeholder.jpg
    mood: 낮
  - rank: 2
    aptaddress: 서울 용산구 한남동
    aptname: 현대리버티하우스
    value: "71%"
    # 피그마 slot.graph(현대리버티하우스) 참고: 초반 살짝 딥 후 꾸준한 우상향(가장 매끈)
    graph: [50, 48, 47, 51, 54, 53, 57, 60, 59, 63, 62, 66, 69, 68, 72, 75]
    description: |
      한남 재정비 기대와 별개로 현재 전세가율이 높게 유지되는 구간.
      실거주 선호가 꾸준해 전세 하방이 단단합니다.
    bgImage: placeholder.jpg
    mood: 낮
  - rank: 3
    aptaddress: 서울 중랑구 중화동
    aptname: 동구햇살
    value: "39%"
    # 피그마 slot.graph(동구햇살) 참고: 초반 스파이크 후 하락, 저점 유지, 후반 급등
    graph: [58, 67, 52, 44, 40, 42, 39, 41, 40, 43, 46, 49, 56, 63, 69, 74]
    description: |
      중랑선 개통 기대가 아직 매매가에 덜 반영된 구간.
      전세 수요 대비 매매가 상승이 완만합니다.
    bgImage: placeholder.jpg
    mood: 낮
  - rank: 4
    aptaddress: 서울 영등포구 영등포동
    aptname: 영일
    value: "37%"
    # 피그마 slot.graph(영일) 참고: 전반적으로 변동, 중간 딥 후 후반 상승
    graph: [47, 53, 44, 51, 42, 49, 41, 46, 53, 49, 57, 54, 61, 58, 65, 63]
    description: |
      준공 연차가 있으나 역세권 입지 대비 전세가율이 높은 편.
      리모델링 논의가 변수입니다.
    bgImage: placeholder.jpg
    mood: 낮
  - rank: 5
    aptaddress: 서울 성북구 종암동
    aptname: 삼익
    value: "35%"
    # 피그마 slot.graph(삼익) 참고: 초반 약간 높다가 하락, 저점 U자 후 후반 상승
    graph: [57, 61, 54, 48, 44, 46, 42, 44, 43, 47, 49, 53, 51, 59, 63, 67]
    description: |
      내부순환로 접근성 대비 매매가가 눌려 있는 구간.
      전세 수요는 안정적으로 유지됩니다.
    bgImage: placeholder.jpg
    mood: 낮

# ── 7/7 엔딩 ──
ending:
  copy: |
    더 많은 랭킹 정보를
    보고싶다면 리치고에서
  buttonText: 리치고에서 전체 순위 보기
---

# ── 메모(파서 무시) ──
# - 지수 수치·설명은 더미. 실제 발행 시 저평가지수 데이터로 교체.
# - bgImage는 전부 placeholder. 실제로는 단지별 사진이 각각 들어감.
# - graph는 시세 흐름 더미 배열(정규화해서 미니차트 렌더).
