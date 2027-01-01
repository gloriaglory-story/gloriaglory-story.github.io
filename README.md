# 글로리아글로리 · GloriaGlory — 작가 홈

로맨스 & 코믹 웹소설 작가 **글로리아글로리**의 작품 모음 페이지입니다.
https://gloriaglory-story.github.io

## 작품

| 작품 | 장르 | 분량 |
| --- | --- | --- |
| 《옆집 남자는 물을 매일 준다》 | #로맨스 #일상 #힐링 #이웃 | 5화 완결 |
| 《얼음장도 커피는 살 줄 압니다》 | #로맨스 #사내연애 #착각물 #익명채팅 | 5화 완결 |
| 《치즈 도둑을 찾습니다》 | #코믹 #로맨스 #일상 #병맛 | 5화 완결 |
| 《천 원만 깎아주세요, 아홉 번째입니다》 | #코믹 #로맨스 #일상 #병맛 | 5화 완결 |
| 《저기, 그 곰돌이는 제 오른쪽 발입니다》 | #코믹 #로맨스 #빨래방 #짝짝이양말 | 5화 완결 |
| 《회원님, 샤워는 운동 끝나고 하세요》 | #코믹 #로맨스 #헬스장 #PT쌤 | 5화 완결 |
| 《계약서에는 사랑이 없습니다》 | #로맨스판타지 #계약약혼 #냉혈공작 #장갑 | 5화 완결 |

각 작품 카드의 **1화 맛보기** 버튼은 1화 도입부만 팝업으로 보여 줍니다.
팝업 안의 **작품 공식 OST 플레이어**에서 그 작품의 OST(1~3분 보컬곡)를 바로 들을 수 있어요.
전편은 포스타입에서 연재 중입니다.

## 구성

```
index.html   페이지 본문 (1화 맛보기 발췌는 <template> 블록)
styles.css   디자인 (크림·아이보리·살구빛 수채화 톤, 반응형)
script.js    1화 맛보기 모달 + OST 플레이어 동작
images/      작품 표지 7장 (웹용으로 압축)
audio/       7편 공식 OST 유료(Premier) 버전 (ost-1.mp3 ~ ost-7.mp3, 총 약 33MB)
             + 영문 글로벌 리믹스 앨범 7곡 (remix-en-1.mp3 ~ remix-en-7.mp3, 총 약 13MB)
             + 조연 스핀오프 앨범 (spinoff-kr-1~7.mp3 한국어 원곡, spinoff-en-5~7.mp3 영문 버전, 128kbps · 총 약 17MB)
ost/         전 시리즈 OST 감상실 — 조연 스핀오프 앨범 섹션(#spinoff) + 시리즈별 69곡 감상실
talk/        남주 톡방 7명 완전체 (카엘리온 포함)
en/          영문 사이트 — 영문 소개·7작품 카드·Global Remix Album·Spin-Off Album 플레이어·완역 리더 2편
ja/          일본어 리더 — 《チーズ泥棒を探しています》 第1話 試し読み (cheese-thief.html)
zh/          중국어(간체) 리더 — 《寻找芝士小偷》 第1话 试读 (cheese-thief.html)
intl.css     일본어·중국어 리더 타이포그래피 + KR/EN/JP/中文 언어 전환 + 카드 언어 바로가기
favicon.svg  사이트 아이콘
```

> OST는 모달을 열 때 플레이어가 뜨고, 실제 음원은 재생을 누른 순간부터 받습니다
> (`preload="metadata"` — 처음엔 곡 길이만큼의 헤더만 받아 옵니다).
> 모달을 닫거나 다른 작품으로 넘어가면 재생이 멈추고 처음으로 돌아갑니다.

## 조연 스핀오프 앨범 (2026-12-11)

일곱 작품의 조연이 자기 시점으로 부른 스핀오프 7곡을 한 앨범으로 묶었습니다.

