/* AUTO-GENERATED from registry/ui/press.js — 손으로 편집하지 말 것. (sidoyu-design v0.30.0) */
/* 누름 표시(DESIGN §9-1) — 손가락이 닿은 조작 하나에 data-sd-press 를 붙였다 뗀다. 모양은 base.css 가 갖는다.
 * 보이는 반응만 맡는다: 실행(click)을 막거나 늦추지 않고, 마우스와 키보드는 건드리지 않는다.
 * 넣는 법 = 화면마다 한 번 <script src="…/press.js" defer>(여러 번 불러도 한 번만 건다).
 * window.sdPress.release() = 남겨 둔 표시를 바로 지운다(이동을 막고 확인을 묻는 화면이 부른다). */
(function (w, d) {
  'use strict';
  if (w.sdPress) return;
  w.sdPress = { release: function () {} };
  if (!('ontouchstart' in w)) return;
  // base.css 「누름」 절의 기본 표시 끄기 목록과 같아야 한다(빌드가 대조한다)
  var SEL = '.sd-btn, .sd-tab, .sd-list-item, .sd-block-link, .sd-row-link, .sd-check, .sd-target, :is(a, button):is(.brand-underline, .brand-ring), .sd-prose a, .prose a, .sd-details > summary, .sd-table thead th > button';
  var ROW = '.sd-list-item, .sd-block-link, .sd-row-link, :is(a, button).brand-ring';
  var INNER = 'a, button, input, select, textarea, summary, label';
  var ROW_DELAY = 100;   // 행은 이만큼 뒤에 켠다 — 훑어 내릴 때 번쩍이지 않게
  var MIN_SHOWN = 120;   // 짧게 두드려도 이만큼은 보인다
  var MOVE = 10;         // 이보다 움직이면 누름이 아니다(px)
  var LINK_CANCEL = 300; // 아이폰은 링크를 가만히 눌러도 0.16초쯤 touchcancel 을 보내고 클릭은 그 뒤에 온다
  var CLICK_GAP = 200;   // 손을 뗀 뒤 그 누름의 클릭이 이어받기를 기다리는 표시 시간
  var CLICK_MAX = 700;   // 이보다 늦은 클릭은 그 누름의 것이 아니다
  var KEEP_MAX = 10000;  // 새 화면이 끝내 오지 않을 때(내려받기·끊긴 연결) 지우는 상한
  var cur = null, last = null, kept = null, keepT = 0, keepSeq = 0, timers = new WeakMap();

  function later(el, f, ms) { clearTimeout(timers.get(el)); timers.set(el, setTimeout(f, ms)); }
  function off(el) { if (!kept || kept.el !== el) el.removeAttribute('data-sd-press'); }
  function on(c) {
    clearTimeout(timers.get(c.el));
    if (!c.on) c.on = performance.now();
    c.el.setAttribute('data-sd-press', '');
  }
  function release() {
    keepSeq++;   // 클릭 뒤에 하려던 「남기기」도 무른다
    if (!kept) return;
    var el = kept.el;
    kept = null;
    clearTimeout(keepT);
    clearTimeout(timers.get(el));
    el.removeAttribute('data-sd-press');
  }
  // 취소 = 서서히 빠지지 않고 바로 사라진다("off" 인 동안 전환을 끈다)
  function cancel() {
    var c = cur;
    if (!c) return;
    cur = last = null;
    clearTimeout(c.t);
    if (!c.on) return;
    c.el.setAttribute('data-sd-press', 'off');
    later(c.el, function () { off(c.el); }, 50);
  }
  function finish(c) {
    cur = null;
    c.end = performance.now();
    clearTimeout(c.t);
    if (!c.on) on(c);
    // 이동하는 링크는 뒤따라 올 클릭이 이어받을 때까지 끊기지 않게 조금 더 둔다(아이폰의 클릭은 손을 뗀 뒤 0.1초쯤 뒤에 온다)
    later(c.el, function () { off(c.el); }, Math.max(isLeaving(c.hit) ? CLICK_GAP : 0, MIN_SHOWN - (performance.now() - c.on)));
  }
  // 칠할 요소: 쌓인 주 목록 표에서는 주 링크가 행 전체를 덮으므로(base.css 「행 전체 누름」과 같은 조건) 행을 칠한다
  function paintTarget(hit) {
    var tr = hit.matches('.sd-row-link') && hit.closest('.sd-table--stack > tbody > tr');
    return tr && w.matchMedia('(width < 48rem) and (pointer: coarse)').matches ? tr : hit;
  }

  d.addEventListener('touchstart', function (e) {
    cancel();
    release();
    last = null;
    var t = e.target;
    if (e.touches.length !== 1 || !t || !t.closest) return;
    var hit = t.closest(SEL), inner = hit && t.closest(INNER);
    if (!hit || (inner && inner !== hit && hit.contains(inner) && !hit.matches('label'))) return;
    if (hit.matches(':disabled, [aria-disabled="true"]') || (hit.matches('label') && hit.querySelector(':disabled'))) return;
    var c = cur = last = { hit: hit, el: paintTarget(hit), row: hit.matches(ROW), x: e.touches[0].clientX, y: e.touches[0].clientY, on: 0, end: 0, grace: false, t: 0 };
    if (c.row) c.t = setTimeout(on, ROW_DELAY, c); else on(c);
  }, { passive: true });
  d.addEventListener('touchmove', function (e) {
    if (cur && Math.hypot(e.touches[0].clientX - cur.x, e.touches[0].clientY - cur.y) > MOVE) cancel();
  }, { passive: true });
  // 행이 든 상자가 스크롤되면 누름이 아니다(이른 취소를 기다리는 링크도 같다). 다른 칸의 스크롤(답을 따라 내려가는 대화 등)은 보지 않는다
  d.addEventListener('scroll', function (e) {
    if (cur && (cur.row || cur.grace) && e.target.contains(cur.el)) cancel();
  }, { passive: true, capture: true });
  d.addEventListener('touchcancel', function () {
    var c = cur;
    if (!c) return;
    if (c.hit.tagName !== 'A') { cancel(); return; }
    clearTimeout(c.t);
    c.grace = true;   // 아직 켜지 않은 행은 켜지 않는다 — 안드로이드는 훑기를 시작할 때도 touchcancel 을 보낸다
    if (!c.row && !c.on) on(c);
    c.t = setTimeout(function () { if (cur === c) cancel(); }, LINK_CANCEL);
  }, { passive: true });
  d.addEventListener('touchend', function () { if (cur) finish(cur); }, { passive: true });

  // 다른 화면으로 가는 링크는 새 화면이 뜰 때까지 남긴다 — 손가락으로 시작한 그 조작의 클릭만.
  // 새 화면 = 문서가 바뀜, 또는 화면 스크립트가 맡은 이동에서 주소가 바뀜(Navigation API 가 없으면 남기지 않는다)
  function isLeaving(a) {
    if (a.tagName !== 'A' || !a.href) return false;
    if (!/^https?:$/.test(a.protocol) || a.hasAttribute('download') || (a.target && a.target !== '_self')) return false;
    return !(a.href.indexOf('#') >= 0 && a.origin === location.origin && a.pathname === location.pathname && a.search === location.search);
  }
  d.addEventListener('click', function (e) {
    var c = last, a = c && c.hit, from = location.href;
    last = null;
    if (!c || !a.contains(e.target) || (c.end && performance.now() - c.end > CLICK_MAX)) return;
    // 키보드 · 새 탭 열기. pointerType 은 보지 않는다 — 아이폰은 손가락의 클릭도 mouse 라고 한다(iOS 27 실측)
    if (!e.detail || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (cur === c) finish(c);
    if (!isLeaving(a)) return;
    var seq = ++keepSeq;
    setTimeout(function () {   // 화면 스크립트가 다 돈 뒤에 본다
      if (seq !== keepSeq || cur || location.href !== from || !a.isConnected || (e.defaultPrevented && (!w.navigation || a.href === from))) return;
      on(c);
      kept = { el: c.el, from: e.defaultPrevented ? from : null };
      keepT = setTimeout(release, KEEP_MAX);
    }, 0);
  }, true);
  if (w.navigation) w.navigation.addEventListener('currententrychange', function () {
    if (kept && kept.from && location.href !== kept.from) release();
  });
  w.addEventListener('pageshow', release);

  w.sdPress.release = release;
  d.documentElement.setAttribute('data-sd-press-on', '');   // 브라우저 기본 누름 표시를 끈다(base.css)
})(window, document);
