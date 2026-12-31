/* 떡국맘 · 파주·고양 육아&핫플 레이더 — 데이터 파일 (매일 오전·오후 갱신)
 * 구조:
 *   window.RADAR_META  = { title, scope, updatedAt(ISO 8601), today("YYYY-MM-DD"), schedule }
 *   window.RADAR_ITEMS = [ { id, cat, region, status, title, summary, when, url, added } ... ]
 *   - id     : 영문 소문자·숫자·하이픈. 방문자 브라우저의 localStorage 키 pgr_save_<id>에 쓰이므로
 *              한 번 정한 id는 유지한다(같은 소식이면 같은 id).
 *   범위: 파주·고양·일산 근방 + 정부·전국 공통 정책. 서울(성수·예술의전당 등) 핫플은 넣지 않는다.
 *   - cat    : "정부·전국" | "파주·고양 육아" | "일반 파주" | "신규·박람회·세일" | "파주·일산 핫플"
 *   - region : "파주" | "고양" | "경기" | "전국" (검색에 쓰임)
 *   - status : "NEW" | "오늘마감" | "마감임박" | "오픈예정" | "얼리버드" | ""  (NEW는 오늘 새로 올라온 소식)
 *   - summary: 별표(**), 마크다운 금지. 한두 문장 핵심 요약.
 *   - added  : 이 레이더에 올린 날짜 "YYYY-MM-DD"
 */
window.RADAR_META = {
  "title": "파주·고양·핫플 레이더",
  "updatedAt": "2026-12-31T11:23:00+09:00",
  "today": "2026-12-31",
  "schedule": "매일 08:00 · 17:00 자동 갱신 예정",
  "scope": "파주·고양·일산 근방 핫플·육아·정책 소식"
};