| # | 곡 | 원작 |
| --- | --- | --- |
| 01 | 🍲 그냥 만나서 같이 드세요! (동네떡볶이 사장님 Ver.) | 《치즈 도둑을 찾습니다》 |
| 02 | 🥚 신혼부부야? 계란 먹어! (코인빨래방 20년 단골 할머니 Ver.) | 《저기, 그 곰돌이는 제 오른쪽 발입니다》 |
| 03 | 👀 저 다 알고 있거든요, 팀장님! (12층 막내 유진 Ver.) | 《얼음장도 커피는 살 줄 압니다》 |
| 04 | 🪙 은화 한 닢 내기! 공작님이 웃으셨다! (마사 & 알렉산더 Ver.) | 《계약서에는 사랑이 없습니다》 특별외전 3부 |
| 05 | ☕ 또 물 준다! 301호 출근했네! (아랫집 201호 이웃 Ver.) | 《옆집 남자는 물을 매일 준다》 |
| 06 | 🥚 백삼십칠 번! 대표님 또 계란 삶아 오셨네! (헬스장 인포 알바생 Ver.) | 《회원님, 샤워는 운동 끝나고 하세요》 |
| 07 | 🍊 구천오백 원! 귤 두 개! 아홉 번째 직거래네! (편의점 야간 알바생 Ver.) | 《천 원만 깎아주세요, 아홉 번째입니다》 |

- 한국어: **`/ost/#spinoff`** — 어두운 앨범 슬리브 안에 7곡 트랙리스트. 곡마다 재생·구간 이동이 있고
  `7곡 전체 듣기`를 누르면 이어서 재생됩니다. OST 감상실의 고정 플레이어와는 서로 겹치지 않게
  한쪽을 재생하면 다른 쪽이 멈춥니다.
- 영문: **`/en/#spinoff`** — 같은 슬리브(로즈 톤). 1~4번은 한국어 원곡(`Korean Original` 배지),
  5~7번은 글로벌 영어 리믹스(`English Ver.` 배지)로 12분 28초.
- 트랙 썸네일은 `ost/thumbs/spinoff-1.jpg ~ spinoff-7.jpg`(각 작품 조연 삽화 1:1 크롭).

영문 홈의 **Global Remix Album**(`/en/#remix`)은 곡마다 재생·일시정지·구간 이동을 갖고 있고,
`Play all 7 tracks`를 누르면 1번부터 7번까지 이어서 재생됩니다. 리믹스 음원은 `preload="none"`이라
재생을 누른 곡만 내려받습니다.

## 정식 음원 직통 링크 (2026-12-16)

정규 1집 《치즈도둑을 찾습니다》가 세 플랫폼에 모두 공개되어, 사전 저장용 DistroKid HyperFollow 링크를 실제 앨범 직통 링크로 바꿨습니다.

- Spotify — `https://open.spotify.com/album/4rc7vZyZGjtYl3q9cOFrGh`
- Apple Music — 한국어 페이지는 `/kr/album/치즈도둑을-찾습니다/6847511684`, 그 밖의 언어 페이지는 `https://music.apple.com/album/6847511684`(스토어 자동 이동)
- YouTube Music — `https://music.youtube.com/playlist?list=OLAK5uy_ko9ufkk5opPuJcc432eeHNSFqglKBeToU`

세 버튼은 `.listen-row` / `.listen-btn`(styles.css, ost는 자체 인라인 스타일) 하나로 그리고, 420px 이하에서는 3열 그리드로 한 줄에 들어갑니다. 홈 쇼케이스 · 영문 홈 · OST 감상실 · JP/中文 리더 상단과 1화 끝 · EN 리더 플레이어 · `audio-hold.js` 상단 띠배너가 모두 이 링크를 씁니다.

## 정규 1집 1시간 풀 영상 — YouTube (2026-12-20)

《치즈도둑을 찾습니다》 정규 1집 10곡을 이어 듣는 1시간(1:00:08) 풀 플레이리스트 영상을 유튜브에 공개해 작가 홈 곳곳에 연결했습니다.

- 영상 — `https://youtu.be/i2YbD3NBjVQ` (채널 `@gloriaglory-story`, 제목 《치즈도둑을 찾습니다》 OST 전곡 1시간 듣기 | Finding the Cheese Thief 1 Hour Playlist | GloriaGlory)
- 국문 홈 `index.html` · 영문 홈 `en/index.html` — 정규 1집 발매 쇼케이스(`.release-body`)의 3대 음원 버튼 아래에 `.full-video` 카드(빨간 재생 버튼 + `YOUTUBE FULL PLAYLIST · 1:00:08`), 스타일은 `styles.css` 맨 끝
- OST 감상실 `ost/index.html` — 히어로의 `정규 1집 정식 발매` 박스(`.hero-release`) 안에 같은 `.full-video` 카드(인라인 스타일, `max-width:520px`)
- 상단 띠배너 `audio-hold.js` — 스트림 링크 3개 옆에 `▶ 1시간 풀 영상` 빨간 알약 링크 추가(14개 페이지 공통, `audio-hold.js?v=6`)

