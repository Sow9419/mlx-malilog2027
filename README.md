# MLX MALILOG EXPO 2027
## Dossier de production — Version finale

**Organisé par GRAPHIC COM · Commissaire Général : Aboubacar BATHILY**
**contact@salonsigma.com · +223 63 15 14 60 · salonsigma.com**

---

## 📁 STRUCTURE DU PROJET

```
mlx-malilog-expo-2027/
├── index.html                              ← Page principale (HTML structuré & commenté)
├── README.md                               ← Ce fichier
├── assets/
│   ├── css/
│   │   └── main.css                        ← Feuille de style (Design System v3 + DELTA REFINEMENTS)
│   └── js/
│       ├── main.js                         ← Scripts (nav, menu, FAQ, compteurs, …)
│       └── gallery.js                      ← Galerie médias (données + visionneuse)
└── img/
    ├── hero-logistics-corridor.jpg         ← HERO principal — 1440×1080 (328KB)
    ├── strategic-vision.jpg                ← Section Vision — 900×672 (89KB)
    ├── bamako-aerial-overview.jpg          ← Section Bamako bg — 1200×896 (213KB)
    ├── logistics-investment-background.jpg ← CTA + footer bg — 1200×896 (193KB)
    ├── international-business-forum.jpg    ← Mosaïque — événements — 900×675 (95KB)
    ├── international-visibility.jpg        ← Carte Visibilité — 700×525 (51KB)
    ├── regional-business-development.jpg   ← Carte Business — 700×522 (48KB)
    ├── institutional-leadership.jpg        ← Carte Influence — 700×522 (56KB)
    ├── regional-logistics-network.jpg      ← Carte Réseau — 700×522 (55KB)
    ├── strategic-partnerships.jpg          ← Why Partner — collaboration — 700×469 (77KB)
    ├── infrastructure-development.jpg      ← Why Partner — infrastructure — 700×522 (100KB)
    ├── regional-cooperation-network.jpg    ← Why Partner — réseau — 700×522 (64KB)
    ├── logo-mlx-white.png                  ← Logo MLX blanc (utilisé nav + footer)
    ├── logo-mlx-orange.png                 ← Logo MLX orange (fond clair)
    ├── logo-mlx.png                        ← Logo MLX (base)
    ├── logo-graphiccom.png                 ← Logo GRAPHIC COM (footer)
    ├── favicon.png                         ← Favicon site (64×64)
    └── partners/
        ├── fondateur-1/2/3.png             ← Logos Partenaires Fondateurs
        ├── platine-1→5.png                 ← Logos Sponsors Platine
        ├── media-1→6.png                   ← Logos Partenaires Médias
        └── instit-1→6.png                  ← Logos Partenaires Institutionnels
```

### 🗂️ Organisation du code (HTML / CSS / JS)

Depuis la refactorisation, le code est divisé en 3 fichiers pour plus de maintenabilité :

| Fichier | Rôle | Sections commentées |
|---|---|---|
| `index.html` | Structure & contenu | 5 blocs `<head>` + 16 sections `<body>` + footer |
| `assets/css/main.css` | Styles (Design System v3 + DELTA REFINEMENTS) | 29 sections (tokens, layout, nav, hero, responsive, …) |
| `assets/js/main.js` | Comportements | 10 modules (nav scroll, menu mobile, smooth scroll, reveal, compteurs, FAQ, lazy-load, newsletters, …) |

> **Note** : les images de fond définies dans `main.css` utilisent le chemin `../../img/…` (relatif au fichier CSS). Ne pas les re-renommer `img/…` sous peine de casser le rendu.

---

## 🚀 DÉPLOIEMENT cPANEL

1. Connectez-vous à cPanel
2. Gestionnaire de fichiers → `public_html/`
3. Uploadez le ZIP → Clic droit → **Extract**
4. Déplacez le contenu de `mlx-malilog-expo-2027/` à la racine de `public_html/`
5. Vérifiez que `index.html` et le dossier `img/` sont au même niveau

---

## 🖼️ REMPLACER UNE IMAGE

Gardez **exactement le même nom de fichier**, remplacez-le dans le bon dossier.

| Section | Fichier à remplacer |
|---|---|
| Photo principale (Hero) | `img/hero-logistics-corridor.jpg` |
| Section Vision | `img/strategic-vision.jpg` |
| Section Bamako | `img/bamako-aerial-overview.jpg` |
| CTA + Footer | `img/logistics-investment-background.jpg` |
| Mosaïque conférences | `img/international-business-forum.jpg` |
| Logo MLX (nav + footer) | `img/logo-mlx-white.png` |
| Favicon | `img/favicon.png` |
| Partenaire Fondateur 1 | `img/partners/fondateur-1.png` |

---

## 🎬 GALERIE — AJOUTER PHOTOS ET VIDÉOS

La galerie a deux mises en scène, sans titre ni légende :

- **Photographies → hélice 3D.** Les images tournent autour d'un axe vertical ; on fait
  glisser pour faire tourner, on clique pour agrandir.
- **Vidéos → anneau 3D.** Les vignettes forment un cercle ; on le fait tourner, on clique
  pour lire la vidéo en plein écran.

Tout se passe dans **`assets/js/gallery.js`**, en haut du fichier, dans le tableau `MEDIA`.
L'ordre du tableau = l'ordre d'apparition dans chaque galerie.

**Une photo** (fichier dans `img/galerie/`) :
```js
{ t: 'p', s: 'img/galerie/photo-01.jpg' }
```

