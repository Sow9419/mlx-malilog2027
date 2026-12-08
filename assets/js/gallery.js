/* ══════════════════════════════════════════════════════════════
   MLX MALILOG EXPO 2027 — GALERIE MÉDIAS
   Fichier : assets/js/gallery.js
   ──────────────────────────────────────────────────────────────
   Deux mises en scène, une seule liste de médias :
     · Photographies → hélice 3D (glisser pour faire tourner)
     · Vidéos        → anneau 3D  (glisser pour faire tourner)

   POUR AJOUTER UN MÉDIA : compléter le tableau MEDIA ci-dessous.

   Photo :  { t:'p', s:'img/galerie/photo-01.jpg' }
   Vidéo MP4 :     { t:'v', f:'img/galerie/video-01.mp4', s:'img/galerie/video-01.jpg', d:'04:12' }
   Vidéo Vimeo :   { t:'v', vi:'ID_VIMEO', s:'img/galerie/video-01.jpg', d:'04:12' }
   Vidéo YouTube : { t:'v', y:'ID_YOUTUBE', s:'img/galerie/video-01.jpg', d:'04:12' }

   - s  : la photo, ou la vignette de la vidéo. C'est le seul visuel affiché.
   - f / vi / y : source de la vidéo (un seul des trois, priorité f > vi > y).
   - d  : durée affichée sur la vignette (facultatif).
   - c  : description réservée à l'accessibilité (facultatif, jamais affichée).
   - L'ordre du tableau = l'ordre d'apparition dans les deux galeries.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var MEDIA = [
    /* — Démonstration : remplacer par les photos de la conférence — */
    { t: 'p', s: 'img/hero-logistics-corridor.jpg', c: 'Le corridor logistique Bamako–Dakar' },
    { t: 'p', s: 'img/institutional-leadership.jpg', c: 'Autorités et institutions réunies autour du projet' },
    { t: 'v', y: '', s: '', c: "Allocution d'ouverture — conférence de lancement", d: '04:12' },
    { t: 'p', s: 'img/bamako-aerial-overview.jpg', c: 'Bamako, carrefour des corridors ouest-africains' },
    { t: 'p', s: 'img/international-business-forum.jpg', c: "Forum d'affaires international" },
    { t: 'p', s: 'img/strategic-vision.jpg', c: 'Vision 2027 : connecter le Mali au monde' },
    { t: 'p', s: 'img/nuit-des-transporteurs.jpg', c: 'La Nuit des Transporteurs, veille du lancement' },
    { t: 'v', y: '', s: '', c: "Table ronde — les corridors de l'AES", d: '12:38' },
    { t: 'p', s: 'img/logistics-investment-background.jpg', c: 'Investissements et infrastructures logistiques' },
    { t: 'p', s: 'img/regional-cooperation-network.jpg', c: 'Coopération régionale, espace AES' },
    { t: 'p', s: 'img/infrastructure-development.jpg', c: 'Développement des infrastructures' },
    { t: 'p', s: 'img/international-visibility.jpg', c: 'Visibilité internationale du salon' },
    { t: 'v', y: '', s: '', c: 'Signature des partenariats fondateurs', d: '02:05' },
    { t: 'p', s: 'img/regional-business-development.jpg', c: 'Développement économique régional' },
    { t: 'p', s: 'img/strategic-partnerships.jpg', c: 'Partenariats stratégiques scellés à Bamako' },
    { t: 'p', s: 'img/regional-logistics-network.jpg', c: 'Le réseau logistique régional en mouvement' }
  ];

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
    function tick(now) {
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / ms);
      var e = 1 - Math.pow(1 - p, 3);
      obj.pos = from + (target - from) * e;
      render();
      if (p < 1) obj.raf = requestAnimationFrame(tick);
    }
    obj.raf = requestAnimationFrame(tick);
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
    pos: 0, active: 0, step: 44, dy: 88, r: 340, cw: 290,
    items: [], drag: null, raf: 0, moved: 0
  };

  function hMeasure() {
    if (!helixEl) return;
    var w = helixEl.clientWidth || 1000;
    var h = helixEl.clientHeight || 480;
    var m = w < 720;
    HX.step = m ? 40 : 50;
    HX.dy = m ? Math.min(150, h * 0.34) : Math.min(185, h * 0.31);
    HX.r = Math.min(w * (m ? 0.78 : 0.40), m ? 310 : 420);
    HX.cw = Math.min(w * (m ? 0.56 : 0.30), m ? 230 : 330);
  }

  function buildHelix() {
    if (!helixIn) return;
    var html = '';
    for (var i = 0; i < PHOTOS.length; i++) {
      var m = PHOTOS[i];
      html += '<button type="button" class="gx-hc" data-i="' + i + '"'
        + ' aria-label="Photo ' + (i + 1) + ' sur ' + PHOTOS.length + ', agrandir">'
        + (m.s ? '<img src="' + esc(m.s) + '" alt="" loading="lazy" decoding="async">' : '')
        + '<span class="gx-hc-n">' + pad(i + 1) + '</span>'
        + '</button>';
    }
    helixIn.innerHTML = html;
    HX.items = Array.prototype.slice.call(helixIn.children);
  }

  function renderHelix() {
    var n = PHOTOS.length;
    if (!n || !helixEl) return;
    var h = helixEl.clientHeight || 480;
    var half = h / 2;
    var mt = -(HX.cw * 0.75) / 2; /* cartes en 4:3 */
    var i, el, k, a, rad, x, z, y, front, vf, op, blur;

    HX.active = ((Math.round(HX.pos) % n) + n) % n;

    for (i = 0; i < n; i++) {
      el = HX.items[i];
      if (!el) continue;
      k = wrap(i - HX.pos, n);
      if (Math.abs(k) > n / 2 - 0.6) {
        el.style.opacity = '0';
        el.style.visibility = 'hidden';
        continue;
      }

      a = k * HX.step;
      rad = a * Math.PI / 180;
      x = Math.sin(rad) * HX.r;
      z = Math.cos(rad) * HX.r - HX.r;
      y = k * HX.dy;
      front = (Math.cos(rad) + 1) / 2;                 /* 1 devant, 0 derrière */
      vf = 1 - clamp((Math.abs(y) - half * 0.70) / (half * 0.55), 0, 1);
      op = (0.20 + 0.80 * Math.pow(front, 1.7)) * vf;
      blur = (1 - front) * 2.6;

      el.style.width = HX.cw + 'px';
      el.style.marginLeft = (-HX.cw / 2) + 'px';
      el.style.marginTop = mt + 'px';
      el.style.visibility = 'visible';
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,'
        + z.toFixed(1) + 'px) rotateY(' + a.toFixed(1) + 'deg)';
      el.style.opacity = op.toFixed(3);
      el.style.zIndex = String(1000 + Math.round(z));
      el.classList.toggle('on', Math.abs(k) < 0.5);
      /* Le flou va sur l'image : un filtre sur la carte casserait
         le tri des plans en 3D (la carte du dessus passerait derrière). */
      var im = el.firstElementChild;
      if (im && im.tagName === 'IMG') {
        im.style.filter = blur > 0.25 ? 'blur(' + blur.toFixed(1) + 'px)' : 'none';
      }
    }

    if (numP) numP.textContent = pad(HX.active + 1) + ' / ' + pad(n);
  }

  function hStep(d) {
    slide(HX, Math.round(HX.pos) + d, renderHelix, 520);
  }

  if (helixEl) {
    helixEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      HX.drag = { x: e.clientX, p: HX.pos };
      HX.moved = 0;
      helixEl.classList.add('drag');
      try { helixEl.setPointerCapture(e.pointerId); } catch (err) { }
    });

    helixEl.addEventListener('pointermove', function (e) {
      if (!HX.drag) return;
      var dx = e.clientX - HX.drag.x;
      HX.moved = Math.max(HX.moved, Math.abs(dx));
      HX.pos = HX.drag.p - dx / (HX.dy * 0.75);
      renderHelix();
    });

    function hRelease() {
      if (!HX.drag) return;
      HX.drag = null;
      helixEl.classList.remove('drag');
      slide(HX, Math.round(HX.pos), renderHelix, 420);
    }
    helixEl.addEventListener('pointerup', hRelease);
    helixEl.addEventListener('pointercancel', hRelease);

    helixEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); hStep(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); hStep(-1); }
    });

    helixEl.addEventListener('click', function (e) {
      var b = e.target.closest('.gx-hc');
      if (!b || HX.moved > 8) return;
      openLB(PHOTOS, Number(b.getAttribute('data-i')));
    });
  }

  var prevP = document.getElementById('gxPrevP');
  var nextP = document.getElementById('gxNextP');
  if (prevP) prevP.addEventListener('click', function () { hStep(-1); });
  if (nextP) nextP.addEventListener('click', function () { hStep(1); });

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
    pos: 0, active: 0, step: 30, r: 560, cw: 300,
    items: [], drag: null, raf: 0, moved: 0
  };

  function rMeasure() {
    if (!ringEl) return;
    var w = ringEl.clientWidth || 1000;
    var m = w < 720;
    var n = Math.max(VIDEOS.length, 1);
    RG.cw = Math.min(w * (m ? 0.56 : 0.26), m ? 230 : 320);
    RG.step = Math.min(360 / Math.max(n, 3), m ? 34 : 42);
    RG.r = clamp((RG.cw * 1.18) / (2 * Math.sin((RG.step / 2) * Math.PI / 180)), 380, 1300);
  }

  function buildRing() {
    if (!ringIn) return;
    var html = '';
    for (var i = 0; i < VIDEOS.length; i++) {
      var m = VIDEOS[i];
      html += '<button type="button" class="gx-vc' + (m.s ? '' : ' gx-vc-empty') + '"'
        + ' data-i="' + i + '" aria-label="Vidéo ' + (i + 1) + ' sur ' + VIDEOS.length + ', lire">'
        + (m.s ? '<img src="' + esc(m.s) + '" alt="" loading="lazy" decoding="async">' : '')
        + '<span class="gx-vpl"><span>'
        + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
        + '</span></span>'
        + (m.d ? '<span class="gx-vd">' + esc(m.d) + '</span>' : '')
        + (m.s ? '' : '<span class="gx-vempty">À venir</span>')
        + '</button>';
    }
    ringIn.innerHTML = html;
    RG.items = Array.prototype.slice.call(ringIn.children);
  }

  function renderRing() {
    var n = VIDEOS.length;
    if (!n || !ringEl) return;
    var mt = -(RG.cw * 9 / 16) / 2;
    var i, el, k, a, rad, x, z, front, op, blur;

    RG.active = ((Math.round(RG.pos) % n) + n) % n;

    for (i = 0; i < n; i++) {
      el = RG.items[i];
      if (!el) continue;
      k = wrap(i - RG.pos, n);
      if (Math.abs(k) > 4.6) {
        el.style.opacity = '0';
        el.style.visibility = 'hidden';
        continue;
      }

      a = k * RG.step;
      rad = a * Math.PI / 180;
      x = Math.sin(rad) * RG.r;
      z = Math.cos(rad) * RG.r - RG.r;
      front = (Math.cos(rad) + 1) / 2;
      op = 0.14 + 0.86 * Math.pow(front, 1.9);
      blur = (1 - front) * 1.8;

      el.style.width = RG.cw + 'px';
      el.style.marginLeft = (-RG.cw / 2) + 'px';
      el.style.marginTop = mt + 'px';
      el.style.visibility = 'visible';
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(1) + 'px)'
        + ' rotateY(' + a.toFixed(1) + 'deg)';
      el.style.opacity = op.toFixed(3);
      el.style.zIndex = String(1000 + Math.round(z));
      el.classList.toggle('on', Math.abs(k) < 0.5);
      var im = el.firstElementChild;
      if (im && im.tagName === 'IMG') {
        im.style.filter = blur > 0.25 ? 'blur(' + blur.toFixed(1) + 'px)' : 'none';
      }
    }

    if (numV) numV.textContent = pad(RG.active + 1) + ' / ' + pad(n);
  }

  function rStep(d) {
    slide(RG, Math.round(RG.pos) + d, renderRing, 520);
  }

  if (ringEl) {
    ringEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      RG.drag = { x: e.clientX, p: RG.pos };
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

    function rRelease() {
      if (!RG.drag) return;
      RG.drag = null;
      ringEl.classList.remove('drag');
      slide(RG, Math.round(RG.pos), renderRing, 480);
    }
    ringEl.addEventListener('pointerup', rRelease);
    ringEl.addEventListener('pointercancel', rRelease);

    ringEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); rStep(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); rStep(-1); }
    });

    ringEl.addEventListener('click', function (e) {
      var b = e.target.closest('.gx-vc');
      if (!b || RG.moved > 8) return;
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
  layout();

  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(layout, 160);
  });

  /* Les images arrivent après : on re-rend une fois chargées */
  window.addEventListener('load', layout);
})();