## 글로벌 에디션 《The Cheese Thief (Global Edition)》 (2026-12-18 출시)

14트랙 글로벌 에디션(12개국어 13곡 + Club Instrumental)이 2026-12-17 Spotify · Apple Music에 정식 출시됐습니다. 국문·영문 홈 발매 쇼케이스(`.release-in.is-global`)의 Pre-save 버튼을 실제 앨범 직통 링크로 바꾸고 `OUT NOW`로 표기했습니다.

- Spotify — `https://open.spotify.com/album/2YtZna6CdBEcjAvmbM5ktQ` (14 Tracks, 27분 54초)
- Apple Music — 한국어 페이지는 `/kr/album/the-cheese-thief-global-edition/6848524533`, 그 밖의 언어 페이지는 `https://music.apple.com/album/6848524533`(스토어 자동 이동)
- HyperFollow (출시 전 Pre-save용, 지금은 링크하지 않음) — `https://distrokid.com/hyperfollow/gloriaglory/the-cheese-thief-global-edition`
- 앨범 자켓 — `images/album-global-edition.jpg` (시안 E2, 760×760)
- 국문·영문 홈의 `.release-in.is-global` 카드(제목 `#release-global-title`) 안에 `.listen-row.is-wide`(Spotify·Apple Music 2버튼), 스타일은 `styles.css` 맨 끝(420px 이하 2열)

## 일본어 · 중국어 리더 (2026-12-16)

《치즈도둑을 찾습니다》 1화를 일본어·중국어(간체)로 완역해 리더 페이지로 올렸습니다.

- 일본어: **`/ja/cheese-thief.html`** — 《チーズ泥棒を探しています》 / 第1話 試し読み (Noto Serif JP · Noto Sans JP)
- 중국어: **`/zh/cheese-thief.html`** — 《寻找芝士小偷》 / 第1话 试读 (Noto Serif SC · Noto Sans SC)
- 상단 바에 **KR / EN / JP / 中文** 언어 전환이 있고, 문의 홈·영문 홈의 《치즈도둑》 카드에도 JP·中文 1화 바로가기가 있습니다.
- 1화 끝에는 정식 발매 OST(Spotify · Apple Music · YouTube Music 직통 링크) · 한국어 원작(Postype) · 영어 완역판 1~5화 링크를 두었습니다.
- 두 페이지 모두 `audio-hold.js`의 발매 띠와 GA4 스니펫이 들어 있고, `sitemap.xml`에 `hreflang` 대체 링크와 함께 등록했습니다.
- 두 언어의 리더 타이포그래피와 언어 전환 스타일은 `intl.css` 하나로 관리합니다.

## LINE 스티커 (2026-12-16)

작가 홈 하단(LINE 스티커 섹션)에 글로리아글로리의 LINE 스티커 두 세트를 나란히 연결했습니다. 카드 디자인은 `.sticker-banners` / `.sticker-card`(styles.css, 영문은 en/en.css)이고, 스티커 대표 그림은 `images/sticker-butter.png`·`images/sticker-kkami.png`입니다.

- 1탄 《크림 고양이 버터의 하루》 (Butter the Cream Kitten) — `https://line.me/S/sticker/38648066`
- 2탄 《까미와 만두》 (Kkami and Mandu: Tough Guy and Chick) — `https://line.me/S/sticker/38785389`

## 소식 게시판 `news.html` (2026-12-24)

최신 소식은 대문의 **최근 소식**(최신 3건)에, 오래된 소식은 `news.html` 게시판에 날짜순으로 쌓입니다.

