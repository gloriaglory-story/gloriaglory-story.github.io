/* ============================================================
   Gloria · English site (/en/) — one script for both page kinds
   1) Home: series preview modal + official OST player
   2) Reader: chapter tabs (Ep. 1–5) + official OST player
   ============================================================ */

(function () {
  "use strict";

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" + s : String(s));
  }

  /* ---------- shared: a single compact OST player ---------- */

  function makePlayer(cfg) {
    var audio = document.getElementById(cfg.audio);
    if (!audio) return null;

    var wrap = document.getElementById(cfg.wrap);
    var toggle = document.getElementById(cfg.toggle);
    var range = document.getElementById(cfg.range);
    var cur = document.getElementById(cfg.cur);
    var dur = document.getElementById(cfg.dur);
    var note = document.getElementById(cfg.note);

    var seeking = false;
    var pendingSeekPct = null;

    function setPlaying(flag) {
      if (toggle) {
        toggle.classList.toggle("is-playing", flag);
        toggle.setAttribute("aria-label", flag ? "Pause the OST" : "Play the OST");
      }
      if (wrap) wrap.classList.toggle("is-playing", flag);
    }

    function setPct(pct) {
      if (!range) return;
      if (pct < 0) pct = 0;
      if (pct > 100) pct = 100;
      range.value = String(pct);
      range.style.setProperty("--ost-pct", pct + "%");
    }

    function showNote(text) {
      if (!note) return;
      note.textContent = text;
      note.hidden = false;
    }

    function clearNote() {
      if (!note) return;
      note.textContent = "";
      note.hidden = true;
    }

    function stop() {
      try { audio.pause(); } catch (e) {}
      try { audio.currentTime = 0; } catch (e) {}
      pendingSeekPct = null;
      setPlaying(false);
      setPct(0);
      if (cur) cur.textContent = "0:00";
    }

    function togglePlay() {
      if (!audio.getAttribute("src")) return;
      clearNote();
      if (audio.paused) {
        var promise = audio.play();
        if (promise && typeof promise.then === "function") {
          promise.then(function () { setPlaying(true); }).catch(function () {
            setPlaying(false);
            showNote("The track could not be loaded. Please try again in a moment.");
          });
        } else {
          setPlaying(true);
        }
      } else {
        audio.pause();
      }
    }

    function commitSeek() {
      var pct = parseFloat(range ? range.value : "0") || 0;
      if (isFinite(audio.duration) && audio.duration > 0) {
        try { audio.currentTime = (pct / 100) * audio.duration; } catch (e) {}
        if (cur) cur.textContent = fmtTime(audio.currentTime);
        pendingSeekPct = null;
      } else {
        pendingSeekPct = pct;
        if (cur) cur.textContent = "0:00";
      }
      seeking = false;
    }

    if (toggle) toggle.addEventListener("click", togglePlay);

    audio.addEventListener("play", function () { setPlaying(true); clearNote(); });
    audio.addEventListener("pause", function () { setPlaying(false); });
    audio.addEventListener("ended", function () {
      try { audio.currentTime = 0; } catch (e) {}
      setPlaying(false);
      setPct(0);
      if (cur) cur.textContent = "0:00";
    });
    audio.addEventListener("loadedmetadata", function () {
      if (dur && isFinite(audio.duration)) dur.textContent = fmtTime(audio.duration);
      if (pendingSeekPct !== null && isFinite(audio.duration) && audio.duration > 0) {
        try { audio.currentTime = (pendingSeekPct / 100) * audio.duration; } catch (e) {}
        if (cur) cur.textContent = fmtTime(audio.currentTime);
        pendingSeekPct = null;
      }
    });
    audio.addEventListener("timeupdate", function () {
      if (seeking || !isFinite(audio.duration) || audio.duration <= 0) return;
      setPct((audio.currentTime / audio.duration) * 100);
      if (cur) cur.textContent = fmtTime(audio.currentTime);
    });
    audio.addEventListener("error", function () {
      if (!audio.getAttribute("src")) return;
      setPlaying(false);
      showNote("The track could not be loaded. Please try again in a moment.");
    });

    if (range) {
      range.addEventListener("input", function () {
        seeking = true;
        var pct = parseFloat(range.value) || 0;
        range.style.setProperty("--ost-pct", pct + "%");
        if (cur && isFinite(audio.duration) && audio.duration > 0) {
          cur.textContent = fmtTime((pct / 100) * audio.duration);
        }
      });
      range.addEventListener("change", commitSeek);
      range.addEventListener("pointerup", function () { if (seeking) commitSeek(); });
      range.addEventListener("keyup", function () { if (seeking) commitSeek(); });
      range.addEventListener("blur", function () { if (seeking) commitSeek(); });
    }

    return { stop: stop, setTrack: function (src, title, genre) {
      stop();
      clearNote();
      if (!src) {
        if (wrap) wrap.hidden = true;
        return;
      }
      if (wrap) wrap.hidden = false;
      if (cfg.track) {
        var t = document.getElementById(cfg.track);
        if (t) {
          t.textContent = title ? title + " · Official OST" : "Official OST";
          t.setAttribute("title", t.textContent);
        }
      }
      if (cfg.genre) {
        var g = document.getElementById(cfg.genre);
        if (g) g.textContent = genre || "";
      }
      if (cur) cur.textContent = "0:00";
      setPct(0);
      if (audio.getAttribute("src") !== src) {
        audio.setAttribute("src", src);
        if (dur) dur.textContent = "--:--";
      } else if (dur) {
        dur.textContent = isFinite(audio.duration) ? fmtTime(audio.duration) : "--:--";
      }
    }};
  }

  /* ============================================================
     1) HOME — series preview modal
     ============================================================ */

  var modal = document.getElementById("taste-modal");
  if (modal) (function () {
    var bodyEl = document.getElementById("modal-body");
    var titleEl = document.getElementById("modal-title");
    var subEl = document.getElementById("modal-sub");
    var footEl = document.getElementById("modal-foot");
    var closeBtn = modal.querySelector(".modal-close");
    var inner = modal.querySelector(".modal-inner");
    var opener = null;

    var player = makePlayer({
      wrap: "ost-player", audio: "ost-audio", toggle: "ost-toggle",
      range: "ost-range", cur: "ost-cur", dur: "ost-dur", note: "ost-note",
      track: "ost-track", genre: "ost-genre"
    });

    function openTaste(id, trigger) {
      var tpl = document.getElementById(id);
      if (!tpl || !bodyEl) return;

      titleEl.textContent = tpl.dataset.title || "";
      subEl.textContent = tpl.dataset.sub || "";
      while (bodyEl.firstChild) bodyEl.removeChild(bodyEl.firstChild);
      bodyEl.appendChild(tpl.content.cloneNode(true));
      if (inner) inner.scrollTop = 0;

      if (footEl) {
        footEl.textContent = tpl.dataset.foot || footEl.dataset.default || "";
      }
      if (player) player.setTrack(tpl.dataset.ost, tpl.dataset.title, tpl.dataset.ostGenre);

      opener = trigger || null;
      if (typeof modal.showModal === "function") {
        if (!modal.open) modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
      document.body.classList.add("is-locked");
    }

    function closeTaste() {
      if (player) player.stop();
      if (typeof modal.close === "function" && modal.open) {
        modal.close();
      } else {
        modal.removeAttribute("open");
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

    modal.addEventListener("click", function (event) {
      if (event.target !== modal) return;
      var rect = modal.getBoundingClientRect();
      var inside =
        event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) closeTaste();
    });

    modal.addEventListener("close", function () {
      if (player) player.stop();
      document.body.classList.remove("is-locked");
      if (opener && typeof opener.focus === "function") opener.focus();
    });
  })();

  /* ============================================================
     2) READER — chapter tabs + OST
     ============================================================ */

  var chapters = Array.prototype.slice.call(document.querySelectorAll("[data-chapter]"));
  if (chapters.length) (function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
    var bar = document.querySelector(".tabbar");
    var current = 0;

    function show(index, opts) {
      if (index < 0 || index >= chapters.length) return;
      current = index;
      chapters.forEach(function (ch, i) {
        if (i === index) ch.removeAttribute("hidden");
        else ch.setAttribute("hidden", "");
      });
      tabs.forEach(function (tab, i) {
        tab.setAttribute("aria-selected", i === index ? "true" : "false");
        tab.tabIndex = i === index ? 0 : -1;
      });

      var id = chapters[index].id;
      if (opts && opts.hash !== false && history.replaceState) {
        history.replaceState(null, "", "#" + id);
      }

      // 탭을 누르면 본문 첫 줄로, 첫 진입이면 그대로 둔다
      if (opts && opts.scroll) {
        var top = chapters[index].getBoundingClientRect().top + window.pageYOffset;
        var barH = bar ? bar.getBoundingClientRect().height : 0;
        window.scrollTo({ top: Math.max(0, top - barH - 64), behavior: "smooth" });
      }

      // 활성 탭이 가로 스크롤 밖이면 안으로 당긴다
      var activeTab = tabs[index];
      if (activeTab && bar) {
        var box = activeTab.getBoundingClientRect();
        var vis = bar.getBoundingClientRect();
        if (box.left < vis.left + 8 || box.right > vis.right - 8) {
          activeTab.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
        }
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        show(i, { scroll: true });
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" && i < tabs.length - 1) { tabs[i + 1].focus(); show(i + 1); }
        if (e.key === "ArrowLeft" && i > 0) { tabs[i - 1].focus(); show(i - 1); }
      });
    });

    document.querySelectorAll("[data-goto]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        show(parseInt(btn.getAttribute("data-goto"), 10), { scroll: true });
      });
    });

    var start = 0;
    var hash = (location.hash || "").replace("#", "");
    chapters.forEach(function (ch, i) {
      if (ch.id === hash) start = i;
    });
    show(start);

    var readerPlayer = makePlayer({
      wrap: "rd-player", audio: "rd-audio", toggle: "rd-toggle",
      range: "rd-range", cur: "rd-cur", dur: "rd-dur", note: "rd-note",
      track: "rd-track", genre: "rd-genre"
    });
    if (readerPlayer) {
      var audioEl = document.getElementById("rd-audio");
      if (audioEl) {
        var src = audioEl.getAttribute("src");
        if (src) readerPlayer.setTrack(src, audioEl.getAttribute("data-title"), audioEl.getAttribute("data-genre"));
      }
    }
  })();
})();
