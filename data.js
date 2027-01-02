/* 떡국맘 · 파주·고양 육아&핫플 레이더 — 데이터 파일 (매일 오전·오후 갱신)
 * 구조:
 *   window.RADAR_META  = { title, scope, updatedAt(ISO 8601), today("YYYY-MM-DD"), schedule }
 *   window.RADAR_ITEMS = [ { id, cat, region, status, title, summary, when, url, added } ... ]
 *   - id     : 영문 소문자·숫자·하이픈. 방문자 브라우저의 localStorage 키 pgr_save_<id>에 쓰이므로
 *              한 번 정한 id는 유지한다(같은 소식이면 같은 id).
 *   범위: 파주·고양·일산 근방 + 정부·전국 공통 정책. 서울(성수·예술의전당 등) 핫플은 넣지 않는다.
 *   - cat    : "정부·전국" | "파주·고양 육아" | "일반 파주" | "신규·박람회·세일" | "파주·일산 핫플"
 *   - region : "파주" | "고양" | "김포" | "경기" | "전국" (검색에 쓰임)
 *   - status : "NEW" | "오늘마감" | "마감임박" | "오픈예정" | "얼리버드" | ""  (NEW는 오늘 새로 올라온 소식)
 *   - summary: 별표(**), 마크다운 금지. 한두 문장 핵심 요약.
 *   - added  : 이 레이더에 올린 날짜 "YYYY-MM-DD"
 */
window.RADAR_META = {
  "title": "파주·고양·핫플 레이더",
  "updatedAt": "2027-01-02T17:15:00+09:00",
  "today": "2027-01-02",
  "schedule": "매일 08:00 · 17:00 자동 갱신",
  "scope": "파주·고양·일산 근방 핫플·육아·정책 소식"
};

