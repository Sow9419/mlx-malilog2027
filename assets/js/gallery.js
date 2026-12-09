/* ══════════════════════════════════════════════════════════════
   MLX MALILOG EXPO 2027 — GALERIE MÉDIAS
   Fichier : assets/js/gallery.js
   ──────────────────────────────────────────────────────────────
   Deux mises en scène, une seule liste de médias :
     · Photographies → hélice 3D (glisser pour faire tourner)
     · Vidéos        → anneau 3D  (glisser pour faire tourner)

   POUR AJOUTER UN MÉDIA : compléter le tableau de assets/js/media.js.
   (Une seule source de vérité, partagée avec la page /galerie.html.)

   Photo :  { t:'p', s:'img/galerie/photo-01.jpg' }
   Vidéo Vimeo :   { t:'v', vi:'ID_VIMEO', s:'img/galerie/video-01.jpg', d:'04:12' }

   - s  : la photo, ou la vignette de la vidéo. C'est le seul visuel affiché.
   - vi : identifiant Vimeo de la vidéo (les vidéos sont hébergées chez Vimeo,
          aucune bande passante n'est consommée sur le serveur du site).
   - d  : durée affichée sur la vignette (facultatif).
   - c  : description réservée à l'accessibilité (facultatif, jamais affichée).
   - L'ordre du tableau = l'ordre d'apparition dans les galeries.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* Le catalogue des médias vit dans assets/js/media.js : une seule
     source de vérité, partagée avec la page /galerie.html. */
  var MEDIA = window.MLX_MEDIA || [];

  var root = document.getElementById('galerie');
  if (!root) return;

  /* ── Séparation photos / vidéos ── */
  var PHOTOS = [];
  var VIDEOS = [];
  for (var mi = 0; mi < MEDIA.length; mi++) {
    var mm = MEDIA[mi];
    if (mm.t === 'v') VIDEOS.push(mm); else PHOTOS.push(mm);
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function wrap(k, n) { k = ((k % n) + n) % n; return k > n / 2 ? k - n : k; }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── Compteurs de l'en-tête ── */
  var cp = root.querySelector('[data-gx-count="p"]');
  var cv = root.querySelector('[data-gx-count="v"]');
  if (cp) cp.textContent = PHOTOS.length;
  if (cv) cv.textContent = VIDEOS.length;

  /* Glissement amorti vers une position entière */
  function slide(obj, target, render, ms) {
    cancelAnimationFrame(obj.raf);
    var from = obj.pos;
    var t0 = 0;
    obj.anim = true;
    function tick(now) {
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / ms);
      var e = 1 - Math.pow(1 - p, 3);
      obj.pos = from + (target - from) * e;
      render();
      if (p < 1) obj.raf = requestAnimationFrame(tick);
      else obj.anim = false;
    }
    obj.raf = requestAnimationFrame(tick);
  }

  /* ── Rail de position (gauche) : glisser pour parcourir ── */
  function railSync(state) {
    if (!state.railEl) return;
    var n = state.items.length;
    var ratio = n > 1 ? state.active / (n - 1) : 0;
    var pct = (ratio * 100).toFixed(2) + '%';
    state.railThumb.style.top = pct;
    state.railNum.style.top = pct;
    state.railNum.textContent = pad(state.active + 1) + ' / ' + pad(n);
  }

  function railBind(railEl, state, render) {
    if (!railEl) return;
    var track = railEl.querySelector('.gx-rail-track');
    var thumb = railEl.querySelector('.gx-rail-thumb');
    var num = railEl.querySelector('.gx-rail-n');
    if (!track || !thumb || !num) return;
    state.railEl = railEl;
    state.railThumb = thumb;
    state.railNum = num;
    var pid = null;

    function seek(e) {
      var r = track.getBoundingClientRect();
      var ratio = clamp((e.clientY - r.top) / r.height, 0, 1);
      var n = state.items.length;
      state.pos = ratio * Math.max(0, n - 1);
      render();
    }

    railEl.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      e.stopPropagation();
      pid = e.pointerId;
      railEl.classList.add('drag');
      try { railEl.setPointerCapture(pid); } catch (err) { }
      seek(e);
    });
    railEl.addEventListener('pointermove', function (e) {
      if (pid !== e.pointerId) return;
      seek(e);
    });
    function end(e) {
      if (pid !== e.pointerId) return;
      pid = null;
      railEl.classList.remove('drag');
      try { railEl.releasePointerCapture(e.pointerId); } catch (err) { }
      slide(state, Math.round(state.pos), render, 300);
    }
    railEl.addEventListener('pointerup', end);
    railEl.addEventListener('pointercancel', end);
  }

  /* ══════════════════════════════════════════════════════════
     1. HÉLICE — PHOTOGRAPHIES
     Chaque image est posée sur une spirale : elle tourne autour
     d'un axe vertical et descend d'un cran. On fait tourner le
     tout horizontalement (glisser, flèches, clavier).
     ══════════════════════════════════════════════════════════ */
  var helixEl = document.getElementById('gxHelix');
  var helixIn = document.getElementById('gxHelixIn');
  var numP = document.getElementById('gxNumP');

  var HX = {
    pos: 0, active: 0, step: 40, dy: 60, r: 420, cw: 300, ch: 225, vis: 9,
    items: [], drag: null, raf: 0, moved: 0
  };

  function hMeasure() {
    if (!helixEl) return;
    var w = helixEl.clientWidth || 1000;
    var m = w < 720;
    /* Cartes en 4:3 : l'image occupe toute la face avant. */
    HX.cw = Math.min(w * (m ? 0.52 : 0.27), m ? 220 : 310);
    HX.ch = HX.cw * 0.75;
    /* Un cran = 40° : neuf cartes font le tour, comme la référence.
       Sur mobile, un rayon plus large évite que les cartes se chevauchent. */
    HX.step = m ? 38 : 40;
    HX.vis = Math.min(PHOTOS.length, 9);
    HX.r = HX.cw * 1.45;
    HX.dy = HX.ch * (m ? 0.36 : 0.26);
  }

  function buildHelix() {
    if (!helixIn) return;
    var html = '';
    for (var i = 0; i < PHOTOS.length; i++) {
      var m = PHOTOS[i];
      html += '<div class="gx-hc" data-i="' + i + '" role="button" tabindex="-1"'
        + ' aria-label="Photo ' + (i + 1) + ' sur ' + PHOTOS.length + ', agrandir">'
        + '<div class="gx-f gx-fr">'
        + '<span class="gx-pv">'
        + (m.s ? '<img src="' + esc(m.s) + '" alt="" loading="lazy" decoding="async">' : '')
        + '</span>'
        + '<span class="gx-cap">'
        + '<b>MALILOG EXPO 2027</b><em>PHOTO</em>'
        + '<span class="gx-hc-open" aria-hidden="true">'
        + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
        + ' stroke-linecap="round" stroke-linejoin="round">'
        + '<path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5"/></svg>'
        + '</span></span></div>'
        + '<div class="gx-f gx-bk" aria-hidden="true">'
        + '<span class="gx-bk-k">MLX · MALILOG</span>'
        + '<b class="gx-bk-n">' + pad(i + 1) + '</b>'
        + '</div></div>';
    }
    helixIn.innerHTML = html;
    HX.items = Array.prototype.slice.call(helixIn.children);
    for (var j = 0; j < HX.items.length; j++) {
      var it = HX.items[j];
      it.__fr = it.firstElementChild;
      it.__bk = it.lastElementChild;
      it.__num = it.__bk.lastElementChild;
    }
  }

  function renderHelix() {
    var n = PHOTOS.length;
    if (!n || !helixEl) return;
    var half = (helixEl.clientHeight || 480) / 2;
    var lim = HX.vis / 2;            /* demi-tour visible de l'hélice */
    var i, el, k, a, rad, c, x, z, y, fop, bop, vf, edge, s;

    HX.active = ((Math.round(HX.pos) % n) + n) % n;

    for (i = 0; i < n; i++) {
      el = HX.items[i];
      if (!el) continue;
      k = wrap(i - HX.pos, n);
      if (Math.abs(k) > lim) {
        el.style.visibility = 'hidden';
        el.__fr.style.opacity = '0';
        el.__bk.style.opacity = '0';
        continue;
      }

      a = k * HX.step;
      rad = a * Math.PI / 180;
      c = Math.cos(rad);
      x = Math.sin(rad) * HX.r;
      z = c * HX.r - HX.r;
      y = k * HX.dy;
      /* Deux faces : l'image jusqu'à 90°, puis le numéro au dos.
         C'est ce qui donne les grands chiffres dans le fond. */
      edge = clamp((lim - Math.abs(k)) / 0.5, 0, 1);
      vf = 1 - clamp((Math.abs(y) - half * 0.80) / (half * 0.45), 0, 1);
      fop = Math.max(0, c) * edge * vf;
      bop = Math.max(0, -c) * 0.46 * edge * vf;
      s = 1 + 0.06 * Math.pow(Math.max(0, 1 - Math.abs(k)), 1.5);

      el.style.width = HX.cw + 'px';
      el.style.height = HX.ch + 'px';
      el.style.marginLeft = (-HX.cw / 2) + 'px';
      el.style.marginTop = (-HX.ch / 2) + 'px';
      el.style.visibility = 'visible';
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,'
        + z.toFixed(1) + 'px) rotateY(' + a.toFixed(1) + 'deg) scale(' + s.toFixed(3) + ')';
      el.__fr.style.opacity = fop.toFixed(3);
      el.__bk.style.opacity = bop.toFixed(3);
      el.__num.style.fontSize = Math.round(HX.cw * 0.28) + 'px';
      el.classList.toggle('on', Math.abs(k) < 0.5);
    }

    if (numP) numP.textContent = pad(HX.active + 1) + ' / ' + pad(n);
    railSync(HX);
  }

  function hStep(d) {
    slide(HX, Math.round(HX.pos) + d, renderHelix, 520);
  }

  if (helixEl) {
    helixEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      HX.drag = { x: e.clientX, p: HX.pos, id: e.pointerId };
      HX.moved = 0;
      helixEl.classList.add('drag');
      try { helixEl.setPointerCapture(e.pointerId); } catch (err) { }
    });

    helixEl.addEventListener('pointermove', function (e) {
      if (!HX.drag) return;
      var dx = e.clientX - HX.drag.x;
      HX.moved = Math.max(HX.moved, Math.abs(dx));
      HX.pos = HX.drag.p - dx / (HX.cw * 0.55);
      renderHelix();
    });

    function hRelease(e, open) {
      if (!HX.drag) return;
      var tap = HX.moved <= 8;
      var d = HX.drag;
      try { helixEl.releasePointerCapture(d.id); } catch (err) { }
      HX.drag = null;
      helixEl.classList.remove('drag');
      slide(HX, Math.round(HX.pos), renderHelix, 420);
      /* Le clic est traité ici : la capture du pointeur peut rediriger
         l'événement click vers le conteneur et perdre la carte visée. */
      if (open && tap && e && e.clientX != null) {
        var hit = document.elementFromPoint(e.clientX, e.clientY);
        var card = hit && hit.closest ? hit.closest('.gx-hc') : null;
        if (card && helixEl.contains(card)) {
          HX.moved = 99;
          openLB(PHOTOS, Number(card.getAttribute('data-i')));
        }
      }
    }
    helixEl.addEventListener('pointerup', function (e) { hRelease(e, true); });
    helixEl.addEventListener('pointercancel', function (e) { hRelease(e, false); });

    helixEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); AUTO.until = Date.now() + 9000; hStep(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); AUTO.until = Date.now() + 9000; hStep(-1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(PHOTOS, HX.active); }
    });

    helixEl.addEventListener('click', function (e) {
      var b = e.target.closest('.gx-hc');
      if (!b || HX.moved > 8) { HX.moved = 0; return; }
      HX.moved = 0;
      openLB(PHOTOS, Number(b.getAttribute('data-i')));
    });
  }

  /* ── Défilement automatique de l'hélice ──
     Une carte toutes les ~4,2 s. Le mouvement se met en veille dès que le
     visiteur touche, survole ou pilote l'hélice, et reprend après 9 s de
     calme. Il s'arrête aussi hors écran, onglet caché, visionneuse
     ouverte, et si le visiteur a demandé à réduire les animations. */
  var AUTO = { hover: false, until: 0, visible: true, reduce: false };
  try { AUTO.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { }

  function autoTick() {
    if (AUTO.reduce || AUTO.hover || Date.now() < AUTO.until) return;
    if (document.hidden || !AUTO.visible || HX.drag || HX.anim) return;
    if (lb && !lb.hidden) return;
    hStep(1);
  }

  if (helixEl && !AUTO.reduce) {
    setInterval(autoTick, 4200);
    helixEl.addEventListener('pointerdown', function () { AUTO.until = Date.now() + 9000; });
    helixEl.addEventListener('wheel', function () { AUTO.until = Date.now() + 6000; }, { passive: true });
    helixEl.addEventListener('mouseenter', function () { AUTO.hover = true; });
    helixEl.addEventListener('mouseleave', function () { AUTO.hover = false; });
    helixEl.addEventListener('focusin', function () { AUTO.until = Date.now() + 9000; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        AUTO.visible = entries[0].isIntersecting;
      }, { threshold: 0.2 }).observe(helixEl);
    }
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) AUTO.until = Date.now() + 2500;
    });
  }

  var prevP = document.getElementById('gxPrevP');
  var nextP = document.getElementById('gxNextP');
  if (prevP) prevP.addEventListener('click', function () { AUTO.until = Date.now() + 9000; hStep(-1); });
  if (nextP) nextP.addEventListener('click', function () { AUTO.until = Date.now() + 9000; hStep(1); });

  /* ══════════════════════════════════════════════════════════
     2. ANNEAU — VIDÉOS
     Les vignettes sont posées sur un cercle vu de face : celles
     de côté s'enfoncent en perspective. On tourne l'anneau pour
     amener une vidéo au centre, puis on clique pour la lire.
     ══════════════════════════════════════════════════════════ */
  var ringEl = document.getElementById('gxRing');
  var ringIn = document.getElementById('gxRingIn');
  var numV = document.getElementById('gxNumV');

  var RG = {
    pos: 0, active: 0, step: 30, r: 560, cw: 300, ch: 190,
    items: [], drag: null, raf: 0, moved: 0
  };

  function rMeasure() {
    if (!ringEl) return;
    var w = ringEl.clientWidth || 1000;
    var m = w < 720;
    var n = Math.max(VIDEOS.length, 1);
    RG.cw = Math.min(w * (m ? 0.56 : 0.26), m ? 230 : 320);
    /* Carte vidéo : image 16:9 dans un cadre blanc + ligne de légende. */
    RG.ch = RG.cw * 0.695;
    RG.step = Math.min(360 / Math.max(n, 3), m ? 34 : 42);
    RG.r = clamp((RG.cw * 1.18) / (2 * Math.sin((RG.step / 2) * Math.PI / 180)), 380, 1300);
  }

  function buildRing() {
    if (!ringIn) return;
    var html = '';
    for (var i = 0; i < VIDEOS.length; i++) {
      var m = VIDEOS[i];
      html += '<div class="gx-vc' + (m.s ? '' : ' gx-vc-empty') + '" data-i="' + i + '"'
        + ' role="button" tabindex="-1" aria-label="Vidéo ' + (i + 1) + ' sur ' + VIDEOS.length + ', lire">'
        + '<div class="gx-f gx-vf">'
        + '<span class="gx-pv">'
        + (m.s ? '<img src="' + esc(m.s) + '" alt="" loading="lazy" decoding="async">' : '')
        + '<span class="gx-vpl"><span>'
        + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
        + '</span></span>'
        + (m.d ? '<span class="gx-vd">' + esc(m.d) + '</span>' : '')
        + '</span>'
        + '<span class="gx-cap">'
        + '<b>MALILOG EXPO 2027</b><em>VIDÉO</em>'
        + '<span class="gx-hc-open" aria-hidden="true">'
        + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
        + ' stroke-linecap="round" stroke-linejoin="round">'
        + '<path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5"/></svg>'
        + '</span></span></div>'
        + '<div class="gx-f gx-vb" aria-hidden="true">'
        + '<span class="gx-bk-k">MLX · MALILOG</span>'
        + '<b class="gx-bk-n">' + pad(i + 1) + '</b>'
        + '</div></div>';
    }
    ringIn.innerHTML = html;
    RG.items = Array.prototype.slice.call(ringIn.children);
    for (var j = 0; j < RG.items.length; j++) {
      var it = RG.items[j];
      it.__fr = it.firstElementChild;
      it.__bk = it.lastElementChild;
      it.__num = it.__bk.lastElementChild;
    }
  }

  function renderRing() {
    var n = VIDEOS.length;
    if (!n || !ringEl) return;
    var lim = 180 / RG.step;         /* demi-tour de l'anneau */
    var i, el, k, a, rad, c, x, z, fop, bop, edge;

    RG.active = ((Math.round(RG.pos) % n) + n) % n;

    for (i = 0; i < n; i++) {
      el = RG.items[i];
      if (!el) continue;
      k = wrap(i - RG.pos, n);
      if (Math.abs(k) > lim) {
        el.style.visibility = 'hidden';
        el.__fr.style.opacity = '0';
        el.__bk.style.opacity = '0';
        continue;
      }

      a = k * RG.step;
      rad = a * Math.PI / 180;
      c = Math.cos(rad);
      x = Math.sin(rad) * RG.r;
      z = c * RG.r - RG.r;
      edge = clamp((lim - Math.abs(k)) / 0.5, 0, 1);
      /* La vignette s'efface en tournant, le numéro apparaît au dos. */
      fop = Math.max(0, c) * edge;
      bop = Math.max(0, -c) * 0.46 * edge;

      el.style.width = RG.cw + 'px';
      el.style.height = RG.ch + 'px';
      el.style.marginLeft = (-RG.cw / 2) + 'px';
      el.style.marginTop = (-RG.ch / 2) + 'px';
      el.style.visibility = 'visible';
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(1) + 'px)'
        + ' rotateY(' + a.toFixed(1) + 'deg)';
      el.__fr.style.opacity = fop.toFixed(3);
      el.__bk.style.opacity = bop.toFixed(3);
      el.__num.style.fontSize = Math.round(RG.cw * 0.26) + 'px';
      el.classList.toggle('on', Math.abs(k) < 0.5);
    }

    if (numV) numV.textContent = pad(RG.active + 1) + ' / ' + pad(n);
    railSync(RG);
  }

  function rStep(d) {
    slide(RG, Math.round(RG.pos) + d, renderRing, 520);
  }

  if (ringEl) {
    ringEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      RG.drag = { x: e.clientX, p: RG.pos, id: e.pointerId };
      RG.moved = 0;
      ringEl.classList.add('drag');
      try { ringEl.setPointerCapture(e.pointerId); } catch (err) { }
    });

    ringEl.addEventListener('pointermove', function (e) {
      if (!RG.drag) return;
      var dx = e.clientX - RG.drag.x;
      RG.moved = Math.max(RG.moved, Math.abs(dx));
      RG.pos = RG.drag.p - dx / (RG.cw * 0.55);
      renderRing();
    });

    function rRelease(e, open) {
      if (!RG.drag) return;
      var tap = RG.moved <= 8;
      var d = RG.drag;
      try { ringEl.releasePointerCapture(d.id); } catch (err) { }
      RG.drag = null;
      ringEl.classList.remove('drag');
      slide(RG, Math.round(RG.pos), renderRing, 480);
      if (open && tap && e && e.clientX != null) {
        var hit = document.elementFromPoint(e.clientX, e.clientY);
        var card = hit && hit.closest ? hit.closest('.gx-vc') : null;
        if (card && ringEl.contains(card)) {
          RG.moved = 99;
          openLB(VIDEOS, Number(card.getAttribute('data-i')));
        }
      }
    }
    ringEl.addEventListener('pointerup', function (e) { rRelease(e, true); });
    ringEl.addEventListener('pointercancel', function (e) { rRelease(e, false); });

    ringEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); rStep(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); rStep(-1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(VIDEOS, RG.active); }
    });

    ringEl.addEventListener('click', function (e) {
      var b = e.target.closest('.gx-vc');
      if (!b || RG.moved > 8) { RG.moved = 0; return; }
      RG.moved = 0;
      openLB(VIDEOS, Number(b.getAttribute('data-i')));
    });
  }

  var prevV = document.getElementById('gxPrevV');
  var nextV = document.getElementById('gxNextV');
  if (prevV) prevV.addEventListener('click', function () { rStep(-1); });
  if (nextV) nextV.addEventListener('click', function () { rStep(1); });

  /* ══════════════════════════════════════════════════════════
     3. VISIONNEUSE — plein écran
     ══════════════════════════════════════════════════════════ */
  var lb = document.getElementById('gxLb');
  var stageEl = document.getElementById('gxStage');
  var thumbsEl = document.getElementById('gxThumbs');
  var numEl = document.getElementById('gxNum');
  var closeBtn = document.getElementById('gxClose');
  var prevBtn = document.getElementById('gxPrev');
  var nextBtn = document.getElementById('gxNext');

  var LB = { list: [], idx: 0, lastFocus: null };

  function openLB(list, idx) {
    LB.list = list || [];
    LB.idx = idx || 0;
    LB.lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add('gx-lock');
    buildThumbs();
    show();
    if (closeBtn) closeBtn.focus();
  }

  function closeLB() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove('gx-lock');
    if (stageEl) stageEl.innerHTML = '';
    if (LB.lastFocus && LB.lastFocus.focus) LB.lastFocus.focus();
  }

  function show() {
    var m = LB.list[LB.idx];
    if (!m || !stageEl) return;

    if (m.t === 'v') {
      var html = '';
      if (m.f) {
        /* Lecteur natif : fichier MP4 servi par le site (aucune marque). */
        html = '<div class="gx-ratio"><video controls autoplay playsinline preload="metadata"'
          + (m.s ? ' poster="' + esc(m.s) + '"' : '') + '>'
          + '<source src="' + esc(m.f) + '" type="video/mp4">'
          + 'Votre navigateur ne peut pas lire cette vidéo.'
          + '</video></div>';
      } else {
        var src = '';
        if (m.vi) {
          src = 'https://player.vimeo.com/video/' + encodeURIComponent(m.vi)
            + '?autoplay=1&title=0&byline=0&portrait=0';
        } else if (m.y) {
          src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.y)
            + '?autoplay=1&rel=0&playsinline=1';
        }
        html = src
          ? '<div class="gx-ratio"><iframe src="' + src + '"'
            + ' allow="autoplay; encrypted-media; picture-in-picture; fullscreen"'
            + ' allowfullscreen></iframe></div>'
          : '<div class="gx-ratio gx-noif">'
            + (m.s ? '<img src="' + esc(m.s) + '" alt="">' : '')
            + '<div class="gx-soon"><b>Vidéo à venir</b>'
            + '<span>Le lecteur s\'affichera ici dès la mise en ligne.</span></div></div>';
      }
      stageEl.innerHTML = html;
    } else {
      stageEl.innerHTML = '<img src="' + esc(m.s) + '" alt="' + esc(m.c || '') + '">';
    }

    if (numEl) numEl.textContent = pad(LB.idx + 1) + ' / ' + pad(LB.list.length);
    if (lb) lb.setAttribute('data-single', LB.list.length < 2 ? 'true' : 'false');

    var th = thumbsEl ? thumbsEl.children[LB.idx] : null;
    if (thumbsEl) {
      for (var i = 0; i < thumbsEl.children.length; i++) {
        thumbsEl.children[i].classList.toggle('on', i === LB.idx);
      }
      if (th && th.scrollIntoView) th.scrollIntoView({ block: 'nearest', inline: 'center' });
    }

    var next = LB.list[(LB.idx + 1) % LB.list.length];
    if (next && next.t === 'p' && next.s) { var im = new Image(); im.src = next.s; }
  }

  function step(d) {
    var len = LB.list.length;
    if (len < 2) return;
    LB.idx = (LB.idx + d + len) % len;
    show();
  }

  function buildThumbs() {
    if (!thumbsEl) return;
    var html = '';
    for (var i = 0; i < LB.list.length; i++) {
      var m = LB.list[i];
      html += '<button type="button" class="gx-th" data-t="' + i + '"'
        + ' aria-label="Média ' + (i + 1) + '">'
        + (m.s ? '<img src="' + esc(m.s) + '" alt="" loading="lazy">' : '')
        + (m.t === 'v' ? '<span class="gx-thv"></span>' : '')
        + '</button>';
    }
    thumbsEl.innerHTML = html;
  }

  if (thumbsEl) {
    thumbsEl.addEventListener('click', function (e) {
      var b = e.target.closest('.gx-th');
      if (!b) return;
      LB.idx = Number(b.getAttribute('data-t'));
      show();
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLB);
  if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });

  if (lb) {
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target === stageEl) closeLB();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') closeLB();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  /* Balayage tactile dans la visionneuse */
  var tx = 0, ty = 0;
  if (stageEl) {
    stageEl.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    }, { passive: true });
    stageEl.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - tx;
      var dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ══════════════════════════════════════════════════════════
     4. MISE EN ROUTE
     ══════════════════════════════════════════════════════════ */
  function layout() {
    hMeasure();
    rMeasure();
    renderHelix();
    renderRing();
  }

  buildHelix();
  buildRing();
  railBind(document.getElementById('gxRailP'), HX, renderHelix);
  railBind(document.getElementById('gxRailV'), RG, renderRing);
  layout();

  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(layout, 160);
  });

  /* Les images arrivent après : on re-rend une fois chargées */
  window.addEventListener('load', layout);
})();
