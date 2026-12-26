/* Motion for the freebies site. Loaded before app.js and never needed by it: if this file fails, the site still works.
   app.js sends: vugc:home (home drawn), vugc:watch (a training opened), vugc:done (a training finished), vugc:leave (page change).
   window.vugcSwap(run) wraps a page change in a view transition. */
(function () {
  'use strict';
  var root = document.documentElement, KEY = 'vugc-calm';
  var $ = function (id) { return document.getElementById(id); };
  var all = function (s, p) { return [].slice.call((p || document).querySelectorAll(s)); };

  /* footer button: turn motion off or on (hidden when the phone itself asks for less motion) */
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, calm = $('calm');
  if (calm && !reduced) {
    calm.textContent = root.classList.contains('mo') ? 'Turn off animations' : 'Turn on animations';
    calm.onclick = function () {
      try { if (root.classList.contains('mo')) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) { return; }
      location.reload();
    };
  }
  if (!root.classList.contains('mo')) return;
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) { root.classList.remove('mo'); return; }

  var conn = navigator.connection || {}, lean = conn.saveData || /2g/.test(conn.effectiveType || '');
  var canHover = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- show things when they scroll into view ---------- */
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target); e.target.classList.remove('pre'); e.target.classList.add('go');
    });
  }, { rootMargin: '99999px 0px -9% 0px', threshold: 0.12 });   /* tall top margin: what a fast scroll jumped over is shown too */
  function arm(el, d) { if (d) el.style.setProperty('--d', d + 's'); el.classList.add('pre'); seen.observe(el); }

  /* endless loops rest while off screen */
  var rest = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('off', !e.isIntersecting); }); });

  var armed = false;
  function armPage() {
    if (armed) return; armed = true;
    all('#home .sec h2, #home .offer h2').forEach(function (h) {
      var s = document.createElement('span'); while (h.firstChild) s.appendChild(h.firstChild);
      h.appendChild(s); h.classList.add('wipe'); arm(h);
    });
    all('#home .sec-head p').forEach(function (p) { p.classList.add('up'); arm(p); });
    all('.tpl li').forEach(function (li, i) { arm(li, (i % 2) * 0.12); });
    all('.help a').forEach(function (a, i) { arm(a, i * 0.12); });
    all('.offer li').forEach(function (li, i) { arm(li, i * 0.15); });
    all('.fan, .tapwrap, .calc').forEach(function (x) { arm(x); });
    calcLoop();
    all('.hero, .offer').forEach(function (x) { rest.observe(x); });
  }

  /* ---------- calculator: one question at a time, only while it is on screen; pointing at a key shows its question ---------- */
  function calcLoop() {
    var box = document.querySelector('.calc'), q = all('.qs b', box), k = all('.key', box), at = 0, timer = null, held = false, vis = false;
    if (!box || q.length !== k.length) return;
    k.forEach(function (x, i) { x.style.setProperty('--i', i); });
    function show(i) {
      if (i === at) return;
      var n = q[i]; n.classList.add('next'); n.getBoundingClientRect(); n.classList.remove('next');   /* start below, then roll up */
      q[at].classList.remove('on'); k[at].classList.remove('lit'); at = i; n.classList.add('on'); k[i].classList.add('lit');
    }
    function run() { clearInterval(timer); timer = vis && !held ? setInterval(function () { show((at + 1) % q.length); }, 2600) : null; }
    k.forEach(function (x, i) {
      if (canHover) x.addEventListener('mouseenter', function () { held = true; run(); show(i); });
      x.addEventListener('focus', function () { held = true; run(); show(i); });
      x.addEventListener('blur', function () { held = false; run(); });
    });
    box.addEventListener('mouseleave', function () { held = false; run(); });
    new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; run(); }, { threshold: 0.3 }).observe(box);
  }

  /* ---------- progress bar grows from what it showed last time ---------- */
  var was = null;
  function fill(box) {
    var us = all('.segs u', box), now = us.map(function (u) { return parseFloat(u.style.width) || 0; }), old = was || now.map(function () { return 0; });
    us.forEach(function (u, i) { u.style.setProperty('--i', was ? 0 : i + 6); u.style.transition = 'none'; u.style.width = (old[i] || 0) + '%'; });
    if (us[0]) us[0].getBoundingClientRect();
    us.forEach(function (u, i) { u.style.transition = ''; u.style.width = now[i] + '%'; });
    was = now;
  }
  function keep(box) { was = all('.segs u', box).map(function (u) { return parseFloat(u.style.width) || 0; }); }

  /* ---------- silent 6 s preview clips: assets/preview/<id>.mp4 ----------
     A training that is not in this list gets a slow zoom on its thumbnail instead. */
  var CLIPS = ['welcome', 'ads-beginner', 'ads-advanced', 'boosting', 'offer', 'sales', 'ai', 'marketing'], hero = null;
  function noClip(id) { return lean || CLIPS.indexOf(id) < 0; }
  function idOf(a) { return (/#watch\/([\w-]+)/.exec(a.getAttribute('href') || '') || [])[1]; }
  function clip(id) {
    var v = document.createElement('video');
    v.className = 'pv'; v.muted = true; v.setAttribute('muted', ''); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'none';
    v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true; v.src = 'assets/preview/' + id + '.mp4';
    return v;
  }
  function endHero() { if (!hero) return; clearTimeout(hero.t); hero.io.disconnect(); hero.v.pause(); hero.v.removeAttribute('src'); hero.v.load(); hero.v.remove(); hero = null; }
  function heroClip() {
    endHero();
    var S = $('stage'), id = idOf(S), img = S.querySelector('img');
    if (noClip(id)) { img.classList.add('zoom'); return; }
    var h = hero = { v: clip(id), t: 0, n: 0, vis: false }, v = h.v;
    img.after(v);
    function later(ms) { clearTimeout(h.t); h.t = setTimeout(play, ms); }
    function play() {
      if (h !== hero || !h.vis || document.hidden || h.n >= 5) return;
      var p = v.play(); if (p && p.catch) p.catch(function () { v.classList.remove('on'); });   /* battery saver: the thumbnail stays */
    }
    v.addEventListener('playing', function () { v.classList.add('on'); });
    v.addEventListener('ended', function () { h.n++; v.classList.remove('on'); later(4200); });
    v.addEventListener('error', function () { v.remove(); img.classList.add('zoom'); });
    h.io = new IntersectionObserver(function (es) {
      h.vis = es[es.length - 1].isIntersecting;
      if (h.vis) later(v.currentTime > 0 && !v.ended ? 200 : 2600); else { clearTimeout(h.t); v.pause(); }
    }, { threshold: 0.5 });
    h.io.observe(S);
  }
  document.addEventListener('visibilitychange', function () { if (hero && document.hidden) hero.v.pause(); else if (hero && hero.vis) { var p = hero.v.play(); if (p && p.catch) p.catch(function () {}); } });

  if (canHover) {
    /* rows play their clip under the mouse */
    var hot = null;
    var cool = function () { if (!hot) return; clearTimeout(hot.t); if (hot.v) { var v = hot.v; v.classList.remove('on'); setTimeout(function () { v.remove(); }, 450); } hot = null; };
    $('path').addEventListener('mouseover', function (e) {
      var a = e.target.closest && e.target.closest('.row>a'); if (!a || (hot && hot.a === a)) return; cool();
      var id = idOf(a), th = a.querySelector('.th'), o = hot = { a: a };
      if (noClip(id)) { th.querySelector('img').classList.add('zoom'); return; }
      o.t = setTimeout(function () {
        var v = o.v = clip(id); v.loop = true; v.addEventListener('playing', function () { v.classList.add('on'); });
        th.querySelector('img').after(v); var p = v.play(); if (p && p.catch) p.catch(function () {});
      }, 160);
    });
    $('path').addEventListener('mouseleave', cool);
    /* the hero card leans toward the mouse */
    var S0 = $('stage');
    S0.addEventListener('pointermove', function (e) {
      var r = S0.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      S0.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg'); S0.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
    });
    S0.addEventListener('pointerleave', function () { S0.style.removeProperty('--ry'); S0.style.removeProperty('--rx'); });
  }

  /* ---------- page changes ---------- */
  var from = null, just = null;
  function near(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 60 && r.top < innerHeight; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; from = null;
    if (idOf(a)) from = a.id === 'cta' ? $('stage') : a.id === 'stage' ? a : a.querySelector('.th');
  }, true);
  if (document.startViewTransition) {
    root.classList.add('vt');
    window.vugcSwap = function (run) {
      if (document.hidden) { run(); return; }
      var watching = !$('watch').hidden, a = from || (watching ? $('player') : null), b = null; from = null;
      if (!near(a)) a = null;
      if (a) a.style.viewTransitionName = 'vt-media';
      var ran = false, go = function () { if (!ran) { ran = true; run(); } };
      var t = document.startViewTransition(function () {
        go();
        if (!a) return;
        a.style.viewTransitionName = '';
        b = !$('watch').hidden ? $('player') : $('stage');
        if (near(b)) b.style.viewTransitionName = 'vt-media'; else b = null;
      });
      var clean = function () { if (a) a.style.viewTransitionName = ''; if (b) b.style.viewTransitionName = ''; };
      t.ready.catch(function () {}); t.updateCallbackDone.catch(function () {}); t.finished.then(clean, clean);
    };
  }

  /* ---------- finished a training ---------- */
  var COL = ['#F2C14E', '#FFE7A6', '#8B5CF6', '#C9B6F5', '#FFFFFF'];
  function burst(x, y, n, power) {
    var box = document.createElement('div'), left = n; box.className = 'bits'; box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box);
    for (var i = 0; i < n; i++) (function (i) {
      var b = document.createElement('i'), w = 6 + Math.random() * 6, a = -Math.PI / 2 + (Math.random() - 0.5) * 2.5, p = power * (0.45 + Math.random() * 0.75);
      var dx = Math.cos(a) * p, dy = Math.sin(a) * p, sp = (Math.random() - 0.5) * 900;
      b.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + w * (i % 3 ? 1.6 : 1) + 'px;background:' + COL[i % COL.length];
      box.appendChild(b);
      b.animate([
        { transform: 'translate(0,0) rotate(0) scale(.4)', opacity: 1, easing: 'cubic-bezier(.1,.8,.4,1)' },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + sp * 0.6 + 'deg) scale(1)', opacity: 1, offset: 0.42, easing: 'cubic-bezier(.5,0,.9,.6)' },
        { transform: 'translate(' + dx * 1.25 + 'px,' + (dy + power * 1.5) + 'px) rotate(' + sp + 'deg) scale(.9)', opacity: 0 }
      ], { duration: 1300 + Math.random() * 700, delay: Math.random() * 90, fill: 'both' }).onfinish = function () { if (!--left) box.remove(); };
    })(i);
  }
  function bump(box) { var b = box.querySelector('.prog p b') || box.querySelector('p b'); if (b) b.classList.add('bump'); }

  /* ---------- signals from app.js ---------- */
  document.addEventListener('vugc:leave', function () {
    endHero(); root.classList.remove('first');           /* coming back does not replay the entrances */
    all('#home .go').forEach(function (x) { x.classList.remove('go'); });
  });
  document.addEventListener('vugc:home', function (e) {
    var rows = all('#path .row');
    if (!armed) rows.forEach(function (r) { arm(r); });
    else rows.forEach(function (r) { var a = r.querySelector('a'); if (just && a && idOf(a) === just) r.classList.add('just'); });
    armPage(); fill($('prog')); if (just) { bump($('prog')); just = null; }
    heroClip();
  });
  document.addEventListener('vugc:watch', function () {
    var i = $('info'); keep($('prog2')); i.classList.add('in'); setTimeout(function () { i.classList.remove('in'); }, 1100);
  });
  document.addEventListener('vugc:done', function (e) {
    var id = e.detail.id, box = document.querySelector('#info .donebox'); just = id;
    $('info').classList.remove('in');
    if (box) box.classList.add('just');
    all('#path2 .row').forEach(function (r) { var a = r.querySelector('a'); if (a && idOf(a) === id) r.classList.add('just'); });
    if (e.detail.i >= 0) { var s = all('#prog2 .segs i')[e.detail.i]; if (s) s.classList.add('just'); }
    fill($('prog2')); bump($('prog2'));
    if (document.fullscreenElement || document.hidden) return;
    var r = (near(box) ? box : $('player')).getBoundingClientRect(), big = e.detail.all;
    burst(r.left + r.width / 2, Math.max(80, r.top + r.height / 2), big ? 90 : 34, big ? Math.min(420, innerHeight * 0.5) : 190);
    if (big) setTimeout(function () { burst(innerWidth * 0.2, innerHeight * 0.55, 45, 330); burst(innerWidth * 0.8, innerHeight * 0.55, 45, 330); }, 380);
  });
})();
