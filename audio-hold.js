/* ============================================================================
   audio-hold.js — 작가 홈 음원 임시 중지 (2026-12-14 ~ 정규 1집 보호 기간)
   ----------------------------------------------------------------------------
   《치즈도둑을 찾습니다》 정규 1집이 2026-12-15 디스트로키드(DistroKid)로 정식 발매됐다.
   사이트 안의 무료 mp3 재생은 정식 음원 보호를 위해 계속 닫아 두고,
   대신 상단 띠배너와 플레이어 안내를 정식 음원 직통 링크
   (Spotify · Apple Music · YouTube Music)로 보낸다.
   · mp3 원본은 저장소에서 빠져 있고 work/gloria-site-audio-backup/ 에 보관돼 있다.
   · 이 파일 한 줄을 지우고 mp3를 되돌리면 예전 그대로 재생된다. (RESTORE.md 참고)
   · 잠금을 풀 때는 아래 HOLD 를 false 로 바꾸기만 해도 화면 잠금은 해제된다.
   ========================================================================== */
(function () {
  "use strict";

  var HOLD = true;
  if (!HOLD) return;

  var path1 = location.pathname.split("/")[1] || "";
  var pageLang = (document.documentElement.lang || "").toLowerCase();
  var isEn = path1 === "en" || pageLang === "en";
  var isJa = pageLang === "ja";
  var isZh = pageLang.indexOf("zh") === 0;

  /* 한국어 · 영어 · 일본어 · 중국어(간체) 문구 선택 */
  function tr(ko, en, ja, zh) {
    return isJa ? ja : isZh ? zh : isEn ? en : ko;
  }

  var BTN_SEL = [
    ".ost-btn", "#ost-toggle", "#rd-toggle",
    ".pl-btn", "#pl-toggle", "#pl-prev", "#pl-next",
    ".tr-btn", ".track-btn", ".sp-btn", ".sp-all", ".remix-all", ".btn-play",
    "[data-playall]", "#sp-all", "#remix-all", "#spinoff-all"
  ].join(",");

  /* 정식 공개된 3대 플랫폼 직통 링크 (2026-12-16 공개 확인) */
  var STREAM_LINKS = [
    { key: "spotify", name: "Spotify", url: "https://open.spotify.com/album/4rc7vZyZGjtYl3q9cOFrGh" },
    { key: "apple", name: "Apple Music", url: "https://music.apple.com/album/6847511684" },
    { key: "youtube", name: "YouTube Music", url: "https://music.youtube.com/playlist?list=OLAK5uy_ko9ufkk5opPuJcc432eeHNSFqglKBeToU" }
  ];

  var STREAM_HTML = "";
  for (var s = 0; s < STREAM_LINKS.length; s++) {
    STREAM_HTML +=
      '<a class="audio-hold-link is-' + STREAM_LINKS[s].key + '" href="' + STREAM_LINKS[s].url +
      '" target="_blank" rel="noopener"><i class="audio-hold-dot" aria-hidden="true"></i>' +
      STREAM_LINKS[s].name + "</a>";
  }

  /* 《치즈도둑을 찾습니다》 정규 1집 1시간 풀 영상 (YouTube · 2026-12-20 공개) */
  var FULL_VIDEO_URL = "https://youtu.be/i2YbD3NBjVQ";
  var FULL_VIDEO_HTML =
    '<a class="audio-hold-link is-fullvideo" href="' + FULL_VIDEO_URL + '" target="_blank" rel="noopener">' +
    '<span class="audio-hold-play" aria-hidden="true">▶</span>' +
    tr("1시간 풀 영상", "1-Hour Full Video", "1時間フル動画", "1小时完整版") + "</a>";

  var BANNER_HTML =
    '<div class="audio-hold" role="status" aria-live="polite">' +
      '<div class="audio-hold-in">' +
        '<span class="audio-hold-ico" aria-hidden="true">🎧</span>' +
        '<p class="audio-hold-txt">' +
          "<b>" + tr(
            "정규 1집 《치즈도둑을 찾습니다》 정식 발매!",
            "Our 1st full-length album &ldquo;The Cheese Thief&rdquo; is out now!",
            "1stアルバム『チーズ泥棒を探しています』配信中！",
            "首张正规专辑《寻找芝士小偷》已正式发行！") + "</b>" +
          '<span class="audio-hold-sub">' +
            tr(
              "정식 음원 세 곳에서 바로 들으세요",
              "Listen now on all three",
              "3つの配信サービスで今すぐ聴けます",
              "可在三个平台立即收听") +
          "</span>" +
        "</p>" +
        '<span class="audio-hold-links">' + STREAM_HTML + FULL_VIDEO_HTML + "</span>" +
      "</div>" +
    "</div>";

  var CSS = [
    ".audio-hold{position:relative;z-index:60;background:linear-gradient(180deg,#FDF7EF,#F6EADB);",
    "border-bottom:1px solid #E8DACA;color:#4A3A2E;font-family:inherit;-webkit-font-smoothing:antialiased}",
    ".audio-hold-in{max-width:1080px;margin:0 auto;padding:11px 18px;display:flex;align-items:center;",
    "justify-content:center;gap:11px;flex-wrap:wrap;text-align:center}",
    ".audio-hold-ico{flex:0 0 auto;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;",
    "background:#fff;border:1px solid #E8DACA;font-size:14px;box-shadow:0 1px 2px rgba(120,86,55,.08)}",
    ".audio-hold-txt{margin:0;font-size:13.5px;line-height:1.5;letter-spacing:-.01em}",
    ".audio-hold-txt b{font-weight:700;color:#9C6B45}",
    ".audio-hold-sub{display:block;font-size:12.5px;color:#8B7863;margin-top:2px}",
    ".audio-hold-links{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px}",
    ".audio-hold-link{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:5px 11px;",
    "border-radius:999px;background:#fff;border:1px solid rgba(180,105,74,.3);color:#9C6B45;",
    "font-size:12px;font-weight:700;line-height:1.3;text-decoration:none;white-space:nowrap;",
    "box-shadow:0 1px 2px rgba(120,86,55,.08);transition:background .2s ease,border-color .2s ease,color .2s ease}",
    ".audio-hold-dot{flex:0 0 auto;width:7px;height:7px;border-radius:50%}",
    ".audio-hold-link.is-spotify{color:#0E6B3A;background:#E9F8EF;border-color:rgba(29,185,84,.38)}",
    ".audio-hold-link.is-spotify .audio-hold-dot{background:#1DB954}",
    ".audio-hold-link.is-apple{color:#B3123A;background:#FDEBEF;border-color:rgba(250,36,60,.26)}",
    ".audio-hold-link.is-apple .audio-hold-dot{background:#FA243C}",
    ".audio-hold-link.is-youtube{color:#B3261E;background:#FDEDEC;border-color:rgba(255,0,0,.22)}",
    ".audio-hold-link.is-youtube .audio-hold-dot{background:#FF0000}",
    ".audio-hold-link.is-fullvideo{color:#FFF;background:linear-gradient(135deg,#E5534B,#CF3A32);border-color:#BF3129;box-shadow:0 2px 8px rgba(198,40,40,.26)}",
    ".audio-hold-play{font-size:8px;line-height:1}",
    ".audio-hold-link:hover,.audio-hold-link:focus-visible{filter:brightness(.97);box-shadow:0 2px 6px rgba(120,86,55,.14)}",
    ".audio-hold-link.is-fullvideo:hover,.audio-hold-link.is-fullvideo:focus-visible{filter:brightness(1.05);box-shadow:0 3px 10px rgba(198,40,40,.32)}",
    /* 목록 한 줄 전체가 버튼인 경우(.tr-btn/.track-btn)는 글자를 살리고 재생 아이콘만 흐리게 */
    "html.audio-hold-on .tr-btn,html.audio-hold-on .track-btn{cursor:default;pointer-events:none}",
    "html.audio-hold-on .tr-btn i,html.audio-hold-on .track-btn i{opacity:.28;filter:grayscale(1)}",
    "html.audio-hold-on .tr-btn .eq,html.audio-hold-on .track-btn .eq{display:none}",
    /* 작은 재생 버튼·전체 듣기 버튼은 흐리게 */
    "html.audio-hold-on .ost-btn,html.audio-hold-on .pl-btn,html.audio-hold-on .sp-btn,",
    "html.audio-hold-on .sp-all,html.audio-hold-on .remix-all,html.audio-hold-on .btn-play,",
    "html.audio-hold-on [data-playall]{opacity:.5;cursor:default;pointer-events:none;filter:grayscale(.35)}",
    "html.audio-hold-on input[type=range]{opacity:.4;pointer-events:none}",
    "html.audio-hold-on .eq,html.audio-hold-on .is-playing .eq{display:none}",
    "@media(max-width:480px){.audio-hold-in{padding:10px 12px;gap:7px}",
    ".audio-hold-ico{width:24px;height:24px;font-size:12px}",
    ".audio-hold-links{width:100%;gap:5px}",
    ".audio-hold-link{font-size:11px;padding:5px 9px}",
    ".audio-hold-txt{font-size:12.5px}.audio-hold-sub{font-size:11.5px}}"
  ].join("");

  /* 1) 재생 자체를 막는다 — 페이지 스크립트가 언제 불러도 실패하게 */
  try {
    if (window.HTMLMediaElement) {
      var proto = HTMLMediaElement.prototype;
      var origPlay = proto.play;
      proto.play = function () {
        try { this.pause(); } catch (e) {}
        try {
          return Promise.reject(new DOMException("Audio is on hold until the official release.", "NotAllowedError"));
        } catch (e2) {
          return origPlay.apply(this, arguments);
        }
      };
      proto.load = function () { /* 소스 로드도 막는다 */ };
    }
  } catch (e) {}

  /* 2) 기존 <audio> 의 소스를 모두 떼어 낸다 */
  function strip(a) {
    if (!a) return;
    try { a.pause(); } catch (e) {}
    a.removeAttribute("src");
    a.setAttribute("preload", "none");
    while (a.firstChild) a.removeChild(a.firstChild);
  }

  function stripAll(root) {
    var list = (root || document).querySelectorAll("audio");
    for (var i = 0; i < list.length; i++) strip(list[i]);
  }

  /* 3) 재생 버튼·진행바 잠금 */
  function lockControls(root) {
    var scope = root || document;
    var btns = scope.querySelectorAll(BTN_SEL);
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.tagName === "BUTTON") {
        b.disabled = true;
        b.setAttribute("aria-disabled", "true");
        if (!b.title) {
          b.title = tr(
            "정규 1집 《치즈도둑을 찾습니다》 정식 발매 — Spotify · Apple Music · YouTube Music에서 감상하세요",
            "“The Cheese Thief” is out now — listen on Spotify, Apple Music & YouTube Music",
            "『チーズ泥棒を探しています』配信中 — Spotify · Apple Music · YouTube Music で聴けます",
            "《寻找芝士小偷》已正式发行 — 可在 Spotify · Apple Music · YouTube Music 收听");
        }
      }
    }
    var ranges = scope.querySelectorAll("input[type=range]");
    for (var j = 0; j < ranges.length; j++) ranges[j].disabled = true;
  }

  /* 4) 플레이어 문구를 발매 안내로 바꾼다 */
  function relabel() {
    var plTitle = document.getElementById("pl-title");
    if (plTitle) plTitle.textContent = tr(
      "정식 발매 — Spotify · Apple Music · YouTube Music에서 감상하세요",
      "Out now — listen on Spotify, Apple Music & YouTube Music",
      "配信中 — Spotify · Apple Music · YouTube Music で聴けます",
      "已正式发行 — 可在 Spotify · Apple Music · YouTube Music 收听");

    var labels = document.querySelectorAll(".ost-label");
    for (var i = 0; i < labels.length; i++) {
      labels[i].textContent = tr(
        "작품 공식 OST · 정규 1집 정식 발매",
        "Official OST · out now",
        "作品公式OST · 配信中",
        "作品官方OST · 已正式发行");
    }

    var note = document.getElementById("list-note");
    if (note) {
      var b = note.querySelector("b");
      var count = b ? b.textContent : "";
      note.textContent = isEn
        ? "All " + count + " tracks are listed below; playback on this site is paused for now. The 10-track album “The Cheese Thief” is out now on Spotify, Apple Music and YouTube Music."
        : isJa
          ? "下の" + count + "曲は、このサイトではしばらく再生をお休みしています。1stアルバム『チーズ泥棒を探しています』は Spotify · Apple Music · YouTube Music で配信中です。"
          : isZh
            ? "下方 " + count + " 首歌曲在本站暂停播放。首张正规专辑《寻找芝士小偷》已在 Spotify · Apple Music · YouTube Music 正式发行。"
            : "아래 " + count + "곡은 이 사이트에서 한동안 재생을 닫아 두었습니다. 《치즈도둑을 찾습니다》 정규 1집은 Spotify · Apple Music · YouTube Music에서 감상하세요.";
    }
  }

  function banner() {
    if (document.querySelector(".audio-hold")) return;
    var wrap = document.createElement("div");
    wrap.innerHTML = BANNER_HTML;
    var el = wrap.firstChild;
    var style = document.createElement("style");
    style.id = "audio-hold-style";
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
    document.body.insertBefore(el, document.body.firstChild);
  }

  function apply() {
    document.documentElement.classList.add("audio-hold-on");
    stripAll(document);
    lockControls(document);
    relabel();
    banner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }

  /* 5) 나중에 추가되거나 소스가 다시 붙는 <audio> 도 계속 감시 */
  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === "attributes" && m.target && m.target.tagName === "AUDIO") {
          if (m.target.hasAttribute("src")) strip(m.target);
        } else if (m.addedNodes) {
          for (var k = 0; k < m.addedNodes.length; k++) {
            var n = m.addedNodes[k];
            if (n.nodeType !== 1) continue;
            if (n.tagName === "AUDIO") strip(n);
            else if (n.querySelectorAll) {
              stripAll(n);
              lockControls(n);
            }
          }
        }
      }
    });
    document.addEventListener("DOMContentLoaded", function () {
      mo.observe(document.documentElement, {
        childList: true, subtree: true, attributes: true, attributeFilter: ["src"]
      });
    });
  } catch (e) {}
})();
