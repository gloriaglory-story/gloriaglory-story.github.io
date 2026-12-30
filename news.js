/* ============================================================================
   news.js — 소식 게시판(news.html) + 작가 홈 최신 소식 3건(index.html)
   news-data.js 의 window.GLORIA_NEWS 를 읽어 날짜 최신순으로 그립니다.
   ========================================================================== */
(function () {
  "use strict";

  var META = window.GLORIA_NEWS_META || { updated: "", categories: [] };
  var RAW = window.GLORIA_NEWS || [];
  var WEEK = ["일", "월", "화", "수", "목", "금", "토"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function dateParts(str) {
    var p = String(str || "").split("-");
    var y = parseInt(p[0], 10) || 0;
    var m = parseInt(p[1], 10) || 1;
    var d = parseInt(p[2], 10) || 1;
    var dt = new Date(y, m - 1, d);
    return { y: y, m: m, d: d, dow: WEEK[dt.getDay()] };
  }

  function sortItems(list) {
    return list.slice().sort(function (a, b) {
      if (a.date === b.date) return 0;
      return a.date < b.date ? 1 : -1;
    });
  }

  function catLabel(id) {
    var cats = META.categories || [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].id === id) return cats[i].label;
    }
    return id;
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url || "");
  }

  function linksHTML(links) {
    if (!links || !links.length) return "";
    var out = '<ul class="news-links">';
    for (var i = 0; i < links.length; i++) {
      var l = links[i];
      var ext = isExternal(l.url);
      out += '<li><a class="news-link" href="' + esc(l.url) + '"' +
        (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" +
        esc(l.label) +
        '<span class="news-link-arr" aria-hidden="true">' + (ext ? "↗" : "→") + "</span></a></li>";
    }
    return out + "</ul>";
  }

  function bodyHTML(body) {
    if (!body || !body.length) return "";
    var out = "";
    for (var i = 0; i < body.length; i++) out += "<p>" + esc(body[i]) + "</p>";
    return out;
  }

  function galleryList(it) {
    if (it.images && it.images.length) return it.images;
    if (it.image) return [{ src: it.image, alt: it.imageAlt || "", caption: it.imageCaption || "" }];
    return [];
  }

  function coverHTML(it) {
    var g = galleryList(it);
    if (!g.length) return "";
    if (g.length > 1) {
      var out = '<span class="news-cover is-duo">';
      for (var i = 0; i < 2; i++) {
        out += '<img src="' + esc(g[i].src) + '" alt="' + esc(g[i].alt || "") + '" loading="lazy">';
      }
      return out + "</span>";
    }
    return '<span class="news-cover"><img src="' + esc(it.image) + '" alt="' +
      esc(it.imageAlt || "") + '" width="56" height="72" loading="lazy"></span>';
  }

  function detailCoverHTML(it) {
    var g = galleryList(it);
    if (!g.length) return "";
    var out = '<div class="news-detail-gallery' + (g.length > 1 ? " is-multi" : "") + '">';
    for (var i = 0; i < g.length; i++) {
      out += '<figure class="news-detail-cover"><img src="' + esc(g[i].src) + '" alt="' +
        esc(g[i].alt || "") + '" width="520" height="673" loading="lazy">' +
        (g[i].caption ? '<figcaption>' + esc(g[i].caption) + "</figcaption>" : "") +
        "</figure>";
    }
    return out + "</div>";
  }

  /* ---------------- 작가 홈: 최신 3건 미리보기 ---------------- */

  function renderHome(listEl) {
    var items = sortItems(RAW).slice(0, 3);
    var html = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var p = dateParts(it.date);
      var homeHref = it.homeUrl ? it.homeUrl : ("news.html#" + it.id);
      html +=
        '<li class="news-item is-compact">' +
          '<a class="home-news-link" href="' + esc(homeHref) + '">' +
            '<span class="news-date" aria-hidden="true">' +
              '<span class="d-day">' + pad2(p.m) + "." + pad2(p.d) + "</span>" +
              '<span class="d-ym">' + p.y + " · " + p.dow + "</span>" +
            "</span>" +
            '<span class="news-item-main' + (it.image ? " has-cover" : "") + (galleryList(it).length > 1 ? " has-duo" : "") + '">' +
              coverHTML(it) +
              '<span class="news-item-text">' +
                '<span class="news-cat is-' + esc(it.category) + '">' + esc(catLabel(it.category)) + "</span>" +
                '<span class="news-title">' + esc(it.title) + "</span>" +
                '<span class="news-summary">' + esc(it.summary) + "</span>" +
              "</span>" +
            "</span>" +
            '<span class="home-news-arrow" aria-hidden="true">→</span>' +
          "</a>" +
        "</li>";
    }
    listEl.innerHTML = html;
  }

  /* ---------------- 소식 게시판 ---------------- */

  function renderBoard(listEl, chipsEl, countEl, emptyEl) {
    var items = sortItems(RAW);
    var activeCat = "all";

    /* 개수 집계 */
    var counts = { all: items.length };
    for (var c = 0; c < items.length; c++) {
      counts[items[c].category] = (counts[items[c].category] || 0) + 1;
    }

    /* 분류 칩 */
    var chipsHTML = "";
    var cats = META.categories || [];
    for (var k = 0; k < cats.length; k++) {
      var cat = cats[k];
      chipsHTML +=
        '<button class="chip" type="button" data-filter="' + esc(cat.id) + '" aria-pressed="' +
        (cat.id === "all" ? "true" : "false") + '">' +
        esc(cat.label) +
        '<span class="chip-count" aria-hidden="true">' + (counts[cat.id] || 0) + "</span></button>";
    }
    if (chipsEl) chipsEl.innerHTML = chipsHTML;

    /* 목록 */
    var listHTML = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var p = dateParts(it.date);
      var detailId = "news-body-" + it.id;
      var hasDetail = (it.body && it.body.length) || (it.links && it.links.length);
      listHTML +=
        '<li class="news-item" data-cat="' + esc(it.category) + '" data-id="' + esc(it.id) + '"' +
        (hasDetail ? "" : ' data-no-detail="1"') + ">" +
          '<button class="news-card-btn" type="button" aria-expanded="false" aria-controls="' + esc(detailId) + '">' +
            '<span class="news-date" aria-hidden="true">' +
              '<span class="d-day">' + pad2(p.m) + "." + pad2(p.d) + "</span>" +
              '<span class="d-ym">' + p.y + " · " + p.dow + "</span>" +
            "</span>" +
            '<span class="news-item-main' + (it.image ? " has-cover" : "") + (galleryList(it).length > 1 ? " has-duo" : "") + '">' +
              coverHTML(it) +
              '<span class="news-item-text">' +
                '<span class="news-cat is-' + esc(it.category) + '">' + esc(catLabel(it.category)) + "</span>" +
                '<span class="news-title" role="heading" aria-level="2">' + esc(it.title) + "</span>" +
                '<span class="news-summary">' + esc(it.summary) + "</span>" +
              "</span>" +
            "</span>" +
            '<span class="news-toggle" aria-hidden="true">+</span>' +
          "</button>" +
          '<div class="news-detail" id="' + esc(detailId) + '" hidden>' +
            '<div class="news-detail-inner">' +
              '<p class="sr-only">' + esc(it.date) + " · " + esc(catLabel(it.category)) + "</p>" +
              detailCoverHTML(it) +
              bodyHTML(it.body) +
              linksHTML(it.links) +
            "</div>" +
          "</div>" +
        "</li>";
    }
    listEl.innerHTML = listHTML;

    function updateCount() {
      if (!countEl) return;
      var label = activeCat === "all" ? "전체" : catLabel(activeCat);
      countEl.textContent = label + " 소식 " + (counts[activeCat] || 0) + "건";
    }

    function setOpen(li, open) {
      var btn = li.querySelector(".news-card-btn");
      var detail = li.querySelector(".news-detail");
      if (!btn || !detail) return;
      if (open && li.getAttribute("data-no-detail")) return; // 본문 없는 항목
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      detail.hidden = !open;
    }

    function applyFilter(catId) {
      activeCat = catId;
      var nodes = listEl.querySelectorAll(".news-item");
      var visible = 0;
      for (var n = 0; n < nodes.length; n++) {
        var li = nodes[n];
        var show = activeCat === "all" || li.getAttribute("data-cat") === activeCat;
        li.hidden = !show;
        if (!show) setOpen(li, false);
        else visible++;
      }
      if (chipsEl) {
        var btns = chipsEl.querySelectorAll(".chip");
        for (var b = 0; b < btns.length; b++) {
          btns[b].setAttribute("aria-pressed", btns[b].getAttribute("data-filter") === activeCat ? "true" : "false");
        }
      }
      if (emptyEl) emptyEl.hidden = visible !== 0;
      updateCount();
    }

    /* 클릭: 분류 칩 · 아코디언 */
    if (chipsEl) {
      chipsEl.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest(".chip") : null;
        if (!btn) return;
        applyFilter(btn.getAttribute("data-filter"));
      });
    }

    listEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".news-card-btn") : null;
      if (!btn) return;
      var li = btn.closest(".news-item");
      if (!li) return;
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      if (!isOpen) {
        var opened = listEl.querySelectorAll('.news-card-btn[aria-expanded="true"]');
        for (var o = 0; o < opened.length; o++) {
          var oli = opened[o].closest(".news-item");
          if (oli && oli !== li) setOpen(oli, false);
        }
      }
      setOpen(li, !isOpen);
    });

    /* #id 로 들어오면 그 소식을 펼쳐서 보여 줌 */
    function openFromHash() {
      var id = decodeURIComponent((location.hash || "").replace(/^#/, ""));
      if (!id) return;
      var target = null;
      var nodes = listEl.querySelectorAll(".news-item");
      for (var n = 0; n < nodes.length; n++) {
        if (nodes[n].getAttribute("data-id") === id) { target = nodes[n]; break; }
      }
      if (!target) return;
      if (target.hidden) applyFilter("all");
      setOpen(target, true);
      if (target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    applyFilter("all");
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  }

  function init() {
    var homeEl = document.getElementById("home-news-list");
    if (homeEl) renderHome(homeEl);

    var listEl = document.getElementById("news-list");
    if (listEl) {
      renderBoard(
        listEl,
        document.getElementById("news-chips"),
        document.getElementById("news-count"),
        document.getElementById("news-empty")
      );
      var updatedEl = document.getElementById("news-updated");
      if (updatedEl && META.updated) {
        var up = dateParts(META.updated);
        updatedEl.textContent = "최신 소식 " + up.y + ". " + pad2(up.m) + ". " + pad2(up.d) + " (" + up.dow + ")";
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
