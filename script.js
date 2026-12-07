(function () {
  "use strict";

  var modal = document.getElementById("taste-modal");
  if (!modal) return;

  var bodyEl = document.getElementById("modal-body");
  var titleEl = document.getElementById("modal-title");
  var subEl = document.getElementById("modal-sub");
  var closeBtn = modal.querySelector(".modal-close");
  var inner = modal.querySelector(".modal-inner");
  var opener = null;

  function openTaste(id, trigger) {
    var tpl = document.getElementById(id);
    if (!tpl || !bodyEl) return;

    titleEl.textContent = tpl.dataset.title || "";
    subEl.textContent = tpl.dataset.sub ? "1화 · " + tpl.dataset.sub : "";
    while (bodyEl.firstChild) bodyEl.removeChild(bodyEl.firstChild);
    bodyEl.appendChild(tpl.content.cloneNode(true));
    if (inner) inner.scrollTop = 0;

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

  // ESC 로 닫힌 경우를 포함해 상태 정리 + 포커스 복귀
  modal.addEventListener("close", function () {
    document.body.classList.remove("is-locked");
    if (opener && typeof opener.focus === "function") opener.focus();
  });
})();
