/* Viral UGC Promoter: client freebies. Progress lives in this browser only (localStorage). */
(function () {
  'use strict';

  /* type: file = video hosted here, yt = YouTube player. Both save the position and mark the lesson done near the end.
     drive = the "Open in Google Drive" backup link (none: the backup link opens the video file itself).
     file = [name, note, path] of a download that goes with the lesson.
     soon:true shows a training as "Coming soon" with no link and leaves it out of the progress count. */
  var LESSONS = [
    { id: 'welcome', extra: true, type: 'file', src: 'video/welcome.mp4', portrait: true, dur: 112,
      title: 'Welcome and thank you', kind: 'Start here',
      line: 'Paano gamitin ang freebies mo. Lahat ng trainings na nabanggit sa video, nandito na sa page na ito.',
      drive: 'https://drive.google.com/file/d/1cml4X9BumYnN8A0UrkOvbjILPC3giJez/view' },
    { id: 'ads-beginner', group: 'Facebook ads and boosting', type: 'file', src: 'video/ads-beginner.mp4', dur: 1484,
      title: 'Your First Facebook Ad', kind: 'Ads training, Beginner',
      line: 'Para sa first time mag-ads: paano i-post ang video mo at patakbuhin ang unang ad, step by step.',
      learn: ['Download your files and post them with the right flow', 'Set up the campaign, ad set and ad in Ads Manager', 'Add your payment method, publish, and avoid wasting budget'],
      parts: [[0, "What you'll learn"], [180, 'Download and post'], [348, 'Open Ads Manager'], [432, 'Campaign level'], [539, 'Ad set level'], [724, 'Ad level'], [876, 'Post IDs'], [1174, 'Payment and publish'], [1263, 'Smart budget'], [1361, 'Ongoing support']],
      drive: 'https://drive.google.com/file/d/1svpRHVIy6OAHdc7FVV2hwKYFQ-lWPueW/view' },
    { id: 'boosting', type: 'file', src: 'video/how-to-boost.mp4', dur: 251,
      title: 'How to Boost a Post', kind: 'Boosting tutorial, Beginner',
      line: 'Mas simple kaysa sa full ad setup: i-boost ang isang post sa pitong hakbang.',
      learn: ['Piliin ang tamang post at tamang goal', 'Pumili ng audience, budget at ilang araw', 'Basahin ang resulta at alamin kung ano ang aayusin'],
      parts: [[0, 'Intro'], [20, 'Piliin ang tamang post'], [49, 'Buksan ang boost'], [72, 'Piliin ang goal'], [96, 'Piliin ang audience'], [126, 'Budget at ilang araw'], [155, 'I-check at i-publish'], [180, 'Basahin ang resulta'], [215, 'Iwasan ang tatlong ito']] },
    { id: 'ads-advanced', type: 'file', src: 'video/ads-advanced.mp4', dur: 2265,
      title: 'Campaign Blueprint', kind: 'Ads training, Advanced',
      line: 'Para sa may tumatakbo nang ads: alin ang itutuloy, papatayin at dadagdagan ng budget. Baguhan pa? Tapusin muna ang Training 1 at 2.',
      learn: ['How to test creatives and pick a winner', 'When to scale, hold or turn off an ad', 'How to read weak results and what to fix first'],
      parts: [[0, 'Campaign blueprint'], [288, 'Testing options'], [574, 'Winners and scaling'], [905, 'Kill and hold rules'], [1162, 'Scale and refresh'], [1379, 'Diagnosis matrix'], [1589, 'Testing blueprints'], [1759, 'Scaling blueprints'], [1972, 'Recycle and retarget']],
      drive: 'https://drive.google.com/file/d/18MRigoSkp41hhpVGSYM-5PjMAbJDbkCG/view' },
    { id: 'offer', group: 'Offer and sales (Module 1 at 2)', type: 'file', src: 'video/cant-say-no-offer.mp4', dur: 627,
      title: "The Can't-Say-No Offer", kind: 'Offer training',
      line: 'Paano gumawa ng offer na mahirap tanggihan, gamit ang simpleng worksheet.',
      learn: ['Know what your customers really want', 'Choose and combine offers that fit your business', 'Check if the offer is still profitable, then test three versions'],
      parts: [[0, 'Why your offer matters'], [45, 'What customers really want'], [110, 'Choose the right offer'], [334, 'Offer combinations per industry'], [397, 'Is it still profitable?'], [448, 'Test three offers'], [515, 'Viral Offer Builder worksheet'], [559, 'Launch checklist']],
      tpl: ['Offer Builder', 'Kwenta at Offer Test', 'Launch checklist'],
      drive: 'https://drive.google.com/file/d/1fz57dL9XDBRFKAP48dLdC5Cy7M94-9Fu/view' },
    { id: 'sales', type: 'file', src: 'video/from-seen-to-sold.mp4', dur: 776,
      title: 'From Seen to Sold', kind: 'Sales training',
      line: 'Paano sagutin ang nagme-message, mula first reply hanggang sa bumili.',
      learn: ['Reply fast and welcome inquiries the right way', 'Sort your leads, follow up and build trust', 'Handle objections and track your sales'],
      parts: [[0, 'Seen, then what?'], [46, 'Fast response'], [108, 'Welcome message'], [167, 'Qualifying questions'], [242, 'Categorize your leads'], [314, 'Get the contact number'], [370, 'Build trust'], [412, 'Follow up'], [476, 'Handle objections'], [551, 'Genuine urgency'], [600, 'Track your leads']],
      tpl: ['Chat Scripts', 'Lead Tracker', 'Weekly Sales Report', 'Daily sales checklist'],
      drive: 'https://drive.google.com/file/d/1XihO73Fbll2YwsFfah29ubWzf9JUamTR/view' },
    { id: 'ai', group: 'AI para sa negosyo', type: 'file', src: 'video/ai-for-business.mp4', dur: 357,
      title: 'AI for Business Owners', kind: 'AI training, Beginner',
      line: 'Gamitin ang AI para sa captions, video scripts, sales replies at business ideas. Hindi kailangang techie.',
      learn: ['Paano gamitin ang AI app at mag-utos nang malinaw', 'Gumawa ng caption, video script at sales replies', 'Gawing business consultant ang AI, at ano ang dapat ingatan'],
      parts: [[0, 'Intro'], [23, 'Ano ang AI?'], [35, 'Paano ito gamitin?'], [71, 'Mag-utos nang tama'], [119, 'Gumawa ng caption'], [158, 'Gumawa ng video script'], [211, 'Gumawa ng sales script'], [272, 'Gawing consultant ang AI'], [311, 'Tatlong paalala']],
      file: ['AI Prompt Pack (PDF)', 'Limang utos na pwede mong kopyahin at punan. Gamitin ito habang nanonood.', 'files/ai-prompt-pack.pdf'] },
    { id: 'marketing', group: 'Marketing', type: 'file', src: 'video/marketing-foundations.mp4', dur: 299,
      title: 'Marketing Foundations', kind: 'Marketing training, Beginner',
      line: 'Anim na hakbang para mas mapansin at mas mabilhan ang negosyo mo.',
      learn: ['Pumili ng isang customer at ibenta ang resulta', 'Magpakita ng patunay at gawing malinaw ang post', 'Sundan ang 3-2-1 plan at balikan ang dating customers'],
      parts: [[0, 'Intro'], [24, 'Pumili ng isang customer'], [64, 'Ibenta ang resulta'], [96, 'Magpakita ng patunay'], [132, 'Gawing malinaw ang post'], [176, 'Sundan ang 3-2-1 plan'], [214, 'Balikan ang dating customers'], [244, 'Tatlong numero bawat linggo'], [270, 'Ano ang uunahin?']],
      file: ['Marketing Foundations Workbook (PDF)', 'Sagutan ito habang nanonood. Sinasabi sa video kung aling page.', 'files/marketing-foundations-workbook.pdf'] }
  ];
  var TPL = 'https://docs.google.com/document/d/14VdIVSnsiQYJzYIlmNQ3unJHZhSBlG48pUbLgeM3cxQ/';   /* Client Templates doc: + 'copy' = own copy, + 'edit' = view only */
  var COUNT = LESSONS.filter(function (l) { return !l.extra; });
  var OPEN = COUNT.filter(function (l) { return !l.soon; });
  COUNT.forEach(function (l, i) { l.n = i + 1; });

  /* ---------- progress ---------- */
  var KEY = 'vugc-freebies-v1', canSave = true, st = {};
  try {
    st = JSON.parse(localStorage.getItem(KEY)) || {};
    localStorage.setItem(KEY + '-t', '1'); localStorage.removeItem(KEY + '-t');
  } catch (e) { canSave = canStore(); }
  function canStore() { try { localStorage.setItem(KEY + '-t', '1'); localStorage.removeItem(KEY + '-t'); return true; } catch (e) { return false; } }
  if (!st || typeof st !== 'object') st = {};
  if (!st.l || typeof st.l !== 'object') st.l = {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { canSave = false; } }
  function rec(id) { return st.l[id] || { s: '', t: 0 }; }
  function put(id, o) { var r = rec(id); st.l[id] = { s: o.s === undefined ? r.s : o.s, t: o.t === undefined ? r.t : Math.floor(o.t) }; st.last = id; save(); }
  function by(id) { for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i]; return null; }
  function isDone(l) { return rec(l.id).s === 'done'; }
  function frac(l) { return isDone(l) ? 1 : Math.min(0.97, rec(l.id).t / l.dur); }
  function doneCount() { return OPEN.filter(isDone).length; }
  function clock(s) { s = Math.floor(s); var m = Math.floor(s / 60), x = s % 60; return m + ':' + (x < 10 ? '0' : '') + x; }
  function nextUp() {
    var l = by(st.last);
    if (l && !l.soon && rec(l.id).s === 'on') return l;
    if (!st.last && !isDone(LESSONS[0])) return LESSONS[0];
    for (var i = 0; i < OPEN.length; i++) if (!isDone(OPEN[i])) return OPEN[i];
    return null;
  }
  function after(l) {
    var i = l.extra ? -1 : OPEN.indexOf(l), k;
    for (k = i + 1; k < OPEN.length; k++) if (!isDone(OPEN[k])) return OPEN[k];
    for (k = 0; k < OPEN.length; k++) if (!isDone(OPEN[k]) && OPEN[k] !== l) return OPEN[k];
    return null;
  }

  /* ---------- drawing ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var CHECK = '<svg class="ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600L19 12z"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function progHTML() {
    var d = doneCount(), n = OPEN.length;
    return '<p><b>' + d + ' of ' + n + '</b> tapos na</p><div class="segs" role="img" aria-label="' + d + ' of ' + n + ' trainings tapos na">' +
      OPEN.map(function (l) { return '<i' + (isDone(l) ? ' class="full"' : '') + '><u style="width:' + (frac(l) * 100).toFixed(1) + '%"></u></i>'; }).join('') + '</div>';
  }
  function status(l) {
    if (l.soon) return '<span class="st soon">Coming soon</span>';
    if (isDone(l)) return '<span class="st done">Tapos na</span>';
    var r = rec(l.id);
    if (r.s === 'on') return '<span class="st on">' + (r.t > 0 ? 'Nasa ' + clock(r.t) + ' ka na' : 'Nasimulan na') + '</span>';
    return '<span class="st">Hindi pa napapanood</span>';
  }
  function row(l, cur) {
    var img = '<img src="assets/' + l.id + '-s.webp" width="384" height="216" alt="" loading="lazy">';
    var node = isDone(l) ? CHECK : l.extra ? PLAY : l.n;
    var cls = 'row' + (isDone(l) ? ' is-done' : '') + (l.soon ? ' is-soon' : '') + (cur === l.id ? ' is-cur' : '') + (l.extra ? ' is-extra' : '');
    var bar = !isDone(l) && rec(l.id).t > 0 ? '<u style="width:' + (frac(l) * 100).toFixed(1) + '%"></u>' : '';
    var body = '<span class="node">' + node + '</span><span class="th">' + img + bar + '</span>' +
      '<span class="tx"><small>' + esc(l.kind) + ' <i>· ' + clock(l.dur) + '</i></small><b>' + esc(l.title) + '</b><span class="ln">' + esc(l.line) + '</span>' + status(l) + '</span>';
    return l.soon ? '<li class="' + cls + '"><div>' + body + '</div></li>'
      : '<li class="' + cls + '"><a href="#watch/' + l.id + '"' + (cur === l.id ? ' aria-current="true"' : '') + '>' + body + '</a></li>';
  }
  function pathHTML(cur) {
    var out = '', open = false;
    LESSONS.forEach(function (l) {
      if (l.extra) { out += '<ol class="solo">' + row(l, cur) + '</ol>'; return; }
      if (l.group) { if (open) out += '</ol>'; out += '<h3>' + esc(l.group) + '</h3><ol>'; open = true; }
      out += row(l, cur);
    });
    return out + (open ? '</ol>' : '');
  }

  function drawHome() {
    var u = nextUp(), all = !u, l = u || OPEN[0], r = rec(l.id), going = r.s === 'on', S = $('stage'), c = $('cta');
    S.href = c.href = '#watch/' + l.id;
    S.setAttribute('aria-label', 'Play ' + l.title);
    S.innerHTML = '<img src="assets/' + l.id + '.webp" width="960" height="540" alt="" fetchpriority="high">' +
      '<span class="pl">' + PLAY + '</span>' +
      (going && r.t ? '<u style="width:' + (frac(l) * 100).toFixed(1) + '%"></u>' : '');
    c.textContent = all ? 'Watch the trainings again' : going ? 'Continue watching' + (r.t > 0 ? ' from ' + clock(r.t) : '') : l.extra ? 'Watch the welcome video (' + clock(l.dur) + ')' : 'Watch training ' + l.n + ' (' + clock(l.dur) + ')';
    $('prog').innerHTML = progHTML() + (all ? '<p class="hint">Tapos mo na lahat, ka-negosyo. Puwede mong i-rewatch anytime.</p>' : '');
    var sum = OPEN.reduce(function (a, x) { return a + x.dur; }, 0), h = Math.floor(sum / 3600), m = Math.round((sum % 3600) / 60);
    $('total').textContent = 'Mas madaling sundan kapag in order. Puwede mong i-rewatch ang lahat ng trainings anytime. About ' + (h ? h + ' hr ' : '') + m + ' min in total.';
    $('path').innerHTML = pathHTML('');
  }

  function drawSide(l) { $('prog2').innerHTML = progHTML(); $('path2').innerHTML = pathHTML(l.id); }

  function drawInfo(l) {
    var r = rec(l.id), d = isDone(l), nx = after(l), h = '';
    h += '<p class="kind">' + (l.n ? 'Training ' + l.n + ' of ' + COUNT.length + ' · ' : '') + esc(l.kind) + ' · ' + clock(l.dur) + '</p><h1 tabindex="-1">' + esc(l.title) + '</h1><p class="lede">' + esc(l.line) + '</p>';
    h += '<div class="act">';
    if (!l.extra) h += d ? '<span class="donebox">' + CHECK + 'Tapos na</span>' : '<button type="button" class="btn ghost" id="mark">Napanood ko na</button>';
    if (nx && (d || l.extra)) h += '<a class="btn" href="#watch/' + nx.id + '">' + (l.extra ? 'Start training ' : 'Next: training ') + nx.n + '</a>';
    else if (nx) h += '<a class="btn ghost" href="#watch/' + nx.id + '">Next training</a>';
    else if (d) h += '<a class="btn" href="#home">Back to all trainings</a>';
    if (d && !l.extra) h += '<button type="button" class="lnk" id="unmark">Hindi pa pala tapos</button>';
    h += '</div>';
    if (!l.extra && !d) h += '<p class="hint">I-tap ang play sa video para magsimula. Naka-save kung saan ka huminto, at kusang magiging "Tapos na" pag umabot ka sa dulo.</p>';
    if (d) h += '<p class="hint">Puwede mo itong i-rewatch anytime, kahit ilang beses. Mananatiling "Tapos na" ito.</p>';
    if (l.learn) h += '<h2>What you\'ll learn</h2><ul class="learn">' + l.learn.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (l.tpl) h += '<h2>Templates for this training</h2><p>' + esc(l.tpl.join(', ')) + '. Nasa iisang Google Doc ang mga ito.</p><p class="tpl-lnk"><a href="' + TPL + 'copy" target="_blank" rel="noopener">Kunin ang sarili kong copy</a><a href="' + TPL + 'edit" target="_blank" rel="noopener">Tingnan muna</a></p>';
    if (l.file) h += '<h2>File for this training</h2><p>' + esc(l.file[0]) + '. ' + esc(l.file[1]) + '</p><p class="tpl-lnk"><a href="' + l.file[2] + '" target="_blank" rel="noopener">Open the PDF</a><a href="' + l.file[2] + '" download>Download</a></p>';
    if (l.parts) {
      h += '<h2>Jump to a part</h2><ol class="parts">' + l.parts.map(function (p) {
        return '<li><button type="button" data-t="' + p[0] + '"><span>' + clock(p[0]) + '</span>' + esc(p[1]) + '</button></li>';
      }).join('') + '</ol>';
    }
    if (l.credit) h += '<p class="small">Video by <a href="' + l.credit.url + '" target="_blank" rel="noopener">' + esc(l.credit.name) + '</a> on YouTube. ' + esc(l.note || '') + '</p>';
    var out = l.type === 'yt' ? ['https://www.youtube.com/watch?v=' + l.yt, 'Open on YouTube'] : l.drive ? [l.drive, 'Open in Google Drive'] : [l.src, 'Open the video file'];
    h += '<p class="small">Ayaw mag-play? <a href="' + out[0] + '" target="_blank" rel="noopener">' + out[1] + '</a></p>';
    $('info').innerHTML = h;
    if ($('mark')) $('mark').onclick = function () { finish(l, true); };
    if ($('unmark')) $('unmark').onclick = function () { put(l.id, { s: 'on', t: 0 }); drawInfo(l); drawSide(l); };
    [].forEach.call(document.querySelectorAll('.parts button'), function (b) {
      b.onclick = function () { if (seek) { seek(+b.getAttribute('data-t')); $('player').scrollIntoView({ block: 'center' }); } };
    });
  }
  function emit(n, d) { try { document.dispatchEvent(new CustomEvent('vugc:' + n, { detail: d || {} })); } catch (e) {} }   /* heard by motion.js */
  function say(s) { $('live').textContent = s; }
  function finish(l, byHand) {
    if (isDone(l)) return;
    put(l.id, { s: 'done', t: 0 }); drawInfo(l); drawSide(l);
    say(l.title + ', tapos na. ' + doneCount() + ' of ' + OPEN.length + '.');
    if (byHand) { var a = document.querySelector('.act .btn'); if (a) a.focus({ preventScroll: true }); }
    emit('done', { id: l.id, i: OPEN.indexOf(l), all: doneCount() === OPEN.length });
  }

  /* ---------- players ---------- */
  var stop = null, seek = null;
  function track(l, t, dur) {           /* called while a file or YouTube video plays */
    if (isDone(l) || !(dur > 0) || t < 1) return;
    if (t / dur >= 0.95) { finish(l); return; }
    var first = rec(l.id).s !== 'on';
    put(l.id, { s: 'on', t: t });
    if (first) drawInfo(l);
    drawSide(l);
  }
  function resumeAt(l, dur) { var t = rec(l.id).t; return !isDone(l) && t > 5 && t < dur * 0.95 ? t : 0; }

  function playFile(l, box) {
    var v = document.createElement('video'), lastT = 0;
    v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'metadata';
    v.poster = 'assets/' + l.id + (l.portrait ? '-tall' : '') + '.webp'; v.src = l.src;
    v.setAttribute('aria-label', l.title);
    v.addEventListener('loadedmetadata', function () { var t = resumeAt(l, v.duration); if (t) v.currentTime = t; });
    v.addEventListener('timeupdate', function () { if (!v.paused && Math.abs(v.currentTime - lastT) >= 3) { lastT = v.currentTime; track(l, v.currentTime, v.duration); } });
    v.addEventListener('pause', function () { track(l, v.currentTime, v.duration); });
    v.addEventListener('ended', function () { finish(l); });
    v.addEventListener('error', function () { fail(box, l); });
    box.appendChild(v);
    seek = function (t) { v.currentTime = t; var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    stop = function () { v.pause(); track(l, v.currentTime, v.duration); v.removeAttribute('src'); v.load(); };
  }
  function fail(box, l) {
    if (!box.querySelector('.err')) box.insertAdjacentHTML('beforeend', '<p class="err">Hindi ma-load ang video dito. <a href="' + (l.drive || l.src) + '" target="_blank" rel="noopener">' + (l.drive ? 'Open in Google Drive' : 'Open the video file') + '</a></p>');
  }

  function frame(src, title) {
    var f = document.createElement('iframe');
    f.src = src; f.title = title; f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    return f;
  }
  /* a tap inside the fallback frame moves focus to it: that is the only sign that watching began */
  function watchTap(l, f) {
    return setInterval(function () {
      if (document.activeElement === f && !rec(l.id).s) { put(l.id, { s: 'on' }); drawInfo(l); drawSide(l); }
    }, 1000);
  }
  function playYT(l, box) {
    var gone = false, iv, p, holder = document.createElement('div');
    box.appendChild(holder);
    var plain = setTimeout(function () {              /* API blocked: plain embed, manual button still works */
      if (gone || p) return; gone = true; box.innerHTML = '';
      var f = frame('https://www.youtube-nocookie.com/embed/' + l.yt + '?playsinline=1&rel=0', l.title);
      box.appendChild(f); iv = watchTap(l, f);
    }, 8000);
    ytReady(function () {
      if (gone) return;
      p = new YT.Player(holder, { host: 'https://www.youtube-nocookie.com', videoId: l.yt, width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, start: resumeAt(l, l.dur) || undefined, origin: location.origin },
        events: {
          onReady: function () { clearTimeout(plain); seek = function (t) { p.seekTo(t, true); p.playVideo(); }; },
          onStateChange: function (e) { if (e.data === 0) finish(l); else if (e.data === 1 || e.data === 2) tick(); } } });
      iv = setInterval(function () { if (p.getPlayerState && p.getPlayerState() === 1) tick(); }, 3000);
    });
    function tick() { track(l, p.getCurrentTime(), p.getDuration() || l.dur); }
    stop = function () { gone = true; clearTimeout(plain); clearInterval(iv); if (p && p.destroy) { try { if (p.getCurrentTime) tick(); p.destroy(); } catch (e) {} } };
  }
  var ytq = null;
  function ytReady(cb) {
    if (window.YT && YT.Player) return cb();
    if (ytq) return ytq.push(cb);
    ytq = [cb];
    window.onYouTubeIframeAPIReady = function () { var q = ytq; ytq = null; q.forEach(function (f) { f(); }); };
    var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = function () { ytq = null; s.remove(); };
    document.head.appendChild(s);
  }

  /* ---------- routing: #home, #trainings, #templates, #images, #help, #watch/<id> ---------- */
  var shown = null, redraw = false;
  function jump(f) { var s = document.documentElement.style; s.scrollBehavior = 'auto'; f(); s.scrollBehavior = ''; }
  function route(first) {
    var h = location.hash.slice(1), m = /^watch\/([\w-]+)$/.exec(h), l = m && by(m[1]);
    if (l && l.soon) l = null;
    var stay = !l && shown === 'home' && !redraw;       /* a menu link on the home page: only scroll */
    redraw = false; if (shown && !stay) emit('leave');
    if (stop) { var s = stop; stop = null; s(); }
    seek = null; $('player').innerHTML = '';
    if (l) {
      $('home').hidden = true; $('watch').hidden = false;
      document.title = l.title + ' | Viral UGC Promoter';
      $('player').className = 'player' + (l.portrait ? ' tall' : '');
      drawInfo(l); drawSide(l);
      (l.type === 'yt' ? playYT : playFile)(l, $('player'));
      jump(function () { window.scrollTo(0, 0); });
      emit('watch');
      if (!first) $('info').querySelector('h1').focus({ preventScroll: true });
    } else {
      $('watch').hidden = true; $('home').hidden = false;
      document.title = 'Your Free Trainings | Viral UGC Promoter';
      if (!stay) drawHome();
      var t = !m && h && h !== 'home' && $(h), go = function () { if (t && $('home').contains(t)) t.scrollIntoView(); else if (shown) window.scrollTo(0, 0); };
      if (stay) go(); else { jump(go); emit('home'); }
    }
    shown = l ? l.id : 'home';
  }
  window.addEventListener('hashchange', function () {
    var run = function () { route(false); };
    if (window.vugcSwap && (shown !== 'home' || /^#watch\//.test(location.hash))) window.vugcSwap(run); else run();
  });
  window.addEventListener('pagehide', function () { var v = document.querySelector('#player video'), l = by(shown); if (v && l) track(l, v.currentTime, v.duration); });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { try { st = JSON.parse(e.newValue) || { l: {} }; } catch (x) { return; } if (!st.l) st.l = {}; if (shown === 'home') { drawHome(); emit('home'); } } });

  var rb = $('reset'), rt;
  rb.onclick = function () {
    if (!rb.classList.contains('sure')) {
      rb.classList.add('sure'); rb.textContent = 'Sure ka? Tap again to reset';
      rt = setTimeout(function () { rb.classList.remove('sure'); rb.textContent = 'Reset my progress'; }, 5000); return;
    }
    clearTimeout(rt); rb.classList.remove('sure'); rb.textContent = 'Reset my progress';
    if (stop) { var s = stop; stop = null; s(); }
    st = { l: {} }; save(); say('Progress reset.'); redraw = true;
    if (location.hash && location.hash !== '#home') location.hash = '#home'; else route(false);
  };
  if (!canSave) { $('savenote').textContent = 'Hindi makapag-save ng progress ang browser na ito. Buksan ang page sa Chrome o Safari para ma-track mo ang napanood mo.'; $('savenote').className = 'warn'; }
  route(true);
})();