window.RADAR_ITEMS = [
  {
    "id": "moef-2027-changes",
    "cat": "정부·전국",
    "region": "전국",
    "status": "NEW",
    "title": "2027 아이맞이지원금·아동기본수당 개편안 (예산안 기준)",
    "summary": "2027년 출생아부터(1~6월생 소급, 예산 2,389억원 확보) 아이맞이지원금 첫째 1,000만·둘째 1,200만·셋째+ 1,500만(우대지역 +500만), 아동기본수당 월 20~30만(+0~1세 가정보육 30만). 2026년 이전 출생아는 해당 없음. 세부 규정 확정 전.",
    "when": "2027년 7월 시행 예정 (예산안 기준)",
    "url": "https://www.korea.kr/multi/visualNewsView.do?newsId=148977331",
    "added": "2026-12-31"
  },
  {
    "id": "gov-child-allowance-auto-2027",
    "cat": "정부·전국",
    "region": "전국",
    "status": "오픈예정",
    "title": "아동수당·첫만남이용권 '신청 없이' 자동 지급 시행",
    "summary": "2027.1.21 이후 출생아부터 별도 신청 없이 지급(첫만남이용권도 출생신고 자료로 안내, 원치 않으면 거부 가능). 시행 당시 생후 2년 미만·미신청 첫만남이용권도 적용.",
    "when": "2027-01-21 시행",
    "url": "https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=291247",
    "added": "2026-12-31"
  },
  {
    "id": "gov-child-allowance-age-2027",
    "cat": "정부·전국",
    "region": "전국",
    "status": "NEW",
    "title": "아동수당 지급 대상 2027년 '10세 미만'으로 확대",
    "summary": "2026년 9세 미만에서 2027년 10세 미만으로 확대(2030년 13세 미만까지 매년 +1세). 파주·고양(수도권) 월 10만원. 지급 시작 시점은 공식 공지 확인 필요.",
    "when": "2027년 시행 예정",
    "url": "https://www.korea.kr/news/policyNewsView.do?newsId=148961693",
    "added": "2026-12-31"
  },
  {
    "id": "gyeonggi-2027-childcare-changes",
    "cat": "파주·고양 육아",
    "region": "경기",
    "status": "NEW",
    "title": "2027년 달라지는 경기도 육아정책 (언제나 어린이집·다자녀카드)",
    "summary": "언제나 어린이집 20곳 확대(부모·조부모 도민이면 이용 가능), 다자녀카드 사용처 1,722→2,000곳, 모바일 다자녀카드 20개 시군 확대. 참고: 고양시는 2027 여성청소년 월경용품 지원 제외.",
    "when": "2027년 순차 시행",
    "url": "https://gnews.gg.go.kr/briefing/brief_gongbo_view.do?BS_CODE=s017&number=72384",
    "added": "2026-12-31"
  },
  {
    "id": "paju-maternal-2027-notice",
    "cat": "파주·고양 육아",
    "region": "파주",
    "status": "",
    "title": "파주 · 모자보건 사업 유의사항 (경기도 산후조리비 종료)",
    "summary": "경기도 산후조리비 50만원(지역화폐)과 산모신생아 추가형은 2026.9.30 신청분으로 종료. 본인부담금 90% 지원은 2027년 운영 여부 이용 전 운정·파주보건소 사전 문의 권장.",
    "when": "2026-09-30 일부 종료",
    "url": "https://clinic.paju.go.kr/webcontent/ckeditor/2026/9/15/3d72744c-776b-4688-aa72-5072f5f5e1e1.pdf",
    "added": "2026-12-31"
  },
  {
    "id": "paju-pertussis-2027",
    "cat": "파주·고양 육아",
    "region": "파주",
    "status": "NEW",
    "title": "파주시 2027년 출산가정 백일해 예방접종 위탁의료기관 선정 결과",
    "summary": "운정보건소(12/22)·금촌·문산권역(12/23) 선정 공고 게시. 홍보알리미 안내 소재 적합.",
    "when": "2026-12-22~23 공고",
    "url": "https://mayor.paju.go.kr/user/board/BD_board.view.do?bbsCd=1022&q_ctgCd=4063&seq=20261222090741180",
    "added": "2026-12-31"
  },
  {
    "id": "gyeonggi-ikiwoom-2027",
    "cat": "파주·고양 육아",
    "region": "파주",
    "status": "오픈예정",
    "title": "파주 · 2027 경기 아이키움지원금 2월 돌봄분 신청 오픈 임박",
    "summary": "24~47개월·양육공백·중위소득 150% 이하(맞벌이 합산소득 25% 경감)·양육자/아동 파주시 거주. 조부모 등 4촌 이내·이웃 월 30시간 이상 돌봄 시 1명 20만·2명 30만·3명 40만(고양시는 미참여). 2026년 기존 신청자도 재신청 필요, 예산 변동 가능.",
    "when": "2027-01-01 10:00 ~ 01-15 18:00",
    "url": "https://m.paju.go.kr/user/www_02_01_09_01/board/BD_board.view.do?seq=20261201095629441&bbsCd=2001&q_ctgCd=1002",
    "added": "2026-12-31"
  },
  {
    "id": "paju-fluoride-2027-02",
    "cat": "파주·고양 육아",
    "region": "파주",
    "status": "오픈예정",
    "title": "파주 · 어린이 무료 불소도포 2월분 예약 (운정보건소 포함)",
    "summary": "5~12세 어린이 무료 불소도포. 운정보건소 이용 가능, 2월분은 1월 15일 오전 10시 선착순 예약 오픈.",
    "when": "2027-01-15 10:00 오픈",
    "url": "https://clinic.paju.go.kr/user/board/BD_board.view.do?seq=20261211143600839&bbsCd=2001&q_ctgCd=1014",
    "added": "2026-12-31"
  },
  {
    "id": "kintex-koreaboardgames-2027",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "마감임박",
    "title": "고양(일산) · 코리아보드게임즈 패밀리 파크 (킨텍스)",
    "summary": "킨텍스 제2전시장 10A홀(킨텍스 공식 일정 확인 완료). 36개월 미만 무료 조건·공식 요금은 예매처 재확인 권장.",
    "when": "2027-01-15 ~ 01-24 (10:00~18:00)",
    "url": "https://www.koreajanchi.com/2026/11/1-15.html",
    "added": "2026-12-31"
  },
  {
    "id": "kintex-mypetfair-2027",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "NEW",
    "title": "고양(일산) · 마이펫페어 일산 무료 사전등록 오픈",
    "summary": "킨텍스 개최. 홈페이지 무료 사전등록 시 무료 입장 가능(반려견 동반 나들이·콘텐츠 소재). [SNS 제보 · 원문 확인 권장]",
    "when": "2027-01-15 ~ 01-17",
    "url": "https://www.facebook.com/mypetfair/posts/pfbid024B2YrmVwHvbeVSc8SRmEPMzwUY5cSFVA2JpDhqLQ1AuUJCwE76krNG5TL1h9Ac3dl",
    "added": "2026-12-31"
  },
  {
    "id": "paju-budget-2027",
    "cat": "파주·고양 육아",
    "region": "파주",
    "status": "",
    "title": "파주시 2027년도 본예산 확정 (돌봄·보육 예산)",
    "summary": "본예산 2조 2,497억원 확정. 아이돌봄 지원 73억, 영유아보육료 753억, 지역사랑상품권 발행 101억 편성.",
    "when": "2026-12-23 발표",
    "url": "https://www.kyeongin.com/article/1777427",
    "added": "2026-12-31"
  },
  {
    "id": "goyang-idokdok-playroom",
    "cat": "파주·고양 육아",
    "region": "고양",
    "status": "",
    "title": "고양시 아이똑똑 고양놀이터 자유놀이실 (무료)",
    "summary": "화정·탄현·관산 무료 실내 놀이실(고양시 거주 미취학 영유아 대상). 1/1 휴무, 1/2 정상 운영.",
    "when": "상시 (화정·탄현 7일 전 01시 오픈)",
    "url": "https://nightingale26.tistory.com/97",
    "added": "2026-12-31"
  },
  {
    "id": "geumchon-play-coaching-2027",
    "cat": "파주·고양 육아",
    "region": "파주",
    "status": "오픈예정",
    "title": "금촌관 놀이코칭 마중물 마음 I·II (1/19·1/26 회차)",
    "summary": "1/12 15:30 대기 1순위 확보. 1/19 회차(정원 각 2명)는 1/5 09:00 오픈, 1/26 회차는 1/12 09:00 오픈(예약 등록 완료).",
    "when": "2027-01-05 09:00 / 2027-01-12 09:00 오픈",
    "url": "https://www.pajuscc.or.kr/s3_4_2/1065",
    "added": "2026-12-31"
  },
  {
    "id": "paju-line3-robot-bus",
    "cat": "일반 파주",
    "region": "파주",
    "status": "NEW",
    "title": "지하철 3호선 파주연장 확정·고시 & 자율주행버스 '파주로' 개통",
    "summary": "3호선 파주연장 등 4개 사업 제5차 국가철도망 구축계획 최종 확정·고시(12/30 발표). 자율주행버스 '파주로' 12/30 운행 시작.",
    "when": "2026-12-30 발표·운행 시작",
    "url": "https://www.paju.go.kr/news/user/board/BD_board.view.do?bbsCd=1023&seq=20261230073722292",
    "added": "2026-12-31"
  },
  {
    "id": "airport-bus-5800",
    "cat": "일반 파주",
    "region": "파주",
    "status": "오픈예정",
    "title": "운정신도시~인천공항 직행 공항버스 5800번 개통",
    "summary": "운정역·운정중앙역·롯데프리미엄아울렛 파주점 경유 인천공항 직행. 20년 만의 신규 노선.",
    "when": "2027-01-01 본격 운행",
    "url": "https://www.mt.co.kr/policy/2026/12/22/2026122210461560483",
    "added": "2026-12-31"
  },
  {
    "id": "unjeong-civil-office",
    "cat": "일반 파주",
    "region": "파주",
    "status": "오픈예정",
    "title": "운정민원출장소 개소",
    "summary": "파주시 경의로 1180 도시관리사업본부 1층. 운정권 행정 민원 접근성 개선.",
    "when": "2027-01-04(월) 업무 개시",
    "url": "https://dong.paju.go.kr/user/plan_news/board/BD_board.view.do?bbsCd=2001&q_ctgCd=1012&seq=20261221180132319",
    "added": "2026-12-31"
  },
  {
    "id": "oasis-valley-ilsan-open",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "오늘마감",
    "title": "오아시스밸리 일산점 신규 오픈 (9,900원 오픈 할인)",
    "summary": "12/23 개장, 700평 규모 실내 테마파크(미어캣·범퍼보트·미디어 어트랙션 23종). 일산 엘로이 3단지 2층, 주차 660대. 오픈 기념 9,900원 할인 오늘까지!",
    "when": "오픈 할인 ~2026-12-31",
    "url": "https://www.seoul.co.kr/news/economy/2026/12/24/20261224500176",
    "added": "2026-12-31"
  },
  {
    "id": "butacat-starfield-unjeong",
    "cat": "신규·박람회·세일",
    "region": "파주",
    "status": "NEW",
    "title": "부타캣 스타필드빌리지운정점 고양이카페 오픈",
    "summary": "힐스테이트 더 운정(스타필드빌리지) 2층 신규 오픈. 평일 오픈행사 10,000원 / 주말 14,900원(2시간 기준).",
    "when": "오픈행사 진행 중",
    "url": "https://daodaodio.tistory.com/71",
    "added": "2026-12-31"
  },
  {
    "id": "goyang-kids-world-winter",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "",
    "title": "고양꽃전시관 상상체험 키즈월드 (2026~27 겨울)",
    "summary": "일산호수공원 3주차장. 대인 21,900원 / 오후권 15,500원 / 24개월 미만 무료(증빙 지참). 양말 필수·주차 1시간 2,000원(최대 5,500원).",
    "when": "2026-12-18~2027-03-07",
    "url": "https://travelcuray.tistory.com/33",
    "added": "2026-12-31"
  },
  {
    "id": "koreaboardgame-family-park",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "",
    "title": "코리아보드게임즈 패밀리 파크 2027 (킨텍스 10A홀)",
    "summary": "보드게임 18개 구역 실내 축제. 36개월 미만 무료. 슈퍼 얼리버드(~1/3) 평일 11,000원 / 주말 14,300원.",
    "when": "2027-01-15~24",
    "url": "https://eventinside.co.kr/article/68",
    "added": "2026-12-31"
  },
  {
    "id": "lotte-paju-pat-mat",
    "cat": "신규·박람회·세일",
    "region": "파주",
    "status": "마감임박",
    "title": "롯데프리미엄아울렛 파주점 패트와 매트 야외 연출",
    "summary": "럭셔리빌 앞 대형 트리·포토존(굿즈 팝업은 12/27 종료). 유모차 대여·수유실·무료 주차 3,500대.",
    "when": "~2027-01-03(일)",
    "url": "https://zeun-e.tistory.com/55",
    "added": "2026-12-31"
  },
  {
    "id": "kintex-mom-baby-expo-56",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "",
    "title": "제56회 킨텍스 맘앤베이비엑스포",
    "summary": "일산 킨텍스 2027 상반기 첫 베이비페어 확정 일정.",
    "when": "2027-02-25~28",
    "url": "https://www.kintex.com",
    "added": "2026-12-31"
  }
];
