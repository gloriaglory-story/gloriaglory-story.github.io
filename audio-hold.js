/* ============================================================================
   audio-hold.js — 작가 홈 음원 임시 중지 (2026-12-14 ~ 2027년 1월 정식 발매 전)
   ----------------------------------------------------------------------------
   사운드프레스 정식 음원 발매 심사 기간 동안 사이트에서 음원이 재생되지 않게 막는다.
   · mp3 원본은 저장소에서 빠져 있고 work/gloria-site-audio-backup/ 에 보관돼 있다.
   · 이 파일 한 줄을 지우고 mp3를 되돌리면 예전 그대로 재생된다. (RESTORE.md 참고)
   · 잠금을 풀 때는 아래 HOLD 를 false 로 바꾸기만 해도 화면 잠금은 해제된다.
   ========================================================================== */
(function () {
  "use strict";

  var HOLD = true;
  if (!HOLD) return;

  var path1 = location.pathname.split("/")[1] || "";
  var isEn = path1 === "en" || document.documentElement.lang === "en";

  var BTN_SEL = [
    ".ost-btn", "#ost-toggle", "#rd-toggle",
    ".pl-btn", "#pl-toggle", "#pl-prev", "#pl-next",
    ".tr-btn", ".track-btn", ".sp-btn", ".sp-all", ".remix-all", ".btn-play",
    "[data-playall]", "#sp-all", "#remix-all", "#spinoff-all"
  ].join(",");

  var BANNER_HTML =
    '<div class="audio-hold" role="status" aria-live="polite">' +
      '<div class="audio-hold-in">' +
        '<span class="audio-hold-ico" aria-hidden="true">🎧</span>' +
        '<p class="audio-hold-txt">' +
          "<b>" + (isEn ? "Official OST release coming January 2027" : "정식 음원 발매 준비 중입니다") + "</b>" +
          '<span class="audio-hold-sub">' +
            (isEn
              ? "Audio playback is paused while the official release is prepared — the tracklist below is just a preview."
              : "2027년 1월 공개 예정 · 지금은 곡 목록과 표지만 미리 보실 수 있어요") +
          "</span>" +
        "</p>" +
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
    "@media(max-width:480px){.audio-hold-in{padding:10px 14px;gap:8px}",
    ".audio-hold-ico{width:24px;height:24px;font-size:12px}",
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
          b.title = isEn
            ? "Official OST release coming January 2027"
            : "정식 음원 발매 준비 중입니다 (2027년 1월 공개 예정)";
        }
      }
    }
    var ranges = scope.querySelectorAll("input[type=range]");
    for (var j = 0; j < ranges.length; j++) ranges[j].disabled = true;
  }

  /* 4) 플레이어 문구를 발매 안내로 바꾼다 */
  function relabel() {
    var plTitle = document.getElementById("pl-title");
    if (plTitle) plTitle.textContent = isEn
      ? "Audio starts with the official release (Jan 2027)"
      : "정식 음원 발매 후 재생됩니다 (2027년 1월)";

    var labels = document.querySelectorAll(".ost-label");
    for (var i = 0; i < labels.length; i++) {
      labels[i].textContent = isEn ? "Official OST · coming Jan 2027" : "작품 공식 OST · 발매 준비 중";
    }

    var note = document.getElementById("list-note");
    if (note) {
      var b = note.querySelector("b");
      var count = b ? b.textContent : "";
      note.textContent = isEn
        ? "All " + count + " tracks are listed below. Playback opens with the official release (January 2027)."
        : "아래 " + count + "곡 전곡은 정식 음원 발매(2027년 1월) 후 들으실 수 있습니다.";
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
