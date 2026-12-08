/* ══════════════════════════════════════════════════════════════
   MLX MALILOG EXPO 2027 — GALERIE MÉDIAS
   Fichier : assets/js/gallery.js
   ──────────────────────────────────────────────────────────────
   POUR AJOUTER UN MÉDIA : compléter le tableau MEDIA ci-dessous.

   Photo :  { t:'p', s:'img/galerie/photo-01.jpg', w:1600, h:1067, c:'Légende' }
   Vidéo MP4 :     { t:'v', f:'img/galerie/video-01.mp4', s:'img/galerie/video-01.jpg',
                     w:1280, h:720, c:'Titre', d:'04:12' }
   Vidéo Vimeo :   { t:'v', vi:'ID_VIMEO', s:'img/galerie/video-01.jpg',
                     w:1280, h:720, c:'Titre', d:'04:12' }
   Vidéo YouTube : { t:'v', y:'ID_YOUTUBE', s:'img/galerie/video-01.jpg',
                     w:1280, h:720, c:'Titre', d:'04:12' }

   - f  : chemin du fichier MP4 (lecteur natif, aucune marque, aucun tiers).
   - vi : identifiant Vimeo (le nombre dans vimeo.com/123456789).
   - y  : identifiant YouTube (la partie après youtu.be/ ou v=).
          Un seul des trois. Priorité : f > vi > y.
   - s : vignette affichée dans la grille (photo ou image de la vidéo).
   - w / h : dimensions réelles de l'image (évite les sauts de mise en page).
   - c : légende.   d : durée affichée sur la vignette vidéo.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var MEDIA = [
    /* — Démonstration : remplacer par les photos de la conférence — */
    { t: 'p', s: 'img/hero-logistics-corridor.jpg', w: 1440, h: 1080, c: 'Le corridor logistique Bamako–Dakar' },
    { t: 'p', s: 'img/institutional-leadership.jpg', w: 700, h: 522, c: 'Autorités et institutions réunies autour du projet' },
    { t: 'v', y: '', s: '', w: 1280, h: 720, c: "Allocution d'ouverture — conférence de lancement", d: '04:12' },
    { t: 'p', s: 'img/bamako-aerial-overview.jpg', w: 1200, h: 896, c: 'Bamako, carrefour des corridors ouest-africains' },
    { t: 'p', s: 'img/international-business-forum.jpg', w: 900, h: 675, c: "Forum d'affaires international" },
    { t: 'p', s: 'img/strategic-vision.jpg', w: 900, h: 672, c: 'Vision 2027 : connecter le Mali au monde' },
    { t: 'p', s: 'img/nuit-des-transporteurs.jpg', w: 1080, h: 724, c: 'La Nuit des Transporteurs, veille du lancement' },
    { t: 'v', y: '', s: '', w: 1280, h: 720, c: "Table ronde — les corridors de l'AES", d: '12:38' },
    { t: 'p', s: 'img/logistics-investment-background.jpg', w: 1200, h: 896, c: 'Investissements et infrastructures logistiques' },
    { t: 'p', s: 'img/regional-cooperation-network.jpg', w: 700, h: 522, c: 'Coopération régionale, espace AES' },
    { t: 'p', s: 'img/infrastructure-development.jpg', w: 700, h: 522, c: 'Développement des infrastructures' },
    { t: 'p', s: 'img/international-visibility.jpg', w: 700, h: 525, c: 'Visibilité internationale du salon' },
    { t: 'v', y: '', s: '', w: 1280, h: 720, c: 'Signature des partenariats fondateurs', d: '02:05' },
    { t: 'p', s: 'img/regional-business-development.jpg', w: 700, h: 522, c: 'Développement économique régional' },
    { t: 'p', s: 'img/strategic-partnerships.jpg', w: 700, h: 469, c: 'Partenariats stratégiques scellés à Bamako' },
    { t: 'p', s: 'img/regional-logistics-network.jpg', w: 700, h: 522, c: 'Le réseau logistique régional en mouvement' }
  ];

  var grid = document.getElementById('gxGrid');
  if (!grid) return;

  var lb = document.getElementById('gxLb');
  var stage = document.getElementById('gxStage');
  var thumbs = document.getElementById('gxThumbs');
  var numEl = document.getElementById('gxNum');
  var capEl = document.getElementById('gxCap');
  var moreBtn = document.getElementById('gxMore');
  var emptyEl = document.getElementById('gxEmpty');
  var closeBtn = document.getElementById('gxClose');
  var prevBtn = document.getElementById('gxPrev');
  var nextBtn = document.getElementById('gxNext');
  var tabBtns = document.querySelectorAll('[data-gx-filter]');

  var PATTERN = ['a', 'b', 'c', 'c'];
  var STEP = 8;
  var state = { filter: 'all', limit: 12, list: [], idx: 0 };
  var lastFocus = null;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function keep(m) {
    return state.filter === 'all' ||
      (state.filter === 'p' && m.t === 'p') ||
      (state.filter === 'v' && m.t === 'v');
  }

  function playIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  }

  /* ── Carte de la mosaïque ── */
  function card(m, i) {
    var c = esc(m.c);
    var cls = 'gx-card gx-' + PATTERN[i % 4] + (m.t === 'v' && !m.s ? ' gx-txt' : '');
    var label = (m.t === 'v' ? 'Lire la vidéo : ' : 'Agrandir la photo : ') + m.c;
    var inner = '';

    if (m.t === 'v' && !m.s) {
      inner = '<span class="gx-ph" aria-hidden="true"></span>';
    } else {
      inner = '<img src="' + esc(m.s) + '" alt="' + (m.t === 'v' ? '' : c) + '"'
        + ' width="' + (m.w || 1600) + '" height="' + (m.h || 1067) + '"'
        + ' loading="lazy" decoding="async">';
    }

    if (m.t === 'v') {
      inner += '<span class="gx-play" aria-hidden="true"><span>' + playIcon() + '</span></span>'
        + '<span class="gx-dur">' + esc(m.d || 'Vidéo') + '</span>';
    }

    return '<button type="button" class="' + cls + '" data-i="' + i + '"'
      + ' aria-label="' + esc(label) + '">'
      + inner
      + '<span class="gx-idx">' + pad(i + 1) + '</span>'
      + '<span class="gx-cap2">' + c + '</span>'
      + '</button>';
  }

  /* ── Rendu + compteurs ── */
  function render() {
    var all = MEDIA, p = 0, v = 0, i;
    for (i = 0; i < all.length; i++) { if (all[i].t === 'v') v++; else p++; }

    var list = [];
    for (i = 0; i < all.length; i++) { if (keep(all[i])) list.push(all[i]); }
    state.list = list;

    var n = Math.min(state.limit, list.length);
    var html = '';
    for (i = 0; i < n; i++) html += card(list[i], i);
    grid.innerHTML = html;

    moreBtn.hidden = n >= list.length;
    emptyEl.hidden = list.length > 0;
    grid.classList.toggle('gx-few', list.length <= 3 && list.length > 0);

    setCount('all', p + v);
    setCount('p', p);
    setCount('v', v);
    setStat('p', p);
    setStat('v', v);
  }

  function setStat(k, n) {
    var el = document.querySelector('[data-gx-count="' + k + '"]');
    if (el) el.textContent = n;
  }

  function setCount(filter, n) {
    var el = document.querySelector('[data-gx-filter="' + filter + '"] i');
    if (el) el.textContent = n;
  }

  /* ── Filtres ── */
  for (var t = 0; t < tabBtns.length; t++) {
    tabBtns[t].addEventListener('click', function () {
      var f = this.getAttribute('data-gx-filter');
      if (f === state.filter) return;
      state.filter = f;
      state.limit = 12;
      for (var j = 0; j < tabBtns.length; j++) {
        var on = tabBtns[j] === this;
        tabBtns[j].classList.toggle('on', on);
        tabBtns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      render();
    });
  }

  /* ── Charger plus ── */
  moreBtn.addEventListener('click', function () {
    var from = state.limit;
    state.limit = Math.min(state.limit + STEP, state.list.length);
    var html = '';
    for (var i = from; i < state.limit; i++) html += card(state.list[i], i);
    grid.insertAdjacentHTML('beforeend', html);
    moreBtn.hidden = state.limit >= state.list.length;
  });

  /* ── Ouverture d'un média ── */
  grid.addEventListener('click', function (e) {
    var c = e.target.closest('.gx-card');
    if (!c) return;
    open(Number(c.getAttribute('data-i')));
  });

  function open(i) {
    state.idx = i;
    lastFocus = document.activeElement;
    buildThumbs();
    show();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { lb.classList.add('on'); });
    closeBtn.focus();
  }

  function close() {
    lb.classList.remove('on');
    document.body.style.overflow = '';
    setTimeout(function () {
      lb.hidden = true;
      stage.innerHTML = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 280);
  }

  function step(d) {
    var len = state.list.length;
    if (len < 2) return;
    state.idx = (state.idx + d + len) % len;
    show();
  }

  function show() {
    var m = state.list[state.idx];
    if (!m) return;
    var c = esc(m.c);

    if (m.t === 'v') {
      var html = '', src = '';
      if (m.f) {
        /* Lecteur natif : fichier MP4 servi par le site (aucune marque). */
        html = '<div class="gx-ratio"><video controls autoplay playsinline'
          + ' preload="metadata"'
          + (m.s ? ' poster="' + esc(m.s) + '"' : '')
          + ' aria-label="' + c + '">'
          + '<source src="' + esc(m.f) + '" type="video/mp4">'
          + 'Votre navigateur ne peut pas lire cette vidéo.'
          + '</video></div>';
      } else {
        if (m.vi) {
          src = 'https://player.vimeo.com/video/' + encodeURIComponent(m.vi)
            + '?autoplay=1&title=0&byline=0&portrait=0';
        } else if (m.y) {
          src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.y)
            + '?autoplay=1&rel=0&playsinline=1';
        }
        if (src) {
          html = '<div class="gx-ratio"><iframe src="' + src + '"'
            + ' title="' + c + '"'
            + ' allow="autoplay; encrypted-media; picture-in-picture; fullscreen"'
            + ' allowfullscreen></iframe></div>';
        } else {
          html = '<div class="gx-ratio gx-noif">'
            + (m.s ? '<img src="' + esc(m.s) + '" alt="">' : '')
            + '<div class="gx-soon"><b>Vidéo à venir</b>'
            + '<span>Le lecteur s\'affichera ici dès la mise en ligne.</span></div></div>';
        }
      }
      stage.innerHTML = html;
    } else {
      stage.innerHTML = '<img src="' + esc(m.s) + '" alt="' + c + '">';
    }

    numEl.textContent = pad(state.idx + 1) + ' / ' + pad(state.list.length);
    capEl.textContent = m.c || '';
    lb.setAttribute('data-single', state.list.length < 2 ? 'true' : 'false');

    var th = thumbs.children[state.idx];
    for (var i = 0; i < thumbs.children.length; i++) {
      thumbs.children[i].classList.toggle('on', i === state.idx);
    }
    if (th && th.scrollIntoView) th.scrollIntoView({ block: 'nearest', inline: 'center' });

    var next = state.list[(state.idx + 1) % state.list.length];
    if (next && next.t === 'p' && next.s) { var im = new Image(); im.src = next.s; }
  }

  function buildThumbs() {
    var html = '';
    for (var i = 0; i < state.list.length; i++) {
      var m = state.list[i];
      html += '<button type="button" class="gx-th" data-t="' + i + '"'
        + ' aria-label="Média ' + (i + 1) + '">'
        + (m.s ? '<img src="' + esc(m.s) + '" alt="" loading="lazy">' : '')
        + (m.t === 'v' ? '<span class="gx-thv"></span>' : '')
        + '</button>';
    }
    thumbs.innerHTML = html;
  }

  thumbs.addEventListener('click', function (e) {
    var b = e.target.closest('.gx-th');
    if (!b) return;
    state.idx = Number(b.getAttribute('data-t'));
    show();
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', function () { step(-1); });
  nextBtn.addEventListener('click', function () { step(1); });

  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target === stage) close();
  });

  /* ── Clavier ── */
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowLeft') { step(-1); }
    else if (e.key === 'ArrowRight') { step(1); }
    else if (e.key === 'Tab') { trap(e); }
  });

  function trap(e) {
    var f = lb.querySelectorAll('button, iframe, [tabindex]:not([tabindex="-1"])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ── Balayage tactile ── */
  var tx = 0, ty = 0;
  stage.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    tx = e.touches[0].clientX;
    ty = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx;
    var dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  render();
})();