window.RADAR_ITEMS = [
  {
    "id": "gov-iddolbom-2027",
    "cat": "정부·전국",
    "region": "전국",
    "status": "NEW",
    "title": "2027년 아이돌봄서비스 개편 (초등 지원율 85%·시간당 13,430원)",
    "summary": "2027년 1월 1일부터 6~12세 정부지원 비율이 5~10%p 올라 미취학 아동과 같아집니다(기준 중위소득 75% 이하 85%, 120% 이하 60%, 150% 이하 30%, 250% 이하 15%). 시간제 기본형 이용요금은 시간당 12,790원에서 13,430원(5%↑), 종합형은 17,450원. 정부지원 대상 판정도 건강보험료 기준에서 소득·재산 38개 항목 조사 방식으로 바뀝니다(기존 이용 가구는 1월 재판정 전까지 종전 기준 적용).",
    "when": "2027.01.01 시행",
    "url": "https://www.mogef.go.kr/nw/rpd/nw_rpd_s001d.do?bbtSn=711629&mid=news405",
    "added": "2027-01-02"
  },
  {
    "id": "gov-2027-food-voucher",
    "cat": "정부·전국",
    "region": "전국",
    "status": "NEW",
    "title": "2027년 농식품 바우처 신청 (1/1 사용 시작·지원 단가 25%↑)",
    "summary": "생계급여 수급 가구 중 임산부·영유아·아동·청년이 있는 가구가 대상입니다. 신청 2026.12.21~2027.12.10, 농식품바우처 누리집·주소지 행정복지센터·ARS(1551-0857). 1인 가구 월 5만원·4인 가구 월 12만5천원으로 25% 올랐고 국산 수산물이 구매 품목에 추가됩니다. 2026년 이용 가구는 12/22 기준 자격을 충족하면 별도 신청 없이 자동 충전됩니다.",
    "when": "2026.12.21 ~ 2027.12.10 신청 (2027.01.01 사용 시작)",
    "url": "https://www.ibabynews.com/news/articleView.html?idxno=158630",
    "added": "2027-01-02"
  },
  {
    "id": "goyang-janghang-daycare-2027",
    "cat": "파주·고양 육아",
    "region": "고양",
    "status": "마감임박",
    "title": "고양시립장항어린이집(장항B1) 원아 모집 — 1/3 18시 마감",
    "summary": "2027년 2월 1일 개원 예정인 장항동 한강풍경채 어바니티 단지 내 신규 시립 어린이집(정원 70명: 0세 8·1세 15·2세 21·3세 15·4세 11). 신청은 2027.1.3(일) 18시까지 아이사랑(childcare.go.kr) 입소대기 신청, 입주민 자녀 70% 우선(단지 주소 등본 필요).",
    "when": "2027.01.03(일) 18:00 마감 (개원 2027.02.01 예정)",
    "url": "https://www.echild.or.kr/board/view.asp?BoardID=0006&sn=15628",
    "added": "2027-01-02"
  },
  {
    "id": "goyang-dreamdoctor-kintex-2027",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "NEW",
    "title": "현대백화점 킨텍스점 드림닥터 의사 직업체험 (1/2~1/17)",
    "summary": "9층 문화홀에서 매일 10:30~19:00(수업 11:00~18:30) 운영. 대상 만 4~10세(만 4세 미만 참여 불가), 수술실·산부인과·약국·정형외과·피부과·응급의학과 6개 진료과 중 골라 체험하고 이름이 새겨진 면허증을 받습니다. 1과목 체험권 7,000원부터, 보호자 무료 동반, 네이버 예약(문의 010-8919-6181).",
    "when": "2027.01.02 ~ 01.17 (매일)",
    "url": "https://dreamdoctor.co.kr",
    "added": "2027-01-02"
  },
  {
    "id": "kintex-cafe-dessert-fair-2027",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "NEW",
    "title": "2027 카페디저트페어(카디페) 킨텍스 (1/21~1/24)",
    "summary": "킨텍스에서 10:00~18:00(1/24은 17:00까지) 열리는 커피·디저트 박람회. 1월 20일까지 공식 홈페이지 사전등록을 마치면 무료, 현장 일반 등록은 15,000원. 13세 이하(초등학생)는 무료 입장입니다.",
    "when": "2027.01.21 ~ 01.24",
    "url": "https://www.cafedessertfair.com/page/page4",
    "added": "2027-01-02"
  },
  {
    "id": "paju-soekkolmaeul-winter-2027",
    "cat": "파주·일산 핫플",
    "region": "파주",
    "status": "NEW",
    "title": "파주 쇠꼴마을 겨울 눈썰매·얼음썰매·빙어 낚시 [SNS 제보]",
    "summary": "법원읍 술이홀로1333번길 164. 눈썰매·얼음썰매와 빙어 뜰채 잡기 체험을 함께 즐기는 겨울 체험장입니다. SNS 기준 매일 09:00~17:00, 눈썰매장 이용권 1인 12,000원·빙어 뜰채 체험 5,000원(공식 관광정보는 10:00~17:00·11,000원으로 표기돼 자료마다 다름). 연중무휴·무료 주차, 방문 전 031-959-0123으로 운영·요금 확인 권장. [SNS 제보 · 원문 확인 권장]",
    "when": "2026~2027 겨울 시즌 (매일 운영)",
    "url": "https://www.xn--3r0bq4rtpg1wf0mcu7y.com/programwinter",
    "added": "2027-01-02"
  },
  {
    "id": "goyang-saltlayer-bakery-2027",
    "cat": "파주·일산 핫플",
    "region": "고양",
    "status": "NEW",
    "title": "일산 밤리단길 소금빵 '소금결' 1/1 오픈 [SNS 제보]",
    "summary": "정발산동 1131(산두로 229번길 39), 일산 밤리단길에서 2027년 1월 1일 문을 연 소금빵 전문점. 토·일 10:00~20:00 주말만 운영하고 월~금은 휴무입니다. 방문 전 인스타그램·스레드 공지로 영업 여부 확인 권장. [SNS 제보 · 원문 확인 권장]",
    "when": "2027-01-01 오픈 (토·일 10:00~20:00, 월~금 휴무)",
    "url": "https://www.threads.com/@salt.layer",
    "added": "2027-01-02"
  },
  {
    "id": "paju-pay-limit-2027",
    "cat": "일반 파주",
    "region": "파주",
    "status": "NEW",
    "title": "파주페이 월 충전한도 조정 (1/1부터 평달 50만·명절 70만원)",
    "summary": "2027년 1월 1일부터 파주페이 월 충전한도가 평달 70만원→50만원, 명절·가정의 달(2·5·9월) 100만원→70만원으로 조정됩니다. 10% 충전 혜택은 그대로라 평달 최대 5만원, 명절·가정의 달 최대 7만원 혜택을 받습니다. 1인 보유 한도 200만원과 가맹점 사용처는 그대로입니다.",
    "when": "2027.01.01 시행",
    "url": "https://www.newsis.com/view/NISX20261216_0003911703",
    "added": "2027-01-02"
  },
  {
    "id": "gov-2027-jan21-auto-child-benefits",
    "cat": "정부·전국",
    "region": "전국",
    "status": "NEW",
    "title": "아동수당·부모급여·첫만남이용권 신청 절차 폐지 (1/21 시행)",
    "summary": "2027년 1월 21일 이후 출생아부터는 별도 신청서를 내지 않아도 지자체가 계좌 확인 등을 거쳐 지급 절차를 시작하고, 아동수당은 출생한 달부터 지급됩니다. 1월 20일 이전 출생아는 기존처럼 출생일 포함 60일 안에 복지로·주민센터로 직접 신청해야 합니다(첫만남이용권 미신청 2년 이내 아동 경과조치 적용, 세부 시행령 공포 여부 확인 필요).",
    "when": "2027.01.21 시행 (1/20 이전 출생아는 60일 내 신청)",
    "url": "https://www.law.go.kr/LSW/lsRvsDocInfoR.do?chrClsCd=010202&lsiSeq=291247",
    "added": "2027-01-02"
  },
  {
    "id": "goyang-hyundai-kintex-cashmere-house-popup",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "NEW",
    "title": "현대백화점 킨텍스점 캐시미어 하우스 팝업스토어",
    "summary": "고양 일산서구 현대백화점 킨텍스점 2층 에스컬레이터 하행선 앞 행사장에서 예약 없이 방문 가능한 캐시미어 풀오버·카디건 팝업스토어가 운영 중입니다.",
    "when": "2026.12.31 ~ 2027.01.21",
    "url": "https://newsroom.stockplus.com/news/16730620",
    "added": "2027-01-02"
  },
  {
    "id": "gimpo-2027-birth-support",
    "cat": "정부·전국",
    "region": "김포",
    "status": "NEW",
    "title": "김포시 2027 출산·양육 지원 확대 (첫째아 50만원·산후조리비 신설)",
    "summary": "인접 김포시는 2027년 1월 1일 이후 출생아부터 첫째아 출산축하금 50만원(둘째 이상 100만원)과 시 자체 산후조리비 50만원(김포페이)을 신설하고, 추적검사 요망 영유아까지 발달 정밀검사비 최대 20만원을 지원합니다(김포시 180일 이상 거주 요건).",
    "when": "2027.01.01 출생아부터 적용",
    "url": "https://gimpo.go.kr/news/selectBbsNttView.do?bbsNo=466&key=9377&nttNo=1041467&pageIndex=1&pageUnit=10&searchCnd=all",
    "added": "2027-01-02"
  },
  {
    "id": "paju-night-pediatric-2027",
    "cat": "파주·고양 육아",
    "region": "파주",
    "status": "NEW",
    "title": "2027 파주시 공공심야어린이병원 지정: 맘소아청소년과 의원(문산)",
    "summary": "파주보건소(12/31) 공식 공고로 2027년 1월 1일~12월 31일 공공심야어린이병원에 문산읍 방촌로 1729 '맘소아청소년과 의원' 지정. 평일 야간 및 토·일·공휴일 소아 경증 외래진료 가능. 문의 파주보건소 의약관리팀 031-940-5571.",
    "when": "2027.01.01 ~ 12.31",
    "url": "https://clinic.paju.go.kr/user/board/BD_board.view.do?bbsCd=2001&q_ctgCd=1014&seq=20261231100852717",
    "added": "2027-01-01"
  },
  {
    "id": "gov-2027-july-retroactive-child",
    "cat": "정부·전국",
    "region": "전국",
    "status": "NEW",
    "title": "복지부 장관 신년사: 아이맞이지원금·아동기본수당 7월 시행·1월생 소급 예고",
    "summary": "정은경 보건복지부 장관이 12/31 신년사에서 2027년 7월부터 아동기본수당과 아이맞이지원금을 본격 시행하고 1월 이후 출생아까지 소급 지원하겠다고 밝힘. 근거법안(아동수당법 개정안) 국회 본회의 통과 여부 후속 확인 필요.",
    "when": "2027.07 시행 예고 (1월생 소급)",
    "url": "https://www.ibabynews.com/news/articleView.html?idxno=159333",
    "added": "2027-01-01"
  },
  {
    "id": "paju-beoltoon-unjeong-open",
    "cat": "파주·일산 핫플",
    "region": "파주",
    "status": "NEW",
    "title": "벌툰 파리지앵 파주운정역점 신규 오픈 [SNS 제보]",
    "summary": "공식 스레드 계정(12/15) 기준 파주시 와석순환로515번길 91 프라임타워 3층(운정역 1번 출구 530m) 오픈. 주차 3시간 무료 지원, 영수증 리뷰 시 구슬아이스크림·소떡소떡 증정 안내(이벤트 유지 여부 방문 전 확인 권장).",
    "when": "상시 운영 (오픈 공지 12/15)",
    "url": "https://www.threads.com/@beoltoon_official",
    "added": "2027-01-01"
  },
  {
    "id": "paju-shinsegae-outer-super-month-2027",
    "cat": "신규·박람회·세일",
    "region": "파주",
    "status": "NEW",
    "title": "파주 신세계 아울렛 '아우터 슈퍼 먼스' & 양 조각 33점·야간조명",
    "summary": "2027.01.01~01.31 스포츠·아웃도어·프리미엄 아우터 대상 삼성카드 60만/100만원 결제 시 신세계상품권 2만/3만원 증정. 센트럴스퀘어 구하우스 미술관 협업 양 조각 33점 전시와 혹등고래·산타 야간조명(~1/31)도 함께 운영. 주차 무료(2층 애슐리퀸즈 36개월 미만 무료).",
    "when": "2027.01.01 ~ 01.31",
    "url": "https://www.shinsegaegroupnewsroom.com/shinsegae-simon-new-year-luxury-outlet-shopping/",
    "added": "2027-01-01"
  },
  {
    "id": "gov-2027-jan1-child-allowance-live",
    "cat": "정부·전국",
    "region": "전국",
    "status": "NEW",
    "title": "오늘(1/1) 시행 확정: 아동수당 10세 미만·출산크레딧 15개월 (+ 아이맞이지원금 계류 주의)",
    "summary": "2027-01-01부터 아동수당 만 10세 미만 확대(수도권 월 10만원), 국민연금 출산크레딧 둘째 15개월, 기준중위소득 6.70% 인상이 시행됨. 다만 아이맞이지원금·아동기본수당은 근거법(아동수당법 개정안)이 아직 국회 계류 중(임시국회 1/8 회기까지)이라 본회의 통과 여부 확인 필요.",
    "when": "2027.01.01 시행 (개정안 1/8까지)",
    "url": "https://www.ibabynews.com/news/articleView.html?idxno=159345",
    "added": "2027-01-01"
  },
  {
    "id": "gimpo-kidsthewave-space",
    "cat": "신규·박람회·세일",
    "region": "김포",
    "status": "NEW",
    "sns": true,
    "title": "키즈더웨이브 김포점 — 우주여행 테마 체험형 키즈카페 [SNS 제보]",
    "summary": "미술놀이+흙놀이 체험형 키즈카페(우주여행 테마·꼬마 우주비행사·야광 미술놀이). 37개월 이상 50분 분리수업 가능(24~36개월 위드맘). 주소: 경기 김포시 태장로 784 한강블루타워 4층(0507-1391-7098). 화~일 10:00~19:00(월 휴무). ※ SNS 제보 · 맘맘 안내에 상호 변경/임시휴업 표기가 혼재해 방문 전 실제 운영 여부 전화 확인 권장.",
    "when": "화~일 10:00~19:00 (월 휴무)",
    "url": "https://mom-mom.net/travel/places/67cfc5aa17815099db929e8f",
    "added": "2027-01-01"
  },
  {
    "id": "paju-walk-challenge-2027",
    "cat": "일반 파주",
    "region": "파주",
    "status": "오픈예정",
    "title": "파주시 · 2027 새해 걷기 도전 '경기지역화폐' 앱 통합",
    "summary": "파주시 12/28 공식 보도자료. 2027년 새해부터 파주시 걷기 챌린지를 경기지역화폐 앱 하나로 간편하게 참여·적립 가능.",
    "when": "2027년 1월 시행",
    "url": "https://www.paju.go.kr/user/board/BD_board.view.do?bbsCd=1023&seq=20261228084606103",
    "added": "2026-12-31"
  },
  {
    "id": "ilsan-onemount-prendino-sale",
    "cat": "신규·박람회·세일",
    "region": "고양",
    "status": "NEW",
    "title": "일산 원마운트 프렌디노 공룡 어린이키즈파크 20% 할인",
    "summary": "일산서구 한류월드로 300, 원마운트 3층 체험형 공룡 키즈파크. 정상가 10,000원 → 온라인 할인가 8,000원~(20% 할인, 당일 사용 가능).",
    "when": "판매·유효 ~2027-01-31",
    "url": "https://tourvis.com/activity/product/PRD3016741117",
    "added": "2026-12-31"
  },
  {
    "id": "gov-daycare-fee-2027",
    "cat": "정부·정책",
    "region": "전국",
    "status": "NEW",
    "title": "2027년 보육료 단가 6% 인상 확정 & 3세반 무상보육",
    "summary": "교육부 12/30 「2027년도 보육사업안내」 확정: 0세반 619,000원·1세반 546,000원·2세반 452,000원(6%↑), 2027년 3월 신학기 3세반 무상보육(월 35만원). 참고로 아동수당법 개정안은 12/31 현재 본회의 표결 전.",
    "when": "2027년 확정 (3세반 3월~)",
    "url": "https://dangdanginfo.tistory.com/33",
    "added": "2026-12-31"
  },
  {
    "id": "paju-dad-leave-bonus",
    "cat": "정부·정책",
    "region": "파주",
    "status": "",
    "title": "파주시 · 아빠 육아휴직 장려금 (최대 90만원)",
    "summary": "파주 1년 이상 거주·2026.1.1 이후 육아휴직 남성 대상 월 30만원×최대 3개월(90만원) 현금 지급. 6+6 특례기간 제외, 정부24 온라인 신청.",
    "when": "매월 15일까지 접수",
    "url": "https://www.pajuilbo.com/news_view.jsp?ncd=37872",
    "added": "2026-12-31"
  },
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
    "id": "paju-unjeong-spa-2026",
    "cat": "파주·일산 핫플",
    "region": "파주",
    "status": "NEW",
    "sns": true,
    "title": "파주(운정) · 운정스파 24시 대형 찜질방 오픈",
    "summary": "해오름마을(해올1길 28), 3층 중앙 홀 어린이 놀이방 보유. 주간 대인 12,000원·소인(12개월~7세) 7,000원, 야간 13,000원·8,000원. [SNS 제보 · 원문 확인 권장]",
    "when": "2026-12-22 오픈",
    "url": "https://cafe.daangn.com/paju-geumchon-u/posts/%EC%A0%95%EB%B3%B4-12%EC%9B%94-22%EC%9D%BC-%EC%98%A4%ED%94%88-%ED%95%B4%EC%98%A4%EB%A6%84%EB%A7%88%EC%9D%84-%EC%9A%B4%EC%A0%95-%EC%8A%A4%ED%8C%8C-24%EC%8B%9C-%EB%8C%80%ED%98%95-%EC%B0%9C%EC%A7%88%EB%B0%A9-%EC%A0%95%EB%A6%AC-A3omq73A",
    "added": "2026-12-31"
  },
  {
    "id": "paju-chorigol-sled-2026",
    "cat": "신규·박람회·세일",
    "region": "파주",
    "status": "NEW",
    "sns": true,
    "title": "파주(법원읍) · 눈 내리는 초리골 눈썰매장 개장",
    "summary": "초리골길 284-16, 10:00~17:00. 현장 중학생 이상 15,000원·12개월~초등 12,000원(온라인 예매 11,900·10,500원). 날씨별 휴장·영아 탑승 가능 여부 문의 권장. [SNS 제보 · 원문 확인 권장]",
    "when": "2026-12-18 ~ 2027-02-14",
    "url": "https://www.wherewego.co.kr/%EC%84%9C%EC%9A%B8-%EA%B7%BC%EA%B5%90-%EB%88%88%EC%8D%B0%EB%A7%A4%EC%9E%A5/",
    "added": "2026-12-31"
  },
  {
    "id": "paju-mounfully-cafe-2026",
    "cat": "파주·일산 핫플",
    "region": "파주",
    "status": "",
    "sns": true,
    "title": "파주(서패동) · 마운풀리 대형 카페 (유모차·아기 편의)",
    "summary": "유아의자·기저귀 교환대·엘리베이터·4층 루프탑 정원·전용 주차장 갖춘 로스터리 베이커리 대형 카페(10:00~21:00). [SNS 제보 · 원문 확인 권장]",
    "when": "상시 (10:00~21:00)",
    "url": "https://www.youtube.com/watch?v=cQhqFguV_Zw",
    "added": "2026-12-31"
  },
  {
    "id": "paju-strawberry-farms-2026",
    "cat": "파주·일산 핫플",
    "region": "파주",
    "status": "",
    "sns": true,
    "title": "파주 · 딸기 체험 농장 3곳 (월롱딸기·파주딸기드림팜·솜솜딸기)",
    "summary": "월롱딸기(월롱면)는 36개월 이내 영유아 무료입장(딸기팩 별도). 2026~27 시즌 예약 오픈일은 각 농장 인스타·네이버 예약 확인 권장. [SNS 제보 · 원문 확인 권장]",
    "when": "시즌 운영일 확인 필요",
    "url": "https://www.kkday.com/ko/product/115912",
    "added": "2026-12-31"
  },
  {
    "id": "goyang-daini-strawberry-2026",
    "cat": "파주·일산 핫플",
    "region": "고양",
    "status": "",
    "sns": true,
    "title": "고양(일산서구 구산동) · 다인이네 딸기체험농장 (실내)",
    "summary": "별도 체험비 없이 수확 무게로 계산하는 실내 하우스 예약제 농장. 이번 시즌 운영·가격 공지 확인 권장. [SNS 제보 · 원문 확인 권장]",
    "when": "시즌 운영일 확인 필요",
    "url": "https://www.mygoyang.com/news/articleView.html?idxno=71699",
    "added": "2026-12-31"
  },
  {
    "id": "gyeonggi-2027-childcare-changes",
    "cat": "정부·정책",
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
    "cat": "정부·정책",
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
    "cat": "정부·정책",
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
    "cat": "정부·정책",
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
    "cat": "정부·정책",
    "region": "파주",
    "status": "오픈예정",
    "title": "파주 · 어린이 무료 불소도포 2월분 예약 (운정보건소 포함)",
    "summary": "5~12세 어린이 무료 불소도포. 운정보건소 이용 가능, 2월분은 1월 15일 오전 10시 선착순 예약 오픈.",
    "when": "2027-01-15 10:00 오픈",
    "url": "https://clinic.paju.go.kr/user/board/BD_board.view.do?seq=20261211143600839&bbsCd=2001&q_ctgCd=1014",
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
    "cat": "정부·정책",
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
