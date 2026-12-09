/* ══════════════════════════════════════════════════════════════
   MLX MALILOG EXPO 2027 — CATALOGUE DES MÉDIAS
   Fichier : assets/js/media.js
   ──────────────────────────────────────────────────────────────
   Une seule source de vérité pour deux pages :
     · index.html    → hélice photos + anneau vidéos (assets/js/gallery.js)
     · galerie.html  → mosaïque + rail vidéos (assets/js/galerie-page.js)

   POUR AJOUTER UN MÉDIA : compléter le tableau ci-dessous.
   L'ordre du tableau = l'ordre d'apparition partout.

   Photo :       { t:'p', s:'img/galerie/photo-01.jpg' }
   Vidéo Vimeo : { t:'v', vi:'ID_VIMEO', s:'img/galerie/video-01.jpg', d:'04:12' }

   - s  : la photo, ou la vignette de la vidéo. C'est le seul visuel affiché.
   - vi : identifiant Vimeo (hébergement chez Vimeo : aucune bande passante
          consommée sur le serveur du site).
   - d  : durée affichée sur la vignette (facultatif).
   - c  : description réservée à l'accessibilité (jamais affichée).
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  window.MLX_MEDIA = [

  { t: 'p', s: 'img/galerie/photo-01.jpg' },
  { t: 'p', s: 'img/galerie/photo-02.jpg' },
  { t: 'p', s: 'img/galerie/photo-03.jpg' },
  { t: 'p', s: 'img/galerie/photo-04.jpg' },
  { t: 'p', s: 'img/galerie/photo-05.jpg' },
  { t: 'p', s: 'img/galerie/photo-06.jpg' },
  { t: 'p', s: 'img/galerie/photo-07.jpg' },
  { t: 'p', s: 'img/galerie/photo-08.jpg' },
  { t: 'p', s: 'img/galerie/photo-09.jpg' },
  { t: 'p', s: 'img/galerie/photo-10.jpg' },
  { t: 'p', s: 'img/galerie/photo-11.jpg' },
  { t: 'p', s: 'img/galerie/photo-12.jpg' },
  { t: 'p', s: 'img/galerie/photo-13.jpg' },
  { t: 'p', s: 'img/galerie/photo-14.jpg' },
  { t: 'p', s: 'img/galerie/photo-15.jpg' },
  { t: 'p', s: 'img/galerie/photo-16.jpg' },
  { t: 'p', s: 'img/galerie/photo-17.jpg' },
  { t: 'p', s: 'img/galerie/photo-18.jpg' },
  { t: 'p', s: 'img/galerie/photo-19.jpg' },
  { t: 'p', s: 'img/galerie/photo-20.jpg' },
  { t: 'p', s: 'img/galerie/photo-21.jpg' },
  { t: 'p', s: 'img/galerie/photo-22.jpg' },
  { t: 'p', s: 'img/galerie/photo-23.jpg' },
  { t: 'p', s: 'img/galerie/photo-24.jpg' },
  { t: 'p', s: 'img/galerie/photo-25.jpg' },
  { t: 'p', s: 'img/galerie/photo-26.jpg' },
  { t: 'p', s: 'img/galerie/photo-27.jpg' },
  { t: 'p', s: 'img/galerie/photo-28.jpg' },
  { t: 'p', s: 'img/galerie/photo-29.jpg' },
  { t: 'p', s: 'img/galerie/photo-30.jpg' },
  { t: 'p', s: 'img/galerie/photo-31.jpg' },
  { t: 'p', s: 'img/galerie/photo-32.jpg' },
  { t: 'p', s: 'img/galerie/photo-33.jpg' },
  { t: 'p', s: 'img/galerie/photo-34.jpg' },
  { t: 'p', s: 'img/galerie/photo-35.jpg' },
  { t: 'p', s: 'img/galerie/photo-36.jpg' },
  { t: 'p', s: 'img/galerie/photo-37.jpg' },
  { t: 'p', s: 'img/galerie/photo-38.jpg' },
  { t: 'p', s: 'img/galerie/photo-39.jpg' },
  { t: 'p', s: 'img/galerie/photo-40.jpg' },
  { t: 'p', s: 'img/galerie/photo-41.jpg' },
  { t: 'p', s: 'img/galerie/photo-42.jpg' },
  { t: 'p', s: 'img/galerie/photo-43.jpg' },
  { t: 'p', s: 'img/galerie/photo-44.jpg' },
  { t: 'p', s: 'img/galerie/photo-45.jpg' },
  { t: 'p', s: 'img/galerie/photo-46.jpg' },
  { t: 'p', s: 'img/galerie/photo-47.jpg' },
  { t: 'p', s: 'img/galerie/photo-48.jpg' },
  { t: 'p', s: 'img/galerie/photo-49.jpg' },
  { t: 'p', s: 'img/galerie/photo-50.jpg' },
  { t: 'p', s: 'img/galerie/photo-51.jpg' },
  { t: 'p', s: 'img/galerie/photo-52.jpg' },
  { t: 'p', s: 'img/galerie/photo-53.jpg' },
  { t: 'p', s: 'img/galerie/photo-54.jpg' },
  { t: 'p', s: 'img/galerie/photo-55.jpg' },
  { t: 'p', s: 'img/galerie/photo-56.jpg' },
  { t: 'p', s: 'img/galerie/photo-57.jpg' },
  { t: 'p', s: 'img/galerie/photo-58.jpg' },
  { t: 'p', s: 'img/galerie/photo-59.jpg' },
  { t: 'p', s: 'img/galerie/photo-60.jpg' },
  { t: 'p', s: 'img/galerie/photo-61.jpg' },
  { t: 'p', s: 'img/galerie/photo-62.jpg' },
  { t: 'p', s: 'img/galerie/photo-63.jpg' },
  { t: 'p', s: 'img/galerie/photo-64.jpg' },
  { t: 'p', s: 'img/galerie/photo-65.jpg' },
  { t: 'p', s: 'img/galerie/photo-66.jpg' },
  { t: 'p', s: 'img/galerie/photo-67.jpg' },
  { t: 'p', s: 'img/galerie/photo-68.jpg' },
  { t: 'p', s: 'img/galerie/photo-69.jpg' },
  { t: 'p', s: 'img/galerie/photo-70.jpg' },
  { t: 'p', s: 'img/galerie/photo-71.jpg' },
  { t: 'p', s: 'img/galerie/photo-72.jpg' },
  { t: 'p', s: 'img/galerie/photo-73.jpg' },
  { t: 'p', s: 'img/galerie/photo-74.jpg' },
  { t: 'p', s: 'img/galerie/photo-75.jpg' },
  { t: 'p', s: 'img/galerie/photo-76.jpg' },
  { t: 'v', vi: '1253776635', s: 'img/galerie/video-01.jpg', d: '03:28' },
  { t: 'v', vi: '1253776634', s: 'img/galerie/video-02.jpg', d: '29:50' },
  { t: 'v', vi: '1253776633', s: 'img/galerie/video-03.jpg', d: '33:01' },
  ];
})();
