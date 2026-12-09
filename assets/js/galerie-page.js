/* ══════════════════════════════════════════════════════════════
   MLX MALILOG EXPO 2027 — PAGE GALERIE
   Fichier : assets/js/galerie-page.js
   ──────────────────────────────────────────────────────────────
   Page /galerie.html :
     · mosaïque de photographies (colonnes CSS, 4 / 2)
     · rail horizontal de vidéos (glisser, flèches, clavier)
     · visionneuse plein écran commune
   Le catalogue des médias est dans assets/js/media.js.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var MEDIA = window.MLX_MEDIA || [];
  if (!MEDIA.length) return;

  var PHOTOS = [];
  var VIDEOS = [];
  for (var i = 0; i < MEDIA.length; i++) {
    if (MEDIA[i].t === 'v') VIDEOS.push(MEDIA[i]); else PHOTOS.push(MEDIA[i]);
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var ICON_ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
    + ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5"/></svg>';

  var ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  var ICON_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
    + ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5"/></svg>';

  /* ── Compteurs du bandeau ── */
  var cp = document.querySelector('[data-gp-count="p"]');
  var cv = document.querySelector('[data-gp-count="v"]');
  if (cp) cp.textContent = PHOTOS.length;
  if (cv) cv.textContent = pad(VIDEOS.length);

  /* ══════════════════════════════════════════════════════════
     1. MOSAÏQUE — PHOTOGRAPHIES
     ══════════════════════════════════════════════════════════ */
  var masEl = document.getElementById('mas');

  function buildPhotos() {
    if (!masEl) return;
    var html = '';
    for (var i = 0; i < PHOTOS.length; i++) {
      var m = PHOTOS[i];
      if (!m.s) continue;
      html += '<button type="button" class="mas-i" data-i="' + i + '"'
        + ' aria-label="Agrandir la photographie ' + (i + 1) + ' sur ' + PHOTOS.length + '">'
        + '<img src="' + esc(m.s) + '" alt="' + esc(m.c || '') + '"'
        + ' loading="lazy" decoding="async" draggable="false">'
        + '<span class="mas-o">' + ICON_ZOOM + '</span>'
        + '<span class="mas-n">' + pad(i + 1) + '</span>'
        + '</button>';
    }
    masEl.innerHTML = html;
  }

  if (masEl) {
    masEl.addEventListener('click', function (e) {
      var b = e.target.closest('.mas-i');
      if (b) openLB(PHOTOS, Number(b.getAttribute('data-i')));
    });
  }

  /* ══════════════════════════════════════════════════════════
     2. RAIL HORIZONTAL — VIDÉOS
     ══════════════════════════════════════════════════════════ */
  var reelEl = document.getElementById('reel');
  var reelIn = document.getElementById('reelIn');
  var barEl = document.getElementById('reelBar');

  function buildVideos() {
    if (!reelIn) return;
    var html = '';
    for (var i = 0; i < VIDEOS.length; i++) {
      var m = VIDEOS[i];
      html += '<button type="button" class="vcd" data-i="' + i + '"'
        + ' aria-label="Lire la vidéo ' + (i + 1) + ' sur ' + VIDEOS.length + '">'
        + '<span class="vcd-pv">'
        + (m.s ? '<img src="' + esc(m.s) + '" alt="" loading="lazy" decoding="async" draggable="false">' : '')
        + '<span class="gx-vpl"><span>' + ICON_PLAY + '</span></span>'
        + (m.d ? '<span class="gx-vd">' + esc(m.d) + '</span>' : '')
        + '</span>'
        + '<span class="gx-cap"><b>MALILOG EXPO 2027</b><em>VIDÉO</em>'
        + '<span class="gx-hc-open" aria-hidden="true">' + ICON_OPEN + '</span></span>'
        + '</button>';
    }
    reelIn.innerHTML = html;
  }

  function cardStep() {
    if (!reelIn || !reelIn.firstElementChild) return 320;
    return reelIn.firstElementChild.getBoundingClientRect().width + 14;
  }

  function reelSync() {
    if (!barEl || !reelEl) return;
    var track = reelEl.scrollWidth;
    var view = reelEl.clientWidth;
    if (!track) return;
    var max = track - view;
    var p = max > 0 ? reelEl.scrollLeft / max : 0;
    var full = barEl.parentElement.clientWidth;
    var w = Math.max(24, Math.min(full, full * (view / track)));
    barEl.style.width = w + 'px';
    barEl.style.transform = 'translateX(' + ((full - w) * p).toFixed(1) + 'px)';
  }

  /* État du glissement (déclaré avant les écouteurs pour rester lisible). */
  var drag = null;
  var reelMoved = 0;

  if (reelEl) {
    reelEl.addEventListener('scroll', reelSync, { passive: true });
    if (reelIn) {
      reelEl.addEventListener('click', function (e) {
        var b = e.target.closest('.vcd');
        if (!b || reelMoved > 8) { reelMoved = 0; return; }
        reelMoved = 0;
        openLB(VIDEOS, Number(b.getAttribute('data-i')));
      });
    }

    /* Glisser à la souris : le tactile garde son défilement natif. */
    reelEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, s: reelEl.scrollLeft };
      reelMoved = 0;
      reelEl.classList.add('drag');
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      reelMoved = Math.max(reelMoved, Math.abs(dx));
      reelEl.scrollLeft = drag.s - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!drag) return;
      drag = null;
      reelEl.classList.remove('drag');
      setTimeout(function () { reelMoved = 0; }, 0);
    });

    reelEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); reelEl.scrollBy({ left: cardStep(), behavior: 'smooth' }); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); reelEl.scrollBy({ left: -cardStep(), behavior: 'smooth' }); }
    });
  }

  var pvBtn = document.getElementById('gpPrevV');
  var nxBtn = document.getElementById('gpNextV');
  if (pvBtn) pvBtn.addEventListener('click', function () {
    if (reelEl) reelEl.scrollBy({ left: -cardStep(), behavior: 'smooth' });
  });
  if (nxBtn) nxBtn.addEventListener('click', function () {
    if (reelEl) reelEl.scrollBy({ left: cardStep(), behavior: 'smooth' });
  });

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

  var LB = { list: [], idx: 0, lastFocus: null, kind: '' };

  function setHash(kind, n) {
    try { history.replaceState(null, '', '#' + kind + '-' + n); } catch (e) { }
  }

  function clearHash() {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
  }

  function openLB(list, idx) {
    if (!lb) return;
    LB.list = list || [];
    LB.idx = idx || 0;
    LB.kind = (LB.list[LB.idx] && LB.list[LB.idx].t === 'v') ? 'video' : 'photo';
    LB.lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add('gx-lock');
    buildThumbs();
    show();
    setHash(LB.kind, LB.idx + 1);
    if (closeBtn) closeBtn.focus();
  }

  function closeLB() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove('gx-lock');
    if (stageEl) stageEl.innerHTML = '';
    clearHash();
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
            + ' title="Lecture de la vidéo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"'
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
    if (lb && !lb.hidden) setHash(LB.kind, LB.idx + 1);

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
  buildPhotos();
  buildVideos();
  reelSync();

  /* Lien direct : galerie.html#photo-12 ou #video-2 */
  (function openFromHash() {
    var m = /^#(photo|video)-(\d+)$/.exec(location.hash || '');
    if (!m) return;
    var n = Math.max(1, Number(m[2])) - 1;
    if (m[1] === 'video' && n < VIDEOS.length) openLB(VIDEOS, n);
    else if (m[1] === 'photo' && n < PHOTOS.length) openLB(PHOTOS, n);
  })();

  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(reelSync, 150);
  });
  window.addEventListener('load', reelSync);
})();
