/* 공통 코어: 저장소, 시간, 등급 */
(function () {
  'use strict';

  var KEY = 'gloriaTalk.v1';
  var MAX_AFF = 100;

  function safeParse(raw) {
    try { return JSON.parse(raw) || {}; } catch (e) { return {}; }
  }

  function readAll() {
    try { return safeParse(localStorage.getItem(KEY)); } catch (e) { return {}; }
  }

  function writeAll(all) {
    try { localStorage.setItem(KEY, JSON.stringify(all)); return true; }
    catch (e) { return false; }
  }

  function read(id) {
    var all = readAll();
    return all[id] && typeof all[id] === 'object' ? all[id] : null;
  }

  function write(id, st) {
    var all = readAll();
    all[id] = st;
    writeAll(all);
    return st;
  }

  function reset(id) {
    var all = readAll();
    delete all[id];
    writeAll(all);
  }

  function byId(id) {
    var list = window.TALK_CHARACTERS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  function tierOf(aff) {
    if (aff >= 100) return 'hidden';
    if (aff >= 70) return 'heart';
    if (aff >= 40) return 'warm';
    return 'quiet';
  }

  function parseClock(hhmm) {
    var p = String(hhmm || '09:00').split(':');
    return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0);
  }

  function formatClock(min) {
    var total = ((min % 1440) + 1440) % 1440;
    var h = Math.floor(total / 60);
    var m = total % 60;
    var ampm = h < 12 ? '오전' : '오후';
    var hh = h % 12; if (hh === 0) hh = 12;
    return ampm + ' ' + hh + ':' + (m < 10 ? '0' + m : m);
  }

  function formatStamp(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    var h = d.getHours();
    var ampm = h < 12 ? '오전' : '오후';
    var hh = h % 12; if (hh === 0) hh = 12;
    var mm = d.getMinutes();
    return ampm + ' ' + hh + ':' + (mm < 10 ? '0' + mm : mm);
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function dateLabel(iso) {
    var parts = String(iso || todayISO()).split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(d.getTime())) return '오늘';
    var days = ['일', '월', '화', '수', '목', '금', '토'];
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + days[d.getDay()] + '요일';
  }

  window.Talk = {
    KEY: KEY,
    MAX_AFF: MAX_AFF,
    readAll: readAll,
    read: read,
    write: write,
    reset: reset,
    byId: byId,
    clamp: clamp,
    tierOf: tierOf,
    parseClock: parseClock,
    formatClock: formatClock,
    formatStamp: formatStamp,
    todayISO: todayISO,
    dateLabel: dateLabel
  };
})();
