/* 로비: 톡방 목록 렌더링 */
(function () {
  'use strict';
  window.TALK_CHARACTERS = window.TALK_CHARACTERS || [];

  var list = document.getElementById('roomList');
  var totalEl = document.getElementById('summaryTotal');
  var titleEl = document.getElementById('summaryTitle');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function badge(aff) {
    var cls = aff >= 100 ? 'aff-badge is-full' : 'aff-badge';
    return '<span class="' + cls + '"><span aria-hidden="true">❤️</span><span class="pct">' + aff + '%</span></span>';
  }

  var COUNT_WORD = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];

  function render() {
    var total = 0;
    var max = window.TALK_CHARACTERS.length * 100;
    list.innerHTML = '';

    window.TALK_CHARACTERS.forEach(function (c) {
      var st = Talk.read(c.id);
      var aff = st && typeof st.aff === 'number' ? Talk.clamp(st.aff, 0, 100) : 0;
      total += aff;

      var started = !!(st && st.picks && st.picks.length);
      var done = !!(st && st.done);
      var preview;
      var sideTop;

      if (started) {
        preview = st.last || c.preview;
        sideTop = '<span class="room-time">' + esc(Talk.formatStamp(st.updatedAt || Date.now())) + '</span>';
      } else {
        preview = c.preview;
        sideTop = '<span class="room-badge-new">새 톡</span>';
      }

      if (done) {
        var tier = st.tier || Talk.tierOf(aff);
        var label = tier === 'hidden' ? '히든 엔딩' : tier === 'heart' ? '심쿵 엔딩' : tier === 'warm' ? '두근두근 엔딩' : '엔딩';
        sideTop = '<span class="room-time">' + esc(label) + '</span>';
      }

      var li = document.createElement('li');
      li.className = 'room' + (done ? ' is-done' : '');
      li.setAttribute('data-char', c.id);
      li.innerHTML =
        '<a class="room-link" href="chat.html?c=' + encodeURIComponent(c.id) + '" data-char="' + esc(c.id) + '" ' +
          'title="《' + esc(c.work) + '》" ' +
          'aria-label="' + esc(c.name + ' 톡방 열기, 호감도 ' + aff + '퍼센트') + '">' +
          '<span class="avatar-wrap">' +
            '<img class="avatar" src="' + esc(c.avatar) + '" alt="" width="62" height="62" loading="' + (aff || started ? 'lazy' : 'eager') + '">' +
            '<span class="online-dot" aria-hidden="true"></span>' +
          '</span>' +
          '<span class="room-main">' +
            '<span class="room-head"><span class="room-name">' + esc(c.name) + '</span>' +
              '<span class="room-role">' + esc(c.role) + '</span></span>' +
            '<span class="room-preview"><span class="quote-mark" aria-hidden="true">‘</span>' + esc(preview) + '<span class="quote-mark" aria-hidden="true">’</span></span>' +
            '<span class="room-status">' + esc(c.status) + '</span>' +
          '</span>' +
          '<span class="room-side">' + sideTop + badge(aff) + '</span>' +
        '</a>';
      list.appendChild(li);
    });

    totalEl.textContent = total + ' / ' + max;
    if (total === 0) {
      titleEl.textContent = '아직 첫 인사 전이에요';
    } else if (total >= max && max > 0) {
      titleEl.textContent = (COUNT_WORD[window.TALK_CHARACTERS.length] || window.TALK_CHARACTERS.length) + ' 명 모두 100% · 완벽한 하루예요';
    } else {
      var doneCount = window.TALK_CHARACTERS.filter(function (c) {
        var s = Talk.read(c.id); return s && s.done;
      }).length;
      titleEl.textContent = '모은 마음 ' + total + '%' + (doneCount ? ' · 엔딩 ' + doneCount + '개' : '');
    }
  }

  render();
  // 다른 탭에서 대화를 마치고 돌아온 경우 갱신
  window.addEventListener('pageshow', render);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) render();
  });
})();
