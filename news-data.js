/* ============================================================================
   news-data.js — 글로리아글로리 작가 홈 소식 데이터
   ----------------------------------------------------------------------------
   새 소식은 배열 맨 위에 한 항목씩 추가하면 됩니다. (화면은 날짜 최신순 자동 정렬)
   항목 형식:
     {
       id: "2026-12-31-example",          // 고유 id (URL 뒤 #id 로 바로 열기)
       date: "2026-12-31",                // YYYY-MM-DD
       category: "music" | "book" | "notice",
       title: "제목",
       summary: "한두 줄 요약",
       body: ["첫 문단", "둘째 문단"],
       links: [{ label: "보기", url: "https://..." }],  // 선택
       image: "images/cover.jpg",          // 선택 — 카드 썸네일 + 상세 대표 이미지
       imageAlt: "이미지 설명",             // 선택 — image 를 넣으면 함께 적기
       imageCaption: "표지",               // 선택 — 상세 이미지 아래 짧은 설명
       images: [                           // 선택 — 상세에 여러 장을 나란히 (카드에는 image 두 장이 나란히)
         { src: "images/a.jpg", alt: "설명", caption: "첫째 표지" },
         { src: "images/b.jpg", alt: "설명", caption: "둘째 표지" }
       ],
       homeUrl: "stickers.html"            // 선택 — 있으면 작가 홈 '최근 소식' 카드가 이 주소로 바로 연결
     }
   카테고리: music = 음원 · book = 웹소설·출판 · notice = 비하인드·공지
   ========================================================================== */
window.GLORIA_NEWS_META = {
  updated: "2027-01-01",
  categories: [
    { id: "all", label: "전체" },
    { id: "music", label: "음원" },
    { id: "book", label: "웹소설·출판" },
    { id: "notice", label: "비하인드·공지" }
  ]
};