- `news-data.js` — 소식 데이터(`window.GLORIA_NEWS`, `window.GLORIA_NEWS_META`). 새 소식은 배열 맨 위에 한 항목씩 추가합니다.
- `news.js` — 날짜 최신순 정렬, 분류 필터(`전체`·`음원`·`웹소설·출판`·`비하인드·공지`), 아코디언 상세, 대문 최신 3건 렌더, `news.html#id` 해시로 바로 열기.
- `news.css` — 소식 게시판·대문 미리보기 스타일. 상단 내비게이션(`.topbar`·`.topnav`) 스타일은 `styles.css` 맨 끝.
- `index.html` — 상단 내비게이션에 `소식` 메뉴, `#news` 최근 소식 섹션과 `전체 소식 보기 →` 링크 추가. `styles.css?v=28`.

## 해든마을 무료 스티커 다운로드실 `stickers.html` (2026-12-27)

한지 위 수채화 타이틀·명대사 스티커를 무료로 배포하는 페이지입니다. 개인 소장·다꾸·굿노트·개인 인쇄 무료 / 상업적 재배포·재판매 금지 · `© GloriaGlory · 해든마을`.

- 공개 방식: **아껴 풀기** — 1탄 19종 먼저 공개, 나머지 24종은 2탄·3탄으로 **매주 목요일** 순차 공개(Coming Soon + 43종 진행 바).
- `stickers/vol1/` — 1탄 스티커 19장(가장자리 이웃 파편을 잘라낸 JPG). 파일명 `01`~`12` 타이틀, `13`~`16` 스핀오프 명대사, `17` 《치즈도둑을 찾습니다》 명대사, `18` 치즈도둑 발그레 생쥐 대표 마스코트(1600×1600), `19` 괴도 생쥐 5종 스티커 시트(1408×1760 통 시트).
- 페이지는 **치즈도둑 대표 섹션**(`#cheese`: 18·19 얼굴 크게 + 02·09·13·17)과 **타이틀·스핀오프 13종**(`#grid`)으로 나눴습니다.
- `stickers/haedeun-stickers-vol1.zip` — 1탄 19장 + `README.txt` 묶음(약 3.0MB).
- 원본 43장(처음 41장 + 치즈도둑 생쥐 2장) 백업과 1탄/2탄+ 배분표: 워크스페이스 `downloads/haedeun_stickers_41_backup/`(`originals/`, `manifest.md`). 보류분 중 `곰돌이는` 계열 3장(#22·#26·#37)은 `곰` 글자 패치 보정 뒤 공개.
- `index.html` — LINE 스티커 아래 `.freebie-banner` 배너(`styles.css?v=30`)와 푸터 `무료 스티커` 링크, `news-data.js`의 `2026-12-27-sticker-room-open` 소식(`homeUrl: "stickers.html"`).
- **2026-12-31 첫 목요방출(2탄, `#vol2`)** — 《저기, 그 곰돌이는 제 오른쪽 발입니다》 명대사 4종 + 《목줄》·《동대표》 한 줄 2종 = 6종. `stickers/vol2/` `20-laundry-together`(1600×1600) · `21-right-foot` · `22-branch2-sentence` · `23-right-foot-branch2`(가로) · `24-leash-long-ago` · `25-night-eleven-hobak`, 묶음 `stickers/haedeun-stickers-vol2.zip`(약 1.4MB, 6장 + `README.txt`).
  - 보정: `#22`(흐려진 `돌` 획 복원 + 글자 아래 잔상 제거) · `#26`(`곰` 아래 남은 ㅡ 조각 제거 + 사각 틴트 정리 + 왼쪽 가장자리 이웃 스티커 조각 20px 트리밍) · `#37`(노란 형광펜 사각 패치 자국 복원). AI 신규 생성 없이 주변 픽셀·한지 질감만 사용(원본 `originals/` 그대로 보존). 비교 시트 `downloads/stickers_vol2_patch_compare.png`.
  - `stickers.html`: 2탄 섹션·2탄 ZIP 버튼 추가, 상단 카운트 `1·2탄 25종 공개`, Coming Soon `남은 18종`(43종 중 25종 = 58.1%), 푸터에 AI 삽화 표기 추가. `news-data.js` `2026-12-31-sticker-vol2-thursday` 소식 추가 + `index.html`·`news.html` `news-data.js?v=9`.

## 오디오드라마 1화 — 한·중·일·영 4개국어 (2026-12-27)

《치즈도둑을 찾습니다》 오디오드라마 1화를 유튜브 채널 GloriaGlory(`@gloriaglory-story`)에서 4개국어로 공개했습니다. 한국어 1화는 2026-12-20, 中文·日本語·English 1화는 2026-12-26 밤에 올라왔습니다. (한국어 2화 `DyM55rKNnXc`도 있음)

| 언어 | 유튜브 제목 | URL | 길이 | 공개일 |
|---|---|---|---|---|
| 한국어 (KR) | 《치즈도둑을 찾습니다》 오디오드라마 1화 \| The Cheese Thief \| 글로리아글로리 | https://www.youtube.com/watch?v=octvTeRmjPo | 2:50 | 2026-12-20 |
| 中文 (ZH) | 寻找奶酪小偷 \| 广播剧第1集 《치즈도둑을 찾습니다》 | https://www.youtube.com/watch?v=H88AXzFf6dY | 3:11 | 2026-12-26 |
| 日本語 (JP) | チーズ泥棒を探しています \| オーディオドラマ第1話 《치즈도둑을 찾습니다》 | https://www.youtube.com/watch?v=6Yu7o8YiAK8 | 2:35 | 2026-12-26 |
| English (EN) | Finding the Cheese Thief \| Audio Drama Episode 1 《치즈도둑을 찾습니다》 | https://www.youtube.com/watch?v=x1K0HUEo3ow | 3:59 | 2026-12-26 |

- `index.html` — 정규 1집 쇼케이스(`.release`) 바로 아래 `#audio-drama` 섹션(4개 언어 `.ad-card`, `styles.css?v=31`), 푸터 `🎧 오디오드라마 1화` 링크. `styles.css` 끝에 `.audio-drama`·`.ad-grid`·`.ad-card`·`.ad-inline` 스타일 추가.
- `en/index.html` — 같은 4개 언어 섹션(English 카드 먼저, `styles.css?v=28`).
- `ja/cheese-thief.html` · `zh/cheese-thief.html` · `en/cheese-thief.html` — OST 플레이어 아래에 각 언어 1화 `.ad-inline` 링크, ja·zh는 1화 끝 `.ep-actions`에도 `ep-btn` 추가(`styles.css?v=24`). `intl.css`의 `@media (min-width: 620px) .ep-actions`에 `flex-wrap: wrap` 추가(`intl.css?v=4`) — 버튼 3개일 때 버튼이 좁게 찌그러지던 문제 수정.
- `news-data.js` — 맨 위에 `2026-12-27-audio-drama-ep1-4-languages` 소식(`homeUrl: "#audio-drama"`, 4개 언어 링크).

## 첫 유튜브 음악 라이브 《해든마을 음악 라디오》 소식 (2026-12-27)

2026-12-27 일요일 밤 8시 2분, 공식 아티스트 채널 GloriaGlory ♪(`@gloriaglory-story`)에서 첫 음악 라이브 《해든마을 음악 라디오》가 시작됩니다. 《치즈도둑을 찾습니다》 정규 1집 10트랙을 1시간 전곡으로 틀어 두는 라디오형 방송입니다. (라이브 전이라 watch URL 없이 채널 URL로 연결)

- `news-data.js` — 맨 위에 `2026-12-27-first-youtube-music-live` 소식(`category: "music"`, 링크 `https://www.youtube.com/@gloriaglory-story`). `homeUrl` 없음 → 대문 카드는 `news.html#2026-12-27-first-youtube-music-live`로 연결.
- `index.html` · `news.html` — `news-data.js?v=3`으로 올려 새 소식이 바로 보이게 함.

## 첫 종이책 컬러링북 아마존 출간 소식 (2026-12-29)

《Haedeun Village Chapter 1 Coloring Book》이 2026-12-29 아마존 KDP 종이책(Paperback)으로 정식 출간(Live)됐습니다. ISBN `9798158477706`, 정가 `$11.99 USD`, 76쪽 · 8.5×11 in · 단면 35장. 포스타입 미니 컬러링북 7종(`1,500P`, 무료 샘플 1장)도 같은 날 열렸습니다. 아마존 상품 페이지(ASIN) URL은 아직 확인되지 않아 넣지 않았습니다.

- `news-data.js` — 맨 위에 `2026-12-29-haedeun-coloring-book-kdp` 소식(`category: "book"`). `homeUrl` 없음 → 대문 카드는 `news.html#2026-12-29-haedeun-coloring-book-kdp`로 연결. 링크는 포스타입 시리즈 `https://www.postype.com/@gloriaglory-story/series/1738309` 하나만.
- `news-data.js` — 소식 항목에 선택 필드 `image`(카드 썸네일 + 상세 대표 이미지), `imageAlt`, `imageCaption` 추가. `META.updated`를 `2026-12-29`로 갱신.
- `news.js` — `coverHTML()`(제목 옆 썸네일) · `detailCoverHTML()`(상세 대표 이미지), 항목에 `image`가 있을 때만 렌더.
- `news.css` — `.news-item-main.has-cover`·`.news-item-text`·`.news-cover`·`.news-detail-cover` 추가(좁은 화면에서 썸네일 44×57).
- `images/coloring-book-ch1-cover.jpg` — `downloads/coloring_book_haedeun/KDP_Coloring_Book_Ch1_FrontCover_Preview.jpg`를 520×673으로 줄인 웹용 앞표지(약 77KB).
- `index.html` · `news.html` — `news.css?v=3` · `news-data.js?v=4` · `news.js?v=4`로 올림.

## 《Tangleash》 3대 플랫폼 출시 소식 (2026-12-31)

《Tangleash》(6곡 영어 EP)가 **Spotify · Apple Music · YouTube Music** 전 세계 3대 플랫폼에 공개됐습니다. 한국어 싱글 《탱글리시》(3곡)도 Spotify·Apple Music에 함께 올라왔습니다. 실제 페이지에서 아티스트·곡수·트랙 목록을 확인한 링크만 넣었습니다.

- `news-data.js` — 맨 위에 `2026-12-31-tangleash-3-platforms` 소식(`category: "music"`). `META.updated`를 `2026-12-31`로 갱신. 기존 `2026-12-30-tangleash-tanglish-youtube`는 그대로 유지.
- 검증된 앨범 링크 — Spotify 《Tangleash》 `https://open.spotify.com/album/3U0PqDA5D8ULVUDJ0d9qcZ` · Apple Music 《Tangleash》 `https://music.apple.com/kr/album/tangleash-ep/6853844086` · YouTube Music 《Tangleash》 `https://music.youtube.com/playlist?list=OLAK5uy_nYRIqSmruHXREKxDqRrNfwOi_aDUFZsNQ` · Spotify 《탱글리시》 `https://open.spotify.com/album/2ZX4bhYr33A3zhXdVdOcof` · Apple Music 《탱글리시》 `https://music.apple.com/kr/album/%ED%83%B1%EA%B8%80%EB%A6%AC%EC%8B%9C-single/6853912688`
- `images/tangleash-billboard.jpg` — `downloads/ig_tangleash_billboard_1080x1350.jpg`(4:5 전광판)을 720×900 웹용으로 줄여 저장(약 114KB). 카드 썸네일 비율(56×72)에 맞춰 앨범 표지(정사각) 대신 사용.
- `index.html` · `news.html` — `news-data.js?v=6`으로 올림. `news.css`·`news.js`는 변경 없음.

## 《해든마을 AI 퀴즈》 직통 카드 (2026-12-31)

대문의 놀이·체험 구역 — 해든마을 무료 스티커 다운로드실 배너 바로 아래, 최근 소식 위 — 에 **《해든마을 AI 퀴즈》** 배너 카드(`#haedeun-quiz`, `.quiz-banner`)를 넣었습니다.

- 링크 — `https://muse.ai/s/websoseol-kwijeu-munje-xxz6xjxmfoxixrhj/wxW2fbZ4NzKd4FqQVEMZ-Bj5OgMqhJ56NP32tq-yGww` (버튼 `퀴즈 풀러 가기 ↗`, `target="_blank" rel="noopener noreferrer"`)
- Muse가 `CSP frame-ancestors`로 `<iframe>` 임베드를 막으므로 **iframe 없이 새 탭 직통 링크로만** 연결합니다.
- 카드 구성 — 🧩 아이콘 원 · `Haedeun Village · AI Quiz` · 제목 `해든마을 AI 퀴즈` · 설명 `해든마을 작품 설정·클리셰·장르 탐험까지, 고르기만 하면 AI가 그 자리에서 새 문제를 만들어 드려요. (Muse 새 탭에서 열림)` · 안내 `AI 도구(Muse)를 활용해 실시간으로 문제를 생성하는 퀴즈예요.` · 버튼 `퀴즈 풀러 가기 ↗`. 이미지는 쓰지 않고 CSS 장식(연보라·살구 수채화 그라데이션)으로 처리.
- `styles.css` 맨 끝 — `.quiz-banner` 계열 추가, `index.html`은 `styles.css?v=32`.
- `news-data.js` 맨 위에 `2026-12-31-haedeun-ai-quiz` 소식(`category: "notice"`, `homeUrl` 없음 → 대문 카드는 `news.html#2026-12-31-haedeun-ai-quiz`) 추가, `index.html`·`news.html`은 `news-data.js?v=7`.
- 영문 홈(`en/index.html`)에는 넣지 않았습니다.
- 2026-12-31 추가 — 영문 홈 `en/index.html`에도 같은 카드(`#haedeun-quiz`)를 LINE 스티커 구역 아래·About 위에 넣음 (문구 영문화 · `Take the Quiz ↗` · `../styles.css?v=32` · `en.css?v=10`에 영문 타이포 보정 추가).

## 《2027 해든마을 달력》 무료 PDF 나눔 (2026-12-31)

2027년 달력(14쪽, A4)을 무료 PDF로 배포합니다. 대문 놀이·체험 구역 — 《해든마을 AI 퀴즈》 배너 바로 아래, 최근 소식 위 — 에 배너 카드(`#haedeun-calendar`, `.calendar-banner`)를 넣었습니다.

- `downloads/2027-haedeun-calendar.pdf` — 무료 배포본(14쪽, 약 4.8MB). 워크스페이스 `downloads/2027_해든마을_달력_무료배포.pdf`와 같은 파일.
- 원본 `attachments/2026-12-31/haedeun-calendar-sales-*.pdf`는 손대지 않음 — 그림·크롭·문구는 그대로 두고 공휴일 오류만 고침: 5월 1일 노동절 · 5월 13일 부처님오신날 · 7월 17일 제헌절 · 9월 추석 연휴를 14~16일로 하루씩 앞당기고 17일은 평일(검정)로 복구. 6·8·10쪽만 패치, 나머지 11쪽은 원본과 픽셀 동일.
- `images/calendar-2027-cover.jpg` — 달력 1쪽(표지)을 480×679로 줄인 웹용 썸네일(약 44KB).
- `index.html` — 배너 카드(표지 썸네일 · `Haedeun Village · 2027 Calendar` · 제목 `2027 해든마을 달력 — 무료 PDF 나눔` · 안내 `개인 소장·인쇄용 무료 나눔 · 무단 재배포·상업적 이용 금지 · 삽화는 AI 도구의 도움을 받아 제작했습니다.` · 버튼 `달력 PDF 받기 ↓` → `downloads/2027-haedeun-calendar.pdf`, 새 탭). 푸터에 `2027 무료 달력` 링크 추가. `styles.css?v=33` · `news-data.js?v=8`.
- `styles.css` 맨 끝 — `.calendar-banner`(퀴즈 배너 골격을 그대로 쓰고 색·표지 썸네일만 다름) · `.calendar-cover` 추가.
- `news-data.js` 맨 위에 `2026-12-31-haedeun-calendar-2027` 소식(`category: "notice"`, `homeUrl: "#haedeun-calendar"`). `news.html`은 `news-data.js?v=8`.
- 영문 홈(`en/index.html`)에는 넣지 않았습니다.

## 유페이퍼 《치즈도둑을 찾습니다》 판매 개시 (2027-01-01)

《치즈도둑을 찾습니다》 소장판 전자책이 유페이퍼에서 정식 판매를 시작했습니다. 판매 페이지에서 실제로 확인한 값만 넣었습니다.

- 판매 페이지 — `https://gloriaglorystory.upaper.kr/content/1236017` (제목 `치즈도둑을 찾습니다` · 저자명 `글로리아글로리(GloriaGlory)` · 출판사 `유페이퍼` · ISBN `9791144467897`(표기 979-11-444-6789-7) · 출판일 2027-01-06 · **2,000원 구매** · EPUB 스트리밍 1.5MB · 미리보기/목차 13개)
- 작가 페이퍼 — `https://gloriaglorystory.upaper.kr` (채널명 `gloriaglorystory 페이퍼` · 새로운 콘텐츠에 《치즈도둑을 찾습니다》 2,000원 등록)
- `news-data.js` 맨 위에 `2027-01-01-upaper-cheese-thief-sale` 소식(`category: "book"`) 추가, `META.updated`를 `2027-01-01`로 갱신. `index.html`·`news.html`은 `news-data.js?v=10`.
- `images/upaper-cheese-thief-cover.jpg` — 유페이퍼 판매 페이지의 실제 표지(`https://upaper.kr/cover/1236017/Cover_W600.jpg`, 600×857, 약 123KB).
- `index.html` — 《치즈 도둑을 찾습니다》 작품 카드에 유페이퍼 전자책 직통 링크(`.card-ebook` / `.btn-ebook`, `2,000원`) 추가, `styles.css?v=34`.
- `styles.css` 맨 끝 — `.card-ebook` · `.btn-ebook`(기존 `.btn-lang` 알약 톤) 추가.
- 미확인 유통처(교보·예스24 등)는 넣지 않았습니다.

## 배포

GitHub Pages — `main` 브랜치 루트(`/`)에서 게시합니다.

> 스타일을 고친 뒤에는 `index.html`(그리고 `en/*.html`)의 `styles.css?v=14`, `en/*.html`의 `en.css?v=4` 숫자를 올려 주세요.
> (GitHub Pages가 CSS를 10분간 캐시하기 때문입니다.)

## 음원 임시 중지 (2026-12-14 ~ 정식 발매 전)

사운드프레스 정식 음원 발매 심사(발매 예정 2027-01-22) 기간 동안 사이트에서 OST가 재생되지 않습니다.

- `audio/*.mp3`, `ost/audio/*.mp3`(93개)는 저장소에서 빼 두었습니다 → 직접 URL 재생 불가(404).
  원본은 워크스페이스의 `work/gloria-site-audio-backup/`(MANIFEST.md에 sha256)에 있고 git 이력에도 남아 있습니다.
- 14개 페이지(`index.html`, `ost/index.html`, `ost/vip-*.html`, `en/index.html`, `en/cheese-thief.html`, `en/gym-shower.html`, `ja/cheese-thief.html`, `zh/cheese-thief.html`)가
  `audio-hold.js`를 불러옵니다. 이 스크립트가 재생 버튼·진행바를 잠그고, 페이지 맨 위에
  "정규 1집 정식 발매" 띠를 띄우며, 플레이어 문구를 발매 안내로 바꿉니다.
  띠 문구는 페이지 언어(`html lang`)에 따라 한국어·영어·일본어·중국어로 나옵니다.
- 곡 목록·표지·설명은 그대로 두었습니다(발매 예정 카탈로그).
- 되살리기: `bash work/gloria-site-audio-backup/restore-audio.sh` (자세한 절차는 같은 폴더의 RESTORE.md).
- 30~60초 미리듣기만 열고 싶으면 mp3를 잘라 preview 파일로 넣고 `audio-hold.js` 줄만 지우면 됩니다.

## 방문자 통계 (Google Analytics 4, 2026-12-14)

16개 HTML 페이지 모두 `<head>` 맨 위에 gtag.js 스니펫이 들어 있고, 측정 ID는 **`G-0PP29PP5Z4`** 입니다.

- GA 계정 `GloriaGlory Story` · 속성 `gloriaglory-story.github.io`(보고 시간대 GMT+09:00, 통화 KRW) · 웹 스트림 `글로리아 작가 홈`(스트림 ID `16546851809`)
- 보는 곳: https://analytics.google.com/ → **보고서 > 실시간** (지금 접속) 또는 **참여도 > 개요** (일별 방문자·조회수). 무료.
- 새 페이지를 추가할 때도 같은 스니펫을 `<head>` 맨 위에 넣어 주세요.
- 약관상 사이트에 쿠키·애널리틱스 사용을 알리는 개인정보 안내가 필요합니다(아직 없음).
