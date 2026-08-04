---
template: auction            # auctioncarousel/case-a
theme: blue
brandLabel: 리치고 경매 브리핑

thumbnail:
  badges:
    - 2026타경1234            # 테스트 샘플 사건번호
    - 서울중앙지방법원
    - 입찰 9월 18일
  region: 서울 강남구 대치동 · 재건축 경매
  hook: |
    1979년 준공 대치동 은마,
    사업시행인가 난 재건축입니다
  sub: |
    강남 대표 재건축이 법원 경매에 나왔습니다.
    감정가는 34억 원입니다.

content:
  - sectionTitle: 물건 요약
    headline: 전용 31평, 재건축 조합원 물건
    rows:
      - { label: 면적, value: 전용 76.79㎡, badge: 약 31평 }
      - { label: 감정가, value: 34억 원 }
      - { label: 최저매각가, value: 감정가의 80%, badge: "27억 2,000만 원", blur: true }
      - { label: 유찰, value: 1회 }
      - { label: 입찰일, value: 9월 18일, badge: 목요일 }
    summary: 강남 대표 재건축 조합원 물건이 경매로 나왔습니다.

  - sectionTitle: 재건축 포인트
    headline: 사업시행인가까지 넘은 단계
    rows:
      - { label: 준공, value: 1979년, badge: 48년차 }
      - { label: 세대, value: 4,424세대, badge: 5,850세대 예정 }
      - { label: 사업단계, value: 사업시행인가, badge: 2026.07 }
      - { label: 규모, value: 지하6~지상49층 }
      - { label: 인가, value: 신속통합기획 적용 }
    summary: 2026년 7월 사업시행인가를 받아 착공 단계에 다가서고 있습니다.

  - sectionTitle: 이 물건만의 포인트
    headline: 조합원 지위, 경매로는 예외
    rows:
      - { label: 규제, value: 투기과열지구 }
      - { label: 지위양도, value: 일반 매매는 제한 }
      - { label: 경매, value: 낙찰자는 예외, badge: 핵심 }
      - { label: 인근신축, value: 래미안 대치팰리스 }
      - { label: 기대, value: 완공 후 시세 갭, blur: true }
    summary: 투기과열지구 조합원 지위양도 제한도, 경매 낙찰자에겐 예외입니다.

  - sectionTitle: 입찰 전 체크리스트
    headline: 확인할 것도 있습니다
    rows:
      - { label: 규제, value: 토지거래허가구역, badge: 2026.04까지 }
      - { label: 사건, value: 중복사건 · 재매각이력 }
      - { label: 임대, value: 감정평가서상 임대관계 미상 }
      - { label: 권리, value: 대항력 · 배당 분석, badge: 권리분석 리포트, blur: true }
      - { label: 낙찰, value: AI 예상 낙찰가, badge: "32억 4,000만 원", blur: true }
    summary: 권리관계와 예상 낙찰가는 리치고 리포트에서 확인할 수 있습니다.

ending:
  copy:
    - 더 많은 권리분석과
    - 예상 낙찰가를 보고싶다면
  buttonText: 리치고 경매 분석 보기
---

# 메모 (테스트용 · 화면에 렌더되지 않음)

- 단지 정보(준공 1979 / 4,424→5,850세대 / 2026.7 사업시행인가 / 신속통합기획 / 규모)는 실제 데이터.
- 시세 근거: 은마 전용 76.79㎡ 최근 실거래 약 34.5억(2026.06). 감정가 34억은 이를 기준으로 함.
- 경매 특정 수치(사건번호 2026타경1234 · 최저매각가 · 유찰 · 입찰일)는 템플릿 스왑 테스트용 샘플값. 실제 경매 사건과 무관.
- 정책 준수: 이모지·특수기호 없음, "수익 보장"·확정 수익률 표현 없음. 예측·권리·낙찰가는 blur 처리(정보 70% / 리포트 30% 원칙).