**Une vidéo** — MP4 hébergé (lecteur natif, **aucune marque**) :
```js
{ t: 'v', f: 'img/galerie/video-01.mp4', s: 'img/galerie/video-01.jpg', d: '04:12' }
```

**Une vidéo** — Vimeo (lecteur premium, sans publicité) :
```js
{ t: 'v', vi: 'ID_VIMEO', s: 'img/galerie/video-01.jpg', d: '04:12' }
```

**Une vidéo** — YouTube (gratuit, illimité, mais logo et suggestions visibles) :
```js
{ t: 'v', y: 'ID_YOUTUBE', s: 'img/galerie/video-01.jpg', d: '04:12' }
```
- `s` : la photo, ou la vignette de la vidéo. C'est le seul visuel affiché.
- `f` : chemin du fichier MP4 servi par le site.
- `vi` : identifiant Vimeo (le nombre dans `vimeo.com/123456789`).
- `y` : identifiant YouTube (partie après `youtu.be/` ou `v=`).
- Un seul des trois. Priorité : `f` > `vi` > `y`.
- `d` : durée affichée sur la vignette (facultatif).
- `c` : description pour l'accessibilité uniquement (facultatif, jamais affichée).

> **Photos** : JPEG/WebP ≤ 1600 px de large, ~150 Ko. Les cartes sont recadrées en 4:3 ;
> prévoir un cadrage central.
> **Vignettes vidéo** : même poids qu'une photo (16:9 conseillé). Sans vignette, l'anneau
> affiche une tuile « À venir ».
> **Vidéos MP4** : 720p H.264 + AAC, ~1,2 Mb/s (≈ 55 Mo pour 6 min). Rien n'est téléchargé
> avant le clic : l'anneau n'affiche que la vignette `s`.
> **Encodage** (ffmpeg, une commande par fichier) :
> ```
> ffmpeg -i source.mov -vf scale=-2:720 -c:v libx264 -crf 24 -preset slow \
>   -profile:v main -movflags +faststart -c:a aac -b:a 96k video-01.mp4
> ```
> **Vimeo gratuit** : 3 Go seulement pour les vidéos intégrées au site. Pour 10–20 vidéos,
> prévoir le plan Creator (50 Go).

### Bande passante — ce qu'il faut savoir

| Poste | Poids | Chargé quand ? |
|---|---|---|
| Photos | ~150 Ko × 20 = **3 Mo** | à l'ouverture de la section |
| Vignettes vidéo | ~60 Ko × 20 = **1,2 Mo** | à l'ouverture de la section |
| Une vidéo MP4 | ~30 Mo (3 min en 720p) | **seulement au clic**, une à la fois |

Une visite complète de la galerie sans lire de vidéo ≈ **4 Mo**. Chaque lecture de vidéo
ajoute ~30 Mo. Pour 10–20 clips, l'ensemble des fichiers pèse 0,5 à 1 Go.

| Plateforme | Gratuit | Marque affichée | Pour 10–20 vidéos |
|---|---|---|---|
| **MP4 sur le site** | oui (stockage + trafic du serveur) | **aucune** | oui si disque/trafic suffisants |
| Cloudflare R2 | 10 Go stockés, trafic sortant offert | aucune | à partir de ~1 Go, sans frais |
| Cloudflare Stream | ~0,30 $/mois pour 60 min stockées | aucune | ~1 $/mois, très confortable |
| Vimeo Free | 3 Go intégrables seulement | logo Vimeo | non |
| Vimeo Creator | payant | logo masquable | oui |
| YouTube (non répertorié) | illimité | logo + vidéos suggérées | oui, mais marque imposée |

---

## ✏️ MODIFIER LE TEXTE

Ouvrez `index.html` dans VS Code, Notepad++ ou Sublime Text.

| Chercher | Modifier |
|---|---|
| `Octobre 2027` | Date de l'événement |
| `contact@salonsigma.com` | Email de contact |
| `+223 63 15 14 60` | Téléphone mobile |
| `20 28 48 19` | Téléphone bureau |
| `Aboubacar BATHILY` | Commissaire Général |
| `Centre International de Conférences de Bamako` | Lieu exact |

---

## 🔧 CONNECTER LE FORMULAIRE

Remplacez la ligne `onclick="alert(...)` du bouton par une action Formspree :

```html
<!-- Dans index.html, trouvez le bouton Envoyer et ajoutez action au form -->
<form action="https://formspree.io/f/VOTRE_ID" method="POST">
```

Ou utilisez le script PHP de votre hébergeur.

---

## 📋 PROMPT CLAUDE — pour continuer les modifications

```
Tu es un développeur web senior.
Tu travailles sur le site MLX MALILOG EXPO 2027.

RÈGLES :
- Ne reconstruis JAMAIS depuis zéro.
- Travaille uniquement sur index.html fourni.
- Conserve : palette #E8651A (orange) / #0B1D35 (navy), Inter + Playfair Display.
- Toutes les images sont dans img/ et img/partners/.
- Logos partenaires : img/partners/*.png — ne jamais modifier les fichiers logo.
- Année de référence : 2027.

CONTEXTE :
Site : MLX MALILOG EXPO 2027, premier salon logistique du Mali.
Organisateur : GRAPHIC COM / Aboubacar BATHILY, Bamako.
Contact : contact@salonsigma.com / +223 63 15 14 60.

MODIFICATIONS :
[Décrivez ici précisément ce que vous souhaitez]
```

---

*Version 2027 · Produit par GRAPHIC COM · Bamako, Mali*
