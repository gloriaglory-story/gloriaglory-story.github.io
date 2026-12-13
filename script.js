(function () {
  "use strict";

  var modal = document.getElementById("taste-modal");
  if (!modal) return;

  var bodyEl = document.getElementById("modal-body");
  var titleEl = document.getElementById("modal-title");
  var subEl = document.getElementById("modal-sub");
  var closeBtn = modal.querySelector(".modal-close");
  var inner = modal.querySelector(".modal-inner");
  var linkEl = modal.querySelector(".modal-link a");
  var DEFAULT_LINK = "https://www.postype.com/@gloriaglory-story";
  var opener = null;

  /* ---------- 작품 공식 OST 플레이어 ---------- */
  var player = document.getElementById("ost-player");
  var audio = document.getElementById("ost-audio");
  var toggleBtn = document.getElementById("ost-toggle");
  var rangeEl = document.getElementById("ost-range");
  var curEl = document.getElementById("ost-cur");
  var durEl = document.getElementById("ost-dur");
  var trackEl = document.getElementById("ost-track");
  var genreEl = document.getElementById("ost-genre");
  var noteEl = document.getElementById("ost-note");

  var trackSrc = null;      // 지금 모달에 걸린 곡
  var seeking = false;      // 슬라이더를 잡고 있는 동안 timeupdate 무시
  var pendingSeekPct = null; // 메타데이터 전에 옮긴 재생 위치

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" + s : String(s));
  }

  function setPlaying(flag) {
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-playing", flag);
      toggleBtn.setAttribute("aria-label", flag ? "OST 일시정지" : "OST 재생");
    }
    if (player) player.classList.toggle("is-playing", flag);
  }

  function setPct(pct) {
    if (!rangeEl) return;
    if (pct < 0) pct = 0;
    if (pct > 100) pct = 100;
    rangeEl.value = String(pct);
    rangeEl.style.setProperty("--ost-pct", pct + "%");
  }

  function resetProgress() {
    setPct(0);
    if (curEl) curEl.textContent = "0:00";
  }

  function showNote(text) {
    if (!noteEl) return;
    noteEl.textContent = text;
    noteEl.hidden = false;
  }

  function clearNote() {
    if (!noteEl) return;
    noteEl.textContent = "";
    noteEl.hidden = true;
  }

  // 어느 경로로 닫히든 재생 중인 OST는 반드시 멈춘다 (pause + 처음으로)
  function stopAudio() {
    if (!audio) return;
    try { audio.pause(); } catch (e) {}
    try { audio.currentTime = 0; } catch (e) {}
    pendingSeekPct = null;
    setPlaying(false);
    resetProgress();
  }

  function setupTrack(src, title, genre) {
    if (!player || !audio) return;

    stopAudio();
    clearNote();
    trackSrc = src || null;

    if (!trackSrc) {
      player.hidden = true;
      return;
    }

    player.hidden = false;

    if (trackEl) {
      trackEl.textContent = title ? title + " · OST" : "작품 공식 OST";
      trackEl.setAttribute("title", trackEl.textContent);
    }
    if (genreEl) genreEl.textContent = genre || "";
    resetProgress();

    // 곡이 바뀔 때만 소스를 갈아 끼운다 (같은 곡을 다시 열면 그대로 재사용)
    if (audio.getAttribute("src") !== trackSrc) {
      audio.setAttribute("src", trackSrc);
      if (durEl) durEl.textContent = "--:--";
    } else if (durEl) {
      // 이미 받아 둔 곡이면 길이를 그대로 보여 준다
      durEl.textContent = isFinite(audio.duration) ? fmtTime(audio.duration) : "--:--";
    }
  }

  function togglePlay() {
    if (!audio || !trackSrc) return;
    clearNote();

    if (audio.paused) {
      var promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(function () {
          setPlaying(true);
        }).catch(function () {
          setPlaying(false);
          showNote("음원을 불러오지 못했어요. 잠시 후 다시 눌러 주세요.");
        });
      } else {
        setPlaying(true);
      }
    } else {
      audio.pause();
    }
  }

  function commitSeek() {
    if (!audio) { seeking = false; return; }
    var pct = parseFloat(rangeEl ? rangeEl.value : "0") || 0;

    if (isFinite(audio.duration) && audio.duration > 0) {
      try { audio.currentTime = (pct / 100) * audio.duration; } catch (e) {}
      if (curEl) curEl.textContent = fmtTime(audio.currentTime);
      pendingSeekPct = null;
    } else {
      // 아직 메타데이터가 없으면(재생 전) 재생이 시작될 때 반영한다
      pendingSeekPct = pct;
      if (curEl) curEl.textContent = "0:00";
    }
    seeking = false;
  }

  if (audio && toggleBtn) {
    toggleBtn.addEventListener("click", togglePlay);

    audio.addEventListener("play", function () {
      setPlaying(true);
      clearNote();
    });
    audio.addEventListener("pause", function () {
      setPlaying(false);
    });
    audio.addEventListener("ended", function () {
      try { audio.currentTime = 0; } catch (e) {}
      resetProgress();
      setPlaying(false);
    });
    audio.addEventListener("loadedmetadata", function () {
      if (durEl && isFinite(audio.duration)) durEl.textContent = fmtTime(audio.duration);
      if (pendingSeekPct !== null && isFinite(audio.duration) && audio.duration > 0) {
        try { audio.currentTime = (pendingSeekPct / 100) * audio.duration; } catch (e) {}
        if (curEl) curEl.textContent = fmtTime(audio.currentTime);
        pendingSeekPct = null;
      }
    });
    audio.addEventListener("timeupdate", function () {
      if (seeking || !isFinite(audio.duration) || audio.duration <= 0) return;
      var pct = (audio.currentTime / audio.duration) * 100;
      setPct(pct);
      if (curEl) curEl.textContent = fmtTime(audio.currentTime);
    });
    audio.addEventListener("error", function () {
      if (!audio.getAttribute("src")) return;
      setPlaying(false);
      showNote("음원을 불러오지 못했어요. 잠시 후 다시 눌러 주세요.");
    });
  }

  if (rangeEl) {
    rangeEl.addEventListener("input", function () {
      seeking = true;
      var pct = parseFloat(rangeEl.value) || 0;
      rangeEl.style.setProperty("--ost-pct", pct + "%");
      if (curEl && audio && isFinite(audio.duration) && audio.duration > 0) {
        curEl.textContent = fmtTime((pct / 100) * audio.duration);
      }
    });
    rangeEl.addEventListener("change", commitSeek);
    rangeEl.addEventListener("pointerup", function () {
      if (seeking) commitSeek();
    });
    rangeEl.addEventListener("keyup", function () {
      if (seeking) commitSeek();
    });
    rangeEl.addEventListener("blur", function () {
      if (seeking) commitSeek();
    });
  }

  /* ---------- 1화 맛보기 모달 ---------- */

  function openTaste(id, trigger) {
    var tpl = document.getElementById(id);
    if (!tpl || !bodyEl) return;

    titleEl.textContent = tpl.dataset.title || "";
    subEl.textContent = tpl.dataset.sub ? "1화 · " + tpl.dataset.sub : "";
    while (bodyEl.firstChild) bodyEl.removeChild(bodyEl.firstChild);
    bodyEl.appendChild(tpl.content.cloneNode(true));
    if (inner) inner.scrollTop = 0;

    // 작품별 바로가기 (없으면 포스타입 채널로)
    if (linkEl) linkEl.setAttribute("href", tpl.dataset.url || DEFAULT_LINK);

    // 다른 작품으로 넘어올 때도 이전 곡은 확실히 멈춘다
    setupTrack(tpl.dataset.ost, tpl.dataset.title, tpl.dataset.ostGenre);

    opener = trigger || null;

    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
      modal.classList.add("is-fallback");
    }
    document.body.classList.add("is-locked");
  }

  function closeTaste() {
    stopAudio();

    if (typeof modal.close === "function" && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute("open");
      modal.classList.remove("is-fallback");
      document.body.classList.remove("is-locked");
      if (opener && opener.focus) opener.focus();
    }
  }

  document.querySelectorAll("[data-target]").forEach(function (el) {
    el.addEventListener("click", function () {
      openTaste(el.getAttribute("data-target"), el);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeTaste);

  // 바깥(백드롭) 클릭 시 닫기 — dialog 자신이 클릭 대상일 때만
  modal.addEventListener("click", function (event) {
    if (event.target !== modal) return;
    var rect = modal.getBoundingClientRect();
    var inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) closeTaste();
  });

  // ESC 로 닫힌 경우를 포함해 상태 정리 + 포커스 복귀 + OST 정지
  modal.addEventListener("close", function () {
    stopAudio();
    document.body.classList.remove("is-locked");
    if (opener && typeof opener.focus === "function") opener.focus();
  });
})();