window.GLORIA_NEWS = [
  {
    id: "2027-01-01-upaper-cheese-thief-sale",
    date: "2027-01-01",
    category: "book",
    title: "📚 《치즈도둑을 찾습니다》 유페이퍼 전자책, 정식 판매 개시 — 2,000원 소장판",
    summary: "새해 첫날, 《치즈도둑을 찾습니다》 소장판 전자책이 유페이퍼에서 판매를 시작했습니다. 본편 5화 완결 + 스페셜 외전 3부 + 컬러 삽화 9장 + 정규 1집 열 곡 OST 가사, 2,000원.",
    image: "images/upaper-cheese-thief-cover.jpg",
    imageAlt: "《치즈도둑을 찾습니다》 유페이퍼 전자책 표지 — 배달 봉투를 든 두 사람이 복도에서 마주친 수채화",
    imageCaption: "《치즈도둑을 찾습니다》 유페이퍼 전자책 표지 · ISBN 979-11-444-6789-7",
    body: [
      "2027년 1월 1일, 《치즈도둑을 찾습니다》 소장판 전자책이 유페이퍼에서 정식 판매를 시작했습니다. 유페이퍼 승인이 완료되면서 판매 페이지가 열렸고, 2,000원에 소장할 수 있습니다.",
      "본편 5화 완결에 스페셜 외전 3부(도재현·한보람·떡볶이집 사장 시점)를 한 권에 담았습니다. 컬러 삽화 9장과 정규 1집 열 곡의 공식 OST 가사도 함께 실렸습니다. EPUB 스트리밍 1.5MB입니다.",
      "제목은 《치즈도둑을 찾습니다》, 부제는 ‘글로리아글로리 공식 OST 원작 로맨틱 코미디 단편’, 저자는 글로리아글로리(GloriaGlory), 출판사는 유페이퍼, ISBN은 979-11-444-6789-7입니다. 유페이퍼 페이지의 출판일 표기는 2027년 1월 6일이며, 미리보기와 목차 13개를 판매 페이지에서 볼 수 있습니다.",
      "표지와 본문 삽화는 AI 도구의 도움을 받아 제작했습니다."
    ],
    links: [
      { label: "📚 유페이퍼에서 보기 · 2,000원", url: "https://gloriaglorystory.upaper.kr/content/1236017" },
      { label: "글로리아글로리 유페이퍼 채널", url: "https://gloriaglorystory.upaper.kr" }
    ]
  },
  {
    id: "2026-12-31-sticker-vol2-thursday",
    date: "2026-12-31",
    category: "notice",
    title: "🎁 해든마을 스티커 2탄 첫 목요방출 — 《저기, 그 곰돌이는 제 오른쪽 발입니다》 6종 공개",
    summary: "매주 목요일 스티커 방출의 첫 회차! 《저기, 그 곰돌이는 제 오른쪽 발입니다》 명대사 4종과 《목줄》·《동대표》 한 줄 2종, 모두 6종을 무료로 받아 가세요. (개인 소장·다꾸·굿노트 무료 / 상업적 재배포 금지)",
    image: "stickers/vol2/20-laundry-together.jpg",
    imageAlt: "《저기, 그 곰돌이는 제 오른쪽 발입니다》 명대사 스티커 — '이제 빨래 따로 돌리지 말고 같이 돌릴까요?'와 곰돌이 양말",
    imageCaption: "2탄 대표 스티커 — 《저기, 그 곰돌이는 제 오른쪽 발입니다》",
    homeUrl: "stickers.html",
    body: [
      "작가 홈 ‘해든마을 무료 스티커 다운로드실’에 2탄이 올라왔습니다. 2026년 마지막 목요일(12월 31일) 첫 방출은 《저기, 그 곰돌이는 제 오른쪽 발입니다》의 명대사 4종 — ‘이제 빨래 따로 돌리지 말고 같이 돌릴까요?’, ‘저기, 그 곰돌이는 제 오른쪽 발입니다’, 2호점 편의 ‘하은 씨가 쓰면 우리 문장이 되니까요.’와 가로형 2호점 편 — 과 《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》·《밤 열한 시, 동대표님의 은밀한 츄르》의 한 줄까지, 모두 6종입니다.",
      "한 장씩 저장하거나 ‘2탄 6종 한 번에 받기 (ZIP)’로 묶음 파일을 내려 받으세요. 개인 소장, 다꾸, 굿노트 꾸미기, 휴대폰 꾸미기, 개인 인쇄용으로 자유롭게 쓰실 수 있고, 상업적 재배포·재판매는 금지입니다. 삽화는 AI 도구의 도움을 받아 제작했으며, 스티커에는 © GloriaGlory · 해든마을 표기를 담았습니다.",
      "이제까지 1탄 19종 + 2탄 6종 = 25종이 공개됐고, 남은 18종은 3탄부터 매주 목요일 한 묶음씩 차례로 열립니다."
    ],
    links: [
      { label: "스티커 받으러 가기", url: "stickers.html" }
    ]
  },
  {
    id: "2026-12-31-haedeun-calendar-2027",
    date: "2026-12-31",
    category: "notice",
    title: "📅 2027 해든마을 달력, 무료 PDF 나눔 — 열네 작품의 주인공과 보내는 열두 달",
    summary: "표지·열두 달·뒷면까지 14쪽의 《2027 해든마을 달력》을 PDF로 무료 배포합니다. 달마다 해든마을 작품의 주인공이 한 편씩. (개인 소장·인쇄용 무료 / 무단 재배포·상업적 이용 금지)",
    image: "images/calendar-2027-cover.jpg",
    imageAlt: "《2027 해든마을 달력》 표지 — ‘해든마을 달력 2027’ 문구와 수채화 세 장",
    imageCaption: "《2027 해든마을 달력》 표지",
    homeUrl: "#haedeun-calendar",
    body: [
      "작가 홈 놀이·체험 구역에 《2027 해든마을 달력》 무료 PDF 배너가 걸렸습니다. ‘달력 PDF 받기 ↓’ 버튼을 누르면 새 탭에서 PDF가 열립니다.",
      "1월 《옆집 남자는 물을 매일 준다》부터 12월 《계약서에는 사랑이 없습니다》까지, 달마다 다른 작품의 수채화 한 장과 그 달의 문장을 담았습니다. 뒷면에는 열네 작품의 주인공들을 한눈에 볼 수 있는 차례가 있습니다. 십이월 십팔일은 해든마을의 기념일입니다.",
      "개인 소장·인쇄용으로는 자유롭게 쓰실 수 있습니다. 그림과 글의 무단 복제·재배포·상업적 이용은 금지합니다. 삽화는 AI 도구의 도움을 받아 제작했습니다.",
      "기획·원작: 글로리아글로리 (GloriaGlory) · gloriaglory-story.github.io"
    ],
    links: [
      { label: "📅 2027 해든마을 달력 PDF 받기", url: "https://gloriaglory-story.github.io/downloads/2027-haedeun-calendar.pdf" }
    ]
  },
  {
    id: "2026-12-31-haedeun-ai-quiz",
    date: "2026-12-31",
    category: "notice",
    title: "🧩 해든마을 AI 퀴즈 오픈 — 고르기만 하면 AI가 그 자리에서 새 문제를 만들어 드려요",
    summary: "작가 홈 놀이·체험 구역에 《해든마을 AI 퀴즈》 직통 카드가 문을 열었습니다. 해든마을 작품 설정·클리셰·장르 탐험까지, 고르기만 하면 AI가 새 문제를 만들어 드려요. (Muse 새 탭에서 열림)",
    body: [
      "작가 홈 놀이·체험 구역에 《해든마을 AI 퀴즈》 카드가 문을 열었습니다. 카드의 ‘퀴즈 풀러 가기 ↗’ 버튼을 누르면 Muse 새 탭에서 퀴즈가 열립니다.",
      "해든마을 작품 설정·클리셰·장르 탐험까지, 고르기만 하면 AI가 그 자리에서 새 문제를 만들어 드려요. 한 문제씩 골라 풀며 해든마을 이야기 속으로 들어가 보세요.",
      "AI 도구(Muse)를 활용해 실시간으로 문제를 생성하는 퀴즈예요.",
      "기획·원작: 글로리아글로리 (GloriaGlory)"
    ],
    links: [
      { label: "🧩 퀴즈 풀러 가기 (Muse)", url: "https://muse.ai/s/websoseol-kwijeu-munje-xxz6xjxmfoxixrhj/wxW2fbZ4NzKd4FqQVEMZ-Bj5OgMqhJ56NP32tq-yGww" }
    ]
  },
  {
    id: "2026-12-31-tangleash-3-platforms",
    date: "2026-12-31",
    category: "music",
    title: "🌍 《Tangleash》 Spotify · Apple Music · YouTube Music, 전 세계 3대 플랫폼 동시 출시!",
    summary: "글로리아글로리(GloriaGlory)의 영어 EP 《Tangleash》 6곡이 전 세계 3대 음원 플랫폼 Spotify · Apple Music · YouTube Music에 나란히 공개됐습니다. 작사 Eunhye Lim · 프로듀서 / 총괄 프로듀서(EP) GloriaGlory.",
    image: "images/tangleash-billboard.jpg",
    imageAlt: "《Tangleash》 3대 플랫폼 출시 전광판 — 수채화 표지와 Spotify · Apple Music · YouTube 로고, NEW RELEASE · NOW AVAILABLE 문구",
    imageCaption: "《Tangleash》 Spotify · Apple Music · YouTube Music 출시 전광판",
    body: [
      "글로리아글로리(GloriaGlory)의 영어 EP 《Tangleash》 6곡이 이제 전 세계 3대 음원 플랫폼 — Spotify · Apple Music · YouTube Music에서 모두 들을 수 있습니다. 12월 29일 정식 발매와 함께 세 플랫폼에 나란히 공개됐고, 어느 나라에서든 같은 앨범을 만나실 수 있습니다.",
      "《Tangleash》는 01 Walking Together · 02 Why Am I Trembling · 03 Red Ears · 04 Kkami and Mandu · 05 Doberman Kkami · 06 Bichon Mandu까지 6곡(약 14분 45초)입니다. 《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》의 도베르만 까미와 비숑 만두 이야기를 영어 노래로 담았고, UPC는 722264647400입니다.",
      "크레딧 — 작사: Eunhye Lim · 프로듀서 / 총괄 프로듀서(EP): GloriaGlory. YouTube에는 작사·프로듀서 크레딧 칸이 따로 표시되지 않아, 작가 홈 소식에 크레딧을 분명히 남겨 둡니다.",
      "한국어 싱글 《탱글리시》 3곡(01 만두 · 02 까미와 만두 · 03 Red Ears (군고구마 ver.))도 Spotify와 Apple Music에서 함께 만나실 수 있습니다.",
      "기획·원작: 글로리아 / 음악(Suno AI)·삽화·영상은 AI 도구의 도움을 받아 제작했습니다.",
      "Music generated with Suno AI / Lyrics & Concept by 글로리아"
    ],
    links: [
      { label: "🎧 Spotify — 《Tangleash》 듣기", url: "https://open.spotify.com/album/3U0PqDA5D8ULVUDJ0d9qcZ" },
      { label: "🎵 Apple Music — 《Tangleash》 듣기", url: "https://music.apple.com/kr/album/tangleash-ep/6853844086" },
      { label: "▶ YouTube Music — 《Tangleash》 듣기", url: "https://music.youtube.com/playlist?list=OLAK5uy_nYRIqSmruHXREKxDqRrNfwOi_aDUFZsNQ" },
      { label: "《Tangleash》 YouTube 재생목록", url: "https://www.youtube.com/playlist?list=OLAK5uy_nYRIqSmruHXREKxDqRrNfwOi_aDUFZsNQ" },
      { label: "🎧 Spotify — 《탱글리시》 듣기", url: "https://open.spotify.com/album/2ZX4bhYr33A3zhXdVdOcof" },
      { label: "🎵 Apple Music — 《탱글리시》 듣기", url: "https://music.apple.com/kr/album/%ED%83%B1%EA%B8%80%EB%A6%AC%EC%8B%9C-single/6853912688" },
      { label: "▶ YouTube Music — 《탱글리시》 듣기", url: "https://music.youtube.com/playlist?list=OLAK5uy_mKU28tskHIi85eN_pealjkPxTV6B3kMx0" },
      { label: "GloriaGlory ♪ 공식 유튜브 채널", url: "https://www.youtube.com/@gloriaglory-story" }
    ]
  },
  {
    id: "2026-12-30-tangleash-tanglish-youtube",
    date: "2026-12-30",
    category: "music",
    title: "🎵 《Tangleash》 영어 EP 6곡 · 《탱글리시》 한국어 싱글 3곡, 유튜브 뮤직에 공개!",
    summary: "12월 30일, 《목줄》 세계관의 영어 EP 《Tangleash》 6곡과 한국어 싱글 《탱글리시》 3곡이 GloriaGlory 명의로 유튜브·유튜브 뮤직에 나란히 공개됐습니다.",
    image: "images/album-tangleash.jpg",
    imageAlt: "《Tangleash》 앨범 표지 — 하늘색 리드줄로 이어진 두 사람과 배를 드러내 누운 도베르만 까미, 노란 병아리 후드의 비숑 만두",
    images: [
      { src: "images/album-tangleash.jpg", alt: "《Tangleash》 앨범 표지 — 하늘색 리드줄로 이어진 두 사람과 배를 드러내 누운 도베르만 까미, 노란 병아리 후드의 비숑 만두", caption: "《Tangleash》 영어 EP 6곡 표지" },
      { src: "images/album-tanglish.jpg", alt: "《탱글리시》 앨범 표지 — 같은 그림에 붕어빵·군고구마 봉지와 빨개진 귀, 손글씨 제목 탱글리시", caption: "《탱글리시》 한국어 싱글 3곡 표지" }
    ],
    body: [
      "12월 30일, 글로리아글로리(GloriaGlory)의 영어 EP 《Tangleash》 6곡과 한국어 싱글 《탱글리시》 3곡이 유튜브·유튜브 뮤직에 공개됐습니다. 공식 아티스트 채널 GloriaGlory ♪(@gloriaglory-story)의 발표곡 탭에서 두 앨범을 모두 만나실 수 있습니다.",
      "《Tangleash》는 01 Walking Together · 02 Why Am I Trembling · 03 Red Ears · 04 Kkami and Mandu · 05 Doberman Kkami · 06 Bichon Mandu까지 6곡입니다. 《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》의 도베르만 까미와 비숑 만두 이야기를 영어 노래로 담았고, UPC는 722264647400입니다.",
      "《탱글리시》는 01 만두 · 02 까미와 만두 · 03 Red Ears (군고구마 ver.)까지 3곡입니다. 《Tangleash》의 곡들을 한국어로 다시 부른 싱글로, 군고구마와 붕어빵이 들어간 《Red Ears (군고구마 ver.)》가 3번 트랙입니다.",
      "《Tangleash》 표지는 하늘색 리드줄로 이어진 두 사람 곁에 성견이 된 자연귀 까미가 배를 드러내 누워 있고, 노란 병아리 후드의 만두가 그 위에 올라앉은 수채화입니다. 《탱글리시》 표지는 같은 그림에 붕어빵·군고구마 봉지와 빨개진 남주의 귀를 더하고, 손글씨 제목 '탱글리시'를 얹었습니다.",
      "작사·기획: 글로리아글로리(GloriaGlory) · 오디오 및 아트워크: AI 도구 활용"
    ],
    links: [
      { label: "▶ 《Tangleash》 YouTube Music에서 듣기", url: "https://music.youtube.com/playlist?list=OLAK5uy_nYRIqSmruHXREKxDqRrNfwOi_aDUFZsNQ" },
      { label: "▶ 《탱글리시》 YouTube Music에서 듣기", url: "https://music.youtube.com/playlist?list=OLAK5uy_mKU28tskHIi85eN_pealjkPxTV6B3kMx0" },
      { label: "《Tangleash》 YouTube 재생목록", url: "https://www.youtube.com/playlist?list=OLAK5uy_nYRIqSmruHXREKxDqRrNfwOi_aDUFZsNQ" },
      { label: "《탱글리시》 YouTube 재생목록", url: "https://www.youtube.com/playlist?list=OLAK5uy_mKU28tskHIi85eN_pealjkPxTV6B3kMx0" },
      { label: "GloriaGlory ♪ 공식 유튜브 채널", url: "https://www.youtube.com/@gloriaglory-story" }
    ]
  },
  {
    id: "2026-12-29-haedeun-coloring-book-kdp",
    date: "2026-12-29",
    category: "book",
    title: "📕 첫 실물 종이책 《Haedeun Village Chapter 1 Coloring Book》 아마존 정식 출간! 🎉",
    summary: "Chapter 1 일곱 작품의 명장면 35장을 담은 첫 실물 종이책이 아마존 KDP 종이책(Paperback)으로 정식 출간됐습니다. 포스타입에도 작품별 미니 컬러링북 7종이 함께 열렸습니다.",
    image: "images/coloring-book-ch1-cover.jpg",
    imageAlt: "《Haedeun Village Chapter 1 Coloring Book》 앞표지 — 《옆집 남자는 물을 매일 준다》 베란다 정원 장면의 컬러 원화와 선화",
    imageCaption: "《Haedeun Village Chapter 1 Coloring Book》 앞표지",
    body: [
      "12월 29일, 글로리아글로리의 첫 실물 종이책 《Haedeun Village Chapter 1 Coloring Book》이 아마존 KDP 종이책(Paperback)으로 정식 출간됐습니다. 정식 제목은 《Haedeun Village Chapter 1 Coloring Book: 35 Single-Sided Coloring Pages of 7 Cozy Korean Romance Stories (8.5 × 11 in)》, 저자는 GloriaGlory, ISBN은 9798158477706, 정가는 11.99달러입니다.",
      "8.5 × 11인치 76쪽 구성으로, Chapter 1 일곱 작품의 명장면 35장을 수채화 원화 그대로 선화로 옮겨 한 면에 한 장씩 단면으로 실었습니다. 뒷면에는 옅은 장식선과 장면 캡션이 들어가 색칠한 면이 다음 도안으로 비치지 않습니다.",
      "앞표지는 《옆집 남자는 물을 매일 준다》의 베란다 정원 장면을 컬러 원화와 선화로 나란히 담았습니다. 책 앞쪽에는 표제지와 저작권·AI 표기·사용법, 일곱 작품의 차례를 두었고, 맨 뒤에는 감사 인사와 시리즈 목록을 실었습니다.",
      "포스타입에는 작품별 미니 컬러링북 7종도 함께 열렸습니다. 《옆집 남자는 물을 매일 준다》부터 《계약서에는 사랑이 없습니다》까지, 작품마다 A4 도안 5장을 담은 PDF를 1,500P에 선보이며 작품마다 무료 샘플 1장을 먼저 보실 수 있습니다.",
      "아마존 상품 페이지는 재고 연결과 함께(최대 3일 안) 열리며, 주소가 확인되는 대로 이 소식에 링크를 더하겠습니다."
    ],
    links: [
      { label: "포스타입 미니 컬러링북 7종 보기", url: "https://www.postype.com/@gloriaglory-story/series/1738309" }
    ]
  },
  {
    id: "2026-12-27-first-youtube-music-live",
    date: "2026-12-27",
    category: "music",
    title: "🔴 오늘 밤 8시 2분, 첫 유튜브 음악 라디오 《해든마을 음악 라디오》 LIVE 오픈!",
    summary: "12월 27일 일요일 밤 8시 2분, 공식 아티스트 채널 GloriaGlory ♪(@gloriaglory-story)에서 첫 음악 라이브 《해든마을 음악 라디오》가 시작됩니다. 《치즈도둑을 찾습니다》 정규 OST 1시간 전곡을 편안하게 틀어 두는 라디오형 방송입니다.",
    body: [
      "12월 27일 일요일 밤 8시 2분, 유튜브 공식 아티스트 채널 GloriaGlory ♪(@gloriaglory-story)에서 첫 음악 라이브 《해든마을 음악 라디오》가 시작됩니다. 정규 1집 《치즈도둑을 찾습니다》 10트랙을 1시간 전곡으로 편안하게 틀어 두는 라디오형 방송입니다.",
      "얼굴도, 말도 부담 없이 음악과 함께하는 일요일 밤이에요. 라디오를 틀어 두듯 《치즈도둑을 찾습니다》 정규 OST를 한 시간 내내 들으실 수 있습니다.",
      "라이브는 아래 GloriaGlory ♪ 유튜브 채널에서 만나실 수 있습니다. 일요일 밤, 편안한 음악과 함께해 주세요."
    ],
    links: [
      { label: "🔴 YouTube 채널에서 보기", url: "https://www.youtube.com/@gloriaglory-story" }
    ]
  },
  {
    id: "2026-12-27-audio-drama-ep1-4-languages",
    date: "2026-12-27",
    category: "notice",
    title: "🎧 《치즈도둑을 찾습니다》 오디오드라마 1화 — 한국어·중국어·일본어·영어 4개국어 공개",
    summary: "12월 26일 중국어·일본어·영어 1화가 유튜브에 올라와, 12월 20일 공개된 한국어 1화와 함께 4개국어 오디오드라마 1화가 모두 모였습니다. 작가 홈에도 바로 듣기 섹션을 열었습니다.",
    homeUrl: "#audio-drama",
    body: [
      "《치즈도둑을 찾습니다》 오디오드라마 1화가 한국어·중국어·일본어·영어 네 가지 언어로 유튜브 채널 GloriaGlory에 공개됐습니다. 한국어 1화는 12월 20일에, 중국어 《寻找奶酪小偷》·일본어 《チーズ泥棒を探しています》·영어 《Finding the Cheese Thief》 1화는 12월 26일에 올라왔습니다.",
      "작가 홈 상단 ‘🎧 오디오드라마 1화 듣기’ 섹션에서 네 언어 1화를 한 번에 고르고 바로 들으실 수 있습니다. 한국어 1화(2분 50초), 중국어 1화(3분 11초), 일본어 1화(2분 35초), 영어 1화(3분 59초).",
      "한국어 오디오드라마 2화도 유튜브에 이어서 올라와 있습니다."
    ],
    links: [
      { label: "🇰🇷 한국어 오디오드라마 1화", url: "https://www.youtube.com/watch?v=octvTeRmjPo" },
      { label: "🇨🇳 中文 广播剧 第1集", url: "https://www.youtube.com/watch?v=H88AXzFf6dY" },
      { label: "🇯🇵 日本語 オーディオドラマ第1話", url: "https://www.youtube.com/watch?v=6Yu7o8YiAk8" },
      { label: "🇬🇧 English Audio Drama Episode 1", url: "https://www.youtube.com/watch?v=x1K0HUEo3ow" }
    ]
  },
  {
    id: "2026-12-27-sticker-room-open",
    date: "2026-12-27",
    category: "notice",
    title: "🎁 해든마을 무료 스티커 다운로드실 오픈! (매주 업데이트)",
    summary: "대표 타이틀 & 치즈도둑 수채화 스티커 1탄 무료 배포 시작! 나머지 명대사 스티커도 매주 목요일 순차 업데이트됩니다. (개인 소장·다꾸·굿노트 무료 / 상업적 재배포 금지)",
    homeUrl: "stickers.html",
    body: [
      "작가 홈에 ‘해든마을 무료 스티커 다운로드실’이 문을 열었습니다. 한지 위에 수채화로 그린 타이틀 스티커 16종, 《치즈도둑을 찾습니다》 발그레 생쥐 마스코트와 괴도 생쥐 5종 스티커 시트, 대표 명대사 1장 — 1탄 19종을 지금 무료로 받아 가실 수 있습니다.",
      "한 장씩 저장하거나, ‘1탄 전체 한 번에 받기 (ZIP)’로 묶음 파일을 내려 받으세요. 개인 소장, 다꾸, 굿노트 꾸미기, 휴대폰 꾸미기, 개인 인쇄용으로는 자유롭게 쓰실 수 있습니다. 상업적 재배포·재판매는 금지하며, 스티커에는 © GloriaGlory · 해든마을 표기를 담았습니다.",
      "1탄은 2026년 12월 27일 공개했고, 나머지 명대사 스티커 24종은 2탄·3탄에 걸쳐 매주 목요일 차례로 공개됩니다."
    ],
    links: [
      { label: "스티커 받으러 가기", url: "stickers.html" }
    ]
  },
  {
    id: "2026-12-24-home-chapter2-first-episode-preview",
    date: "2026-12-24",
    category: "book",
    title: "작가 홈에 Chapter 2 일곱 작품 1화 맛보기가 올라왔습니다",
    summary: "《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》부터 《새벽 네 시, 삼각김밥은 두 개 남습니다》까지 — Chapter 2 일곱 작품을 표지·삽화 없이 글만으로 먼저 만나 보세요.",
    body: [
      "작가 홈 ‘작품 모음’에 Chapter 2 구역이 문을 열었습니다. 1탄 《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》부터 7탄 《새벽 네 시, 삼각김밥은 두 개 남습니다》까지 일곱 작품 모두 1화 전문을 1화 맛보기로 읽을 수 있습니다.",
      "Chapter 2는 그림 없이 글만으로 담았습니다. 카드에서 ‘1화 맛보기’를 누르면 본문이 열리고, 아래 링크로 포스타입의 1화와 시리즈로 바로 이어집니다.",
      "Chapter 1 일곱 편의 표지 카드와 공식 OST 맛보기는 그대로 남아 있습니다."
    ],
    links: [
      { label: "Chapter 2 맛보기 보기", url: "https://gloriaglory-story.github.io/#chapter-2" },
      { label: "포스타입 채널", url: "https://www.postype.com/@gloriaglory-story" }
    ]
  },
  {
    id: "2026-12-24-youtube-official-artist-channel",
    date: "2026-12-24",
    category: "music",
    title: "YouTube 공식 아티스트 채널, GloriaGlory ♪ 배지가 붙었습니다",
    summary: "유튜브 채널이 공식 아티스트 채널로 승인돼, 채널 이름 옆에 ♪ 배지와 ‘발표곡’ 탭이 열렸습니다.",
    body: [
      "12월 22일 밤 소유권을 신청한 지 이틀 만인 12월 24일 오후, @gloriaglory-story 유튜브 채널이 공식 아티스트 채널(Official Artist Channel)로 승인됐습니다. 채널 이름이 GloriaGlory ♪로 바뀌고 이름 옆에 음표 배지가 붙었습니다.",
      "새로 열린 ‘발표곡’ 탭에는 《The Cheese Thief (Global Edition)》 14곡과 정규 1집 《치즈도둑을 찾습니다》가 한 채널에 모여 있습니다. 정규 1집 전곡 1시간 풀 영상도 이 채널에서 이어서 보실 수 있습니다.",
      "공식 아티스트 채널 기능은 무료이며, 영상을 보는 계정과 따로 관리하면 됩니다."
    ],
    links: [
      { label: "YouTube 채널 보기", url: "https://www.youtube.com/@gloriaglory-story" }
    ]
  },
  {
    id: "2026-12-23-apple-music-for-artists",
    date: "2026-12-23",
    category: "music",
    title: "Apple Music for Artists, GloriaGlory 소유권 신청을 접수했습니다",
    summary: "애플뮤직 아티스트 관리 도구에 GloriaGlory의 소유권을 신청하고 접수 확인 메일을 받았습니다.",
    body: [
      "12월 23일 Apple Music for Artists에서 아티스트 GloriaGlory의 소유권을 신청했습니다. 정규 1집 《치즈도둑을 찾습니다》를 기준 앨범으로 고르고, 공식 웹사이트와 SNS 채널 정보를 함께 넣었습니다.",
      "접수 확인 메일을 받았고, 검토와 승인까지는 며칠에서 2주가량 걸린다고 안내돼 있습니다.",
      "승인이 나면 아티스트 프로필 사진과 소개를 다듬어, 애플뮤직에서도 더 정돈된 아티스트 페이지를 보여 드릴 계획입니다."
    ],
    links: [
      { label: "Apple Music 아티스트 페이지", url: "https://music.apple.com/kr/artist/gloriaglory/6847451644" }
    ]
  },
  {
    id: "2026-12-21-postype-chapter2-complete",
    date: "2026-12-21",
    category: "book",
    title: "포스타입 Chapter 2, 일곱 작품 모두 완결",
    summary: "《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》부터 7탄까지, Chapter 2의 일곱 작품이 모두 6화로 완결됐습니다.",
    body: [
      "12월 19일 《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》와 《택배가 바뀌었습니다》, 20일 《밤 열한 시, 동대표님의 은밀한 츄르》, 21일 《회의실 비는 시간은 십이 시 삼십 분입니다》·《액자집 사장님은 제 졸업작품을 팔지 않습니다》·《동아리 합주는 밤 열 시에 끝납니다》·《새벽 네 시, 삼각김밥은 두 개 남습니다》가 각각 6화로 완결됐습니다.",
      "모든 작품이 1~3화 무료, 4~5화 200P, 스페셜 번외 3부작 800P 구성입니다.",
      "4~7탄에는 16:9 파스텔 수채화 삽화를 작품마다 7장씩, 모두 28장과 작가의 말을 실었습니다."
    ],
    links: [
      { label: "포스타입 채널", url: "https://www.postype.com/@gloriaglory-story" }
    ]
  },
  {
    id: "2026-12-20-one-hour-full-video",
    date: "2026-12-20",
    category: "music",
    title: "정규 1집 《치즈도둑을 찾습니다》 1시간 풀 영상 공개",
    summary: "10곡을 끊김 없이 이어 듣는 60분 08초 풀 플레이리스트 영상을 유튜브에 올렸습니다.",
    body: [
      "《치즈도둑을 찾습니다》 정규 1집 10곡을 한 번에 이어 듣는 1시간(60분 08초) 풀 플레이리스트 영상을 유튜브에 공개했습니다.",
      "작가 홈 맨 위 발매 쇼케이스와 OST 감상실, 모든 페이지 위쪽의 발매 배너에서도 바로 갈 수 있습니다."
    ],
    links: [
      { label: "유튜브에서 보기", url: "https://youtu.be/i2YbD3NBjVQ" }
    ]
  },
  {
    id: "2026-12-20-upaper-ebook-isbn",
    date: "2026-12-20",
    category: "book",
    title: "유페이퍼 전자책, ISBN 979-11-444-6789-7 발급",
    summary: "《치즈도둑을 찾습니다》 소장판(본편 5화·번외 3부·컬러 삽화 9장)이 ISBN을 받고 유페이퍼에 판매 신청을 마쳤습니다.",
    body: [
      "ISBN 979-11-444-6789-7이 발급돼 판권 정보를 저장하고 판매 신청을 제출했습니다. 지금은 승인을 기다리는 단계이며, 판매일은 2027년 1월 6일, 정가는 2,000원입니다.",
      "본편 5화에 번외 3부, 컬러 삽화 9장을 담은 소장판입니다. 책소개에 단편임을 먼저 밝혔습니다.",
      "예스24·알라딘·교보문고·리디북스 등 제휴 서점 11곳에도 무료 제휴를 요청해 두었습니다."
    ],
    links: [
      { label: "유페이퍼 채널", url: "https://gloriaglorystory.upaper.kr" }
    ]
  },
  {
    id: "2026-12-20-naver-challenge-league",
    date: "2026-12-20",
    category: "book",
    title: "네이버 웹소설 챌린지리그에 《치즈도둑을 찾습니다》 1~3화 등록",
    summary: "네이버 검색에서도 만날 수 있도록 무료 연재 지면인 챌린지리그에 1~3화를 올렸습니다.",
    body: [
      "네이버 웹소설 챌린지리그는 심사 없이 무료로 연재할 수 있는 지면입니다. 《치즈도둑을 찾습니다》 1~3화를 등록했습니다.",
      "챌린지리그에는 본문 삽화 없이 글로만, 표지도 네이버 기본 표지로 올라갑니다. 작가가 그린 표지와 삽화는 포스타입과 전자책에서 보실 수 있습니다.",
      "필명은 글로리아글로리, 태그는 로맨틱코미디·현대물·달달물·이웃사촌·코믹·일상물·힐링물입니다."
    ],
    links: []
  },
  {
    id: "2026-12-19-amazon-kdp-the-cheese-thief",
    date: "2026-12-19",
    category: "book",
    title: "아마존 KDP 영어판 《The Cheese Thief》 출간",
    summary: "아마존 킨들 스토어에 영어판이 2.99달러로 올라갔습니다. ASIN은 B0HWWV3BVB입니다.",
    body: [
      "아마존 KDP에 등록한 영어판 《The Cheese Thief》가 12월 19일 정식으로 공개됐습니다. ASIN은 B0HWWV3BVB, 가격은 2.99달러입니다.",
      "영어 완역 1~5화에 새로 번역한 스페셜 외전 3부, 작가의 말, OST 안내를 담았고 삽화 9장이 들어갑니다.",
      "12월 21일에는 떡볶이와 치즈볼이 담긴 글로벌 에디션 원본 표지로 바뀐 것이 스토어에 반영됐습니다."
    ],
    links: [
      { label: "아마존에서 보기", url: "https://www.amazon.com/dp/B0HWWV3BVB" }
    ]
  },
  {
    id: "2026-12-18-global-edition-14-tracks",
    date: "2026-12-18",
    category: "music",
    title: "《The Cheese Thief (Global Edition)》 14트랙 공개",
    summary: "12개국어 13곡과 클럽 연주곡 1곡, 모두 14트랙의 글로벌 에디션이 Spotify와 Apple Music에 공개됐습니다.",
    body: [
      "《치즈도둑을 찾습니다》를 12개국어로 새로 만들고 클럽 연주곡을 더한 14트랙 글로벌 에디션입니다. 27분 54초 분량입니다.",
      "다음 날 Spotify for Artists의 아티스트 픽에 고정돼 프로필 맨 위에 걸려 있습니다."
    ],
    links: [
      { label: "Spotify · 14 Tracks", url: "https://open.spotify.com/album/2YtZna6CdBEcjAvmbM5ktQ" },
      { label: "Apple Music", url: "https://music.apple.com/kr/album/the-cheese-thief-global-edition/6848524533" }
    ]
  },
  {
    id: "2026-12-16-cheese-thief-ja-zh",
    date: "2026-12-16",
    category: "book",
    title: "《치즈도둑을 찾습니다》 1화, 일본어·중국어로도 읽습니다",
    summary: "1화를 일본어 《チーズ泥棒を探しています》와 중국어 《寻找芝士小偷》로 번역해 작가 홈에 올렸습니다.",
    body: [
      "작가 홈의 일본어 페이지와 중국어(간체) 페이지에서 《치즈도둑을 찾습니다》 1화를 원어로 읽을 수 있습니다.",
      "페이지 위쪽의 KR·EN·JP·中文 버튼으로 언어를 오갈 수 있고, 1화 끝에는 정식 발매 음원과 영어 완역판 링크도 있습니다."
    ],
    links: [
      { label: "일본어 1화 試し読み", url: "ja/cheese-thief.html" },
      { label: "중국어 1화 试读", url: "zh/cheese-thief.html" }
    ]
  },
  {
    id: "2026-12-16-line-sticker-kkami-mandu",
    date: "2026-12-16",
    category: "notice",
    title: "LINE 스티커 2탄 《까미와 만두》 판매 시작",
    summary: "맹수인 척하는 도베르만 까미와 병아리 후드 만두의 리액션 스티커 8종이 LINE 스토어에 올라갔습니다.",
    body: [
      "《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》의 까미와 만두를 8종 LINE 스티커로 만들었습니다. 12월 16일 저녁 판매를 시작했습니다.",
      "1탄 《크림 고양이 버터의 하루》와 같은 크리에이터로 묶여 있습니다."
    ],
    links: [
      { label: "LINE 스토어에서 보기", url: "https://line.me/S/sticker/38785389" }
    ]
  },
  {
    id: "2026-12-15-cheese-thief-album-release",
    date: "2026-12-15",
    category: "music",
    title: "정규 1집 《치즈도둑을 찾습니다》 정식 발매",
    summary: "10트랙 정규 1집이 Spotify·Apple Music·YouTube Music에 공개됐고, 중국어 싱글 3트랙도 함께 나왔습니다.",
    body: [
      "정규 1집 《치즈도둑을 찾습니다》 10트랙(24분 42초)이 전 세계 정식 발매됐습니다. 1번 트랙이 타이틀곡 《치즈도둑을 찾습니다》, 4번 《별 하나 드립니다》는 서브타이틀입니다.",
      "9번에는 영어 버전, 10번에는 일본어 버전이 실려 있습니다.",
      "중국어 싱글 《寻找芝士小偷》 3트랙(수록곡·Instrumental·EDM Remix)도 함께 공개됐습니다."
    ],
    links: [
      { label: "Spotify", url: "https://open.spotify.com/album/4rc7vZyZGjtYl3q9cOFrGh" },
      { label: "Apple Music", url: "https://music.apple.com/kr/album/%EC%B9%98%EC%A6%88%EB%8F%84%EB%91%91%EC%9D%84-%EC%B0%BE%EC%8A%B5%EB%8B%88%EB%8B%A4/6847511684" },
      { label: "YouTube Music", url: "https://music.youtube.com/playlist?list=OLAK5uy_ko9ufkk5opPuJcc432eeHNSFqglKBeToU" }
    ]
  },
  {
    id: "2026-12-14-leash-episode-1-home",
    date: "2026-12-14",
    category: "book",
    title: "작가 홈에 《목줄 잡힌 건 강아지인데 왜 내가 떨리죠》 1화 공개",
    summary: "비숑 만두와 도베르만 까미의 산책 메이트 로맨스. 1화 맛보기와 남주 서도현과의 톡방이 열렸습니다.",
    body: [
      "엘리베이터에서 개 짖는 소리로 싸운 앙숙 이웃 한봄(비숑 만두)과 187cm 냉미남 건축가 서도현(도베르만 까미)의 산책 메이트 로맨스입니다.",
      "작가 홈 첫 카드에서 1화 맛보기를 읽고, 남주 가상 톡방에서 서도현과 이야기할 수 있습니다."
    ],
    links: [
      { label: "포스타입 1화 전체 읽기", url: "https://www.postype.com/@gloriaglory-story/post/23860401" },
      { label: "시리즈 보기", url: "https://www.postype.com/@gloriaglory-story/series/1727921" },
      { label: "서도현 톡방", url: "talk/chat.html?c=seodohyun" }
    ]
  },
  {
    id: "2026-12-14-weinovel-author",
    date: "2026-12-14",
    category: "book",
    title: "웨이노벨 연재작가로 합류했습니다",
    summary: "웨이노벨 연재작가 승급과 함께 세 작품이 등재됐습니다.",
    body: [
      "12월 14일 웨이노벨 연재작가로 승급해 포스타입과 함께 두 번째 연재처가 생겼습니다.",
      "공모전 출품작 《옆집 남자는 물을 매일 준다》 1~10화 완결을 비롯해 《치즈도둑을 찾습니다》, 《계약서에는 사랑이 없습니다》가 웨이노벨에 올라가 있습니다. 두 작품은 1~3화 무료 맛보기로 열려 있습니다."
    ],
    links: [
      { label: "웨이노벨", url: "https://weinovel.com" }
    ]
  },
  {
    id: "2026-12-11-spinoff-album",
    date: "2026-12-11",
    category: "music",
    title: "조연 스핀오프 앨범 — 7대 로맨스 중매쟁이 & 관찰자 어벤져스",
    summary: "일곱 작품의 조연이 자기 시점으로 부른 스핀오프 7곡, 13분 19초를 한 앨범으로 묶었습니다.",
    body: [
      "동네떡볶이 사장님부터 코인빨래방 20년 단골 할머니, 12층 막내 유진, 대공성의 마사와 알렉산더까지 — 일곱 작품의 조연이 각자 자기 시점으로 부릅니다.",
      "OST 감상실의 ‘조연 스핀오프 앨범’ 구역에서 일곱 곡을 이어 들을 수 있습니다."
    ],
    links: [
      { label: "스핀오프 앨범 듣기", url: "ost/#spinoff" }
    ]
  },
  {
    id: "2026-12-11-line-sticker-butter",
    date: "2026-12-11",
    category: "notice",
    title: "LINE 스티커 1탄 《크림 고양이 버터의 하루》 출시",
    summary: "말랑통통 크림 고양이 버터의 리액션 스티커 8종이 LINE 스토어에 올라갔습니다.",
    body: [
      "크림색 아기 고양이 버터가 하루의 표정을 담은 8종 스티커입니다. 12월 11일 판매를 시작했습니다.",
      "작가 홈 아래쪽 LINE 스티커 코너에서 1·2탄을 나란히 볼 수 있습니다."
    ],
    links: [
      { label: "LINE 스토어에서 보기", url: "https://line.me/S/sticker/38648066" }
    ]
  },
  {
    id: "2026-12-10-ost-listening-room",
    date: "2026-12-10",
    category: "music",
    title: "전 시리즈 OST 감상실이 열렸습니다",
    summary: "일곱 작품의 공식 OST 69곡을 작품별로 골라 듣거나 이어서 들을 수 있는 OST 감상실입니다.",
    body: [
      "일곱 편 시리즈의 공식 OST 69곡을 한 곳에 모았습니다. 작품을 골라 들어도, 연속으로 이어 들어도 좋습니다.",
      "작품 카드의 1화 맛보기 창에서도 그 작품의 OST를 바로 들을 수 있습니다."
    ],
    links: [
      { label: "OST 감상실 열기", url: "ost/" }
    ]
  },
  {
    id: "2026-12-08-male-lead-talk-rooms",
    date: "2026-12-08",
    category: "notice",
    title: "남주 가상 톡방 7명 완전체 공개",
    summary: "한도윤·강현우·도재현·강민호·차우진·권도현·카엘리온, 일곱 남주와 대화하는 가상 톡방입니다.",
    body: [
      "작품 속 남주 일곱 명과 선택지를 골라가며 이야기를 나누는 톡방입니다.",
      "인물마다 7턴의 대화와 3개의 선택지, 4종의 엔딩이 준비돼 있습니다."
    ],
    links: [
      { label: "톡방 가기", url: "talk/" }
    ]
  },
  {
    id: "2026-12-07-site-open",
    date: "2026-12-07",
    category: "notice",
    title: "글로리아글로리 작가 홈이 문을 열었습니다",
    summary: "작품 모음과 1화 맛보기, 공식 OST를 한 곳에서 볼 수 있는 작가 홈입니다.",
    body: [
      "로맨스 & 코믹 웹소설 작가 글로리아글로리의 작가 홈입니다. 작품 카드에서 1화 맛보기를 읽고, 공식 OST를 함께 들을 수 있습니다.",
      "오늘까지의 새 소식은 이 게시판에 날짜순으로 쌓여 갑니다."
    ],
    links: []
  }
];
