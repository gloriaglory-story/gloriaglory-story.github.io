/* 채팅방: 시나리오 진행, 타이핑 연출, 호감도, 저장 */
(function () {
  'use strict';
  var CHARS = window.TALK_CHARACTERS || [];
  var params = new URLSearchParams(location.search);
  var char = Talk.byId(params.get('c')) || CHARS[0];

  if (!char) { location.replace('index.html'); return; }

  document.body.setAttribute('data-char', char.id);
  document.title = char.name + ' · 남주 톡방';

  var messagesEl = document.getElementById('messages');
  var choicesEl = document.getElementById('choices');
  var composerEl = document.getElementById('composer');
  var composerHint = document.getElementById('composerHint');
  var peerName = document.getElementById('peerName');
  var peerStatus = document.getElementById('peerStatus');
  var peerAvatar = document.getElementById('peerAvatar');
  var affBar = document.getElementById('affBar');
  var affFill = document.getElementById('affFill');
  var affPct = document.getElementById('affPct');
  var toastEl = document.getElementById('toast');
  var heartsLayer = document.getElementById('heartsLayer');
  var appEl = document.getElementById('chatApp');
  var resetBtn = document.getElementById('resetBtn');
  var resetDialog = document.getElementById('resetDialog');
  var resetCancel = document.getElementById('resetCancel');
  var resetConfirm = document.getElementById('resetConfirm');

  peerName.textContent = char.name;
  peerStatus.textContent = char.status;
  peerAvatar.src = char.avatar;
  peerAvatar.alt = char.name + ' 프로필';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = reduce ? { typing: 0, first: 0, bubble: 0, gap: 0, before: 0 } : { typing: 700, first: 140, bubble: 430, gap: 520, before: 260 };

  var state = Talk.read(char.id);
  if (!state) {
    state = { turn: 0, aff: 0, picks: [], done: false, tier: null, dateISO: Talk.todayISO(), updatedAt: Date.now(), last: null };
  }
  if (!state.dateISO) state.dateISO = Talk.todayISO();
  if (!Array.isArray(state.picks)) state.picks = [];

  var clock = Talk.parseClock(char.clock);
  var locked = false;
  var started = state.picks.length > 0;

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function tick() { var m = clock; clock += 1; return Talk.formatClock(m); }
  function scrollBottom(instant) {
    if (!messagesEl) return;
    if (instant) {
      var prev = messagesEl.style.scrollBehavior;
      messagesEl.style.scrollBehavior = 'auto';
      messagesEl.scrollTop = messagesEl.scrollHeight;
      messagesEl.style.scrollBehavior = prev;
    } else {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  /* ---------- messages ---------- */
  function peekAvatar() {
    var img = document.createElement('img');
    img.className = 'bubble-avatar';
    img.src = char.avatar;
    img.alt = '';
    img.width = 30; img.height = 30;
    return img;
  }

  function beginGroup(who) {
    var prev = messagesEl.lastElementChild;
    var cont = !!(prev && prev.classList && prev.classList.contains('msg') && prev.classList.contains(who));
    var g = document.createElement('div');
    g.className = 'msg ' + who + (cont ? ' cont' : '');
    if (who === 'npc' && !cont) g.appendChild(peekAvatar());
    var stack = document.createElement('div');
    stack.className = 'stack';
    g.appendChild(stack);
    messagesEl.appendChild(g);
    return { g: g, stack: stack };
  }

  function addBubble(ctx, text) {
    var b = document.createElement('div');
    b.className = 'bubble';
    b.textContent = text;
    ctx.stack.appendChild(b);
    return b;
  }

  function addTime(ctx, who, time) {
    var t = document.createElement('span');
    t.className = 'msg-time';
    t.textContent = time;
    if (who === 'me') ctx.g.insertBefore(t, ctx.stack);
    else ctx.stack.appendChild(t);
  }

  function showTypingBubble() {
    var g = document.createElement('div');
    g.className = 'msg npc typing';
    g.id = 'typingBubble';
    g.appendChild(peekAvatar());
    var stack = document.createElement('div');
    stack.className = 'stack';
    var b = document.createElement('div');
    b.className = 'bubble typing-bubble';
    var dots = document.createElement('span');
    dots.className = 'typing-dots';
    dots.innerHTML = '<i></i><i></i><i></i>';
    b.appendChild(dots);
    stack.appendChild(b);
    g.appendChild(stack);
    messagesEl.appendChild(g);
    scrollBottom();
  }

  async function say(who, texts, animate, onFirst) {
    if (!texts || !texts.length) return;
    if (animate && who === 'npc') {
      appEl.classList.add('is-typing');
      peerStatus.textContent = '입력 중…';
      showTypingBubble();
      await sleep(T.typing);
      var tb = document.getElementById('typingBubble');
      if (tb) tb.remove();
      appEl.classList.remove('is-typing');
      peerStatus.textContent = char.status;
    }
    var ctx = beginGroup(who);
    var lastTime = '';
    for (var i = 0; i < texts.length; i++) {
      var time = tick();
      addBubble(ctx, texts[i]);
      lastTime = time;
      if (animate) {
        scrollBottom();
        await sleep(i === 0 ? T.first : T.bubble);
      }
      if (i === 0 && onFirst) onFirst();
    }
    addTime(ctx, who, lastTime);
    scrollBottom();
  }

  /* ---------- affection ---------- */
  function paintAff(v) {
    var val = Talk.clamp(v, 0, 100);
    affFill.style.width = val + '%';
    affPct.textContent = val + '%';
    affBar.classList.toggle('is-full', val >= 100);
    affBar.setAttribute('aria-valuenow', String(val));
  }

  var toastTimer = null;
  function toast(text, minus) {
    toastEl.textContent = text;
    toastEl.classList.toggle('minus', !!minus);
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1600);
  }

  function gainAff(prev, next) {
    paintAff(next);
    var d = next - prev;
    if (d > 0) toast('❤️ 호감도 +' + d + '%');
    else if (d < 0) toast('💧 호감도 ' + d + '%', true);
    else toast('❤️ 호감도 그대로');
  }

  /* ---------- choices ---------- */
  var TONES = { '설렘': '💗', '장난': '😆', '츤데레': '😏' };

  function showChoices(turn) {
    composerEl.classList.remove('is-closed');
    composerHint.textContent = '어떻게 답할까요?';
    choicesEl.innerHTML = '';
    turn.choices.forEach(function (ch, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice';
      btn.setAttribute('data-tone', ch.tone);
      btn.innerHTML = '<span class="tone">' + (TONES[ch.tone] || '') + ' ' + ch.tone + '</span><span class="text"></span>';
      btn.querySelector('.text').textContent = ch.label;
      btn.addEventListener('click', function () { handlePick(i); });
      choicesEl.appendChild(btn);
    });
    locked = false;
    scrollBottom();
  }

  function hideChoices() {
    composerEl.classList.add('is-closed');
    choicesEl.innerHTML = '';
  }

  async function handlePick(idx) {
    if (locked) return;
    locked = true;
    var turn = char.turns[state.turn];
    if (!turn || !turn.choices[idx]) { locked = false; return; }
    var ch = turn.choices[idx];
    var prev = state.aff;
    var next = Talk.clamp(prev + ch.gain, 0, 100);
    var lastReply = ch.reply[ch.reply.length - 1];

    state.picks.push(idx);
    state.turn += 1;
    state.aff = next;
    state.updatedAt = Date.now();
    state.last = lastReply;
    var done = state.turn >= char.turns.length;
    state.done = done;
    state.tier = done ? Talk.tierOf(next) : null;
    Talk.write(char.id, state);

    Array.prototype.forEach.call(choicesEl.querySelectorAll('.choice'), function (b) { b.disabled = true; });
    await sleep(T.before);
    hideChoices();
    await say('me', [ch.label], false);
    await say('npc', ch.reply, true, function () { gainAff(prev, next); });

    if (done) {
      await sleep(T.gap);
      showEnding(state.tier, true);
      return;
    }
    await sleep(T.gap);
    var nextTurn = char.turns[state.turn];
    await say('npc', nextTurn.npc, true);
    showChoices(nextTurn);
  }

  /* ---------- ending ---------- */
  function endingActions() {
    var wrap = document.createElement('div');
    wrap.className = 'ending-actions';
    var again = document.createElement('button');
    again.type = 'button';
    again.className = 'primary';
    again.textContent = '다시 대화하기';
    again.addEventListener('click', function () {
      Talk.reset(char.id);
      location.reload();
    });
    var other = document.createElement('a');
    other.href = 'index.html';
    other.textContent = '다른 남주 만나기';
    var home = document.createElement('a');
    home.href = '../index.html';
    home.textContent = '작가 홈';
    wrap.appendChild(again);
    wrap.appendChild(other);
    wrap.appendChild(home);
    return wrap;
  }

  function showEnding(tierKey, animate) {
    var tier = char.endings[tierKey] || char.endings.quiet;
    var box = document.createElement('div');
    box.className = 'ending' + (tierKey === 'hidden' ? ' is-hidden' : '');
    if (!animate) box.style.animation = 'none';

    var badge = document.createElement('p');
    badge.className = 'ending-badge';
    badge.textContent = tier.badge;
    box.appendChild(badge);

    var h = document.createElement('h2');
    h.textContent = tier.title;
    box.appendChild(h);

    var lead = document.createElement('p');
    lead.className = 'ending-lead';
    lead.textContent = tier.lead;
    box.appendChild(lead);

    var ul = document.createElement('ul');
    ul.className = 'ending-lines';
    tier.lines.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      ul.appendChild(li);
    });
    box.appendChild(ul);

    if (tier.quote) {
      var q = document.createElement('blockquote');
      q.textContent = '“' + tier.quote + '”';
      box.appendChild(q);
    }

    box.appendChild(endingActions());

    if (tierKey !== 'hidden') {
      var hint = document.createElement('p');
      hint.className = 'ending-hint';
      hint.textContent = '다른 선택지를 골라 호감도 100% 히든 엔딩에 도전해 보세요.';
      box.appendChild(hint);
    } else {
      var hint2 = document.createElement('p');
      hint2.className = 'ending-hint';
      hint2.textContent = '히든 엔딩을 열었어요. 이 대화는 이 기기에 저장되어 있어요.';
      box.appendChild(hint2);
      hearts();
    }

    messagesEl.appendChild(box);
    hideChoices();
    peerStatus.textContent = '대화 완료 · ' + Talk.clamp(state.aff, 0, 100) + '%';
    scrollBottom();
    if (animate) setTimeout(function () { scrollBottom(); }, 60);
  }

  function hearts() {
    if (reduce) return;
    var glyphs = ['❤️', '💗', '💖', '🤍'];
    for (var i = 0; i < 14; i++) {
      var s = document.createElement('span');
      s.className = 'fly-heart';
      s.textContent = glyphs[i % glyphs.length];
      s.style.left = (6 + Math.random() * 88) + '%';
      s.style.setProperty('--dur', (2.8 + Math.random() * 2.4).toFixed(2) + 's');
      s.style.animationDelay = (Math.random() * 1.6).toFixed(2) + 's';
      s.style.fontSize = (13 + Math.random() * 12).toFixed(0) + 'px';
      heartsLayer.appendChild(s);
    }
    setTimeout(function () { heartsLayer.innerHTML = ''; }, 6200);
  }

  /* ---------- layout furniture ---------- */
  function divider(text) {
    var d = document.createElement('div');
    d.className = 'date-divider';
    var s = document.createElement('span');
    s.textContent = text;
    d.appendChild(s);
    return d;
  }

  function sysNote(text) {
    var p = document.createElement('p');
    p.className = 'sysnote';
    p.textContent = text;
    messagesEl.appendChild(p);
  }

  /* ---------- boot ---------- */
  async function boot() {
    if (messagesEl.children.length) return;
    messagesEl.setAttribute('aria-live', 'off');
    try {
      messagesEl.appendChild(divider(Talk.dateLabel(state.dateISO)));
      sysNote('《' + char.work + '》 · 팬메이드 톡방');

      if (!started) {
        paintAff(0);
        await say('npc', char.intro, true);
        await sleep(T.gap);
        await say('npc', char.turns[0].npc, true);
        showChoices(char.turns[0]);
        return;
      }

      /* 저장된 대화 복원 */
      paintAff(state.aff);
      await say('npc', char.intro, false);
      for (var k = 0; k < state.picks.length; k++) {
        var turn = char.turns[k];
        if (!turn) break;
        var ch = turn.choices[state.picks[k]];
        if (!ch) break;
        await say('npc', turn.npc, false);
        await say('me', [ch.label], false);
        await say('npc', ch.reply, false);
      }
      if (state.done) {
        showEnding(state.tier || Talk.tierOf(state.aff), false);
      } else if (char.turns[state.turn]) {
        await say('npc', char.turns[state.turn].npc, false);
        showChoices(char.turns[state.turn]);
      }
      scrollBottom(true);
    } finally {
      messagesEl.setAttribute('aria-live', 'polite');
    }
  }

  /* ---------- reset ---------- */
  function openDialog() {
    resetDialog.classList.add('open');
    resetDialog.setAttribute('aria-hidden', 'false');
    resetCancel.focus();
  }
  function closeDialog() {
    resetDialog.classList.remove('open');
    resetDialog.setAttribute('aria-hidden', 'true');
    resetBtn.focus();
  }
  resetBtn.addEventListener('click', openDialog);
  resetCancel.addEventListener('click', closeDialog);
  resetConfirm.addEventListener('click', function () {
    Talk.reset(char.id);
    location.reload();
  });
  resetDialog.addEventListener('click', function (e) { if (e.target === resetDialog) closeDialog(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && resetDialog.classList.contains('open')) closeDialog();
  });

  boot();
})();
