# MLX MALILOG EXPO 2027
## Dossier de production — Version finale

**Organisé par GRAPHIC COM · Commissaire Général : Aboubacar BATHILY**
**contact@salonsigma.com · +223 63 15 14 60 · salonsigma.com**

---

## 📁 STRUCTURE DU PROJET

```
mlx-malilog-expo-2027/
├── index.html                              ← Page principale (HTML structuré & commenté)
├── galerie.html                            ← Page galerie complète (mosaïque + rail vidéos)
├── README.md                               ← Ce fichier
├── assets/
│   ├── css/
│   │   ├── main.css                        ← Feuille de style (Design System v3 + DELTA REFINEMENTS)
│   │   └── galerie.css                     ← Styles propres à la page galerie
│   └── js/
│       ├── main.js                         ← Scripts (nav, menu, FAQ, compteurs, …)
│       ├── media.js                        ← Catalogue unique des photos et vidéos (MLX_MEDIA)
│       ├── gallery.js                      ← Galerie d'accueil (hélice + anneau + visionneuse)
│       └── galerie-page.js                 ← Page galerie (mosaïque + rail + visionneuse)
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
| `galerie.html` | Page galerie complète | bandeau, mosaïque photos, rail vidéos, visionneuse |
| `assets/css/main.css` | Styles (Design System v3 + DELTA REFINEMENTS) | 29 sections (tokens, layout, nav, hero, responsive, …) |
| `assets/css/galerie.css` | Styles de la page galerie | bandeau, mosaïque, rail, pied de page |
| `assets/js/main.js` | Comportements | 10 modules (nav scroll, menu mobile, smooth scroll, reveal, compteurs, FAQ, lazy-load, newsletters, …) |
| `assets/js/media.js` | Catalogue des médias | `MLX_MEDIA` (photos + vidéos), partagé par les deux pages |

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

La galerie a deux mises en scène sur l'accueil :

- **Photographies → hélice 3D.** Les images tournent autour d'un axe vertical ; on fait
  glisser pour faire tourner, on clique pour agrandir. L'hélice **défile toute seule**
  (une carte toutes les ~4 s) et se met en pause dès qu'on la touche, la survole ou
  utilise le clavier.
- **Vidéos → anneau 3D.** Les vignettes forment un cercle ; on le fait tourner, on clique
  pour lire la vidéo en plein écran.

Les photos sont posées dans des **cartes blanches** : image arrondie, légende
« MALILOG EXPO 2027 », pastille `PHOTO` et bouton d'agrandissement. Chaque carte a
**deux faces** : la photo devant, son numéro derrière. Quand l'hélice tourne, l'image
s'efface et le grand chiffre apparaît dans le fond — c'est ce qui donne la profondeur.
Les vidéos reprennent exactement la même carte (pastille `VIDÉO`, bouton de lecture et
durée sur la vignette). Un **rail vertical à gauche** indique la position dans la galerie ;
on peut aussi le glisser pour parcourir.

### Page dédiée : `galerie.html`

Le lien **« Voir toute la galerie »** (en haut à droite de la section) ouvre une page
complète :

- les 76 photographies en **mosaïque** (4 colonnes sur ordinateur, 2 sur mobile) ;
- les vidéos dans un **rail horizontal** (glisser, flèches, clavier) ;
- la même visionneuse plein écran, avec un **lien direct** par média
  (`galerie.html#photo-12`, `galerie.html#video-2`).

### Le catalogue : un seul fichier

Tout se passe dans **`assets/js/media.js`**, dans le tableau `MLX_MEDIA`. Il est partagé
par l'accueil (`assets/js/gallery.js`) et par la page galerie
(`assets/js/galerie-page.js`). L'ordre du tableau = l'ordre d'apparition partout.

**Une photo** (fichier dans `img/galerie/`) :
```js
{ t: 'p', s: 'img/galerie/photo-01.jpg' }
```

**Une vidéo** — Vimeo (recommandé : aucune bande passante serveur) :
```js
{ t: 'v', vi: 'ID_VIMEO', s: 'img/galerie/video-01.jpg', d: '29:50' }
```
- `s` : la photo, ou la vignette de la vidéo. C'est le seul visuel affiché.
- `vi` : identifiant Vimeo (le nombre dans `vimeo.com/123456789`).
- `f` : à défaut, chemin d'un MP4 servi par le site (déconseillé : consomme le trafic).
- `d` : durée affichée sur la vignette (facultatif).
- `c` : description pour l'accessibilité uniquement (facultatif, jamais affichée).

> **Photos** : JPEG ≤ 1280 px, ~130 Ko, qualité 82 (les 76 photos fournies pèsent 9,7 Mo).
> **Vignettes vidéo** : 1280 px de large, ~100 Ko. Sans vignette, l'anneau affiche « À venir ».
> **Vidéos** : hébergées sur Vimeo en visibilité « non listée ». YouTube est exclu.

### Bande passante — ce qu'il faut savoir

| Poste | Poids | Chargé quand ? |
|---|---|---|
| Photos | 76 × ~130 Ko ≈ **9,7 Mo** | à l'ouverture de la section / de la page galerie (lazy loading) |
| Vignettes vidéo | 3 × ~100 Ko ≈ **0,3 Mo** | à l'ouverture de la section / de la page galerie |
| Vidéos | **0 Mo sur le serveur** | lecture assurée par Vimeo, au clic |

Une visite complète sans lire de vidéo ≈ **10 Mo**. Aucune vidéo ne transite par le
serveur du site : le stockage et la diffusion sont assurés par Vimeo.
Sur `galerie.html`, les images se chargent **au fil du défilement** : l'ouverture de la
page ne télécharge que les premières rangées.

| Plateforme | Gratuit | Marque affichée | Pour 30 min de vidéo |
|---|---|---|---|
| **Vimeo Free** | oui (quota d'envoi hebdomadaire) | logo discret | **oui** |
| Cloudflare R2 | 10 Go stockés, trafic sortant offert | aucune | oui, compte à créer |
| Cloudflare Stream | ~0,30 $/mois pour 60 min stockées | aucune | oui, payant |
| MP4 sur le site | oui (stockage + trafic du serveur) | **aucune** | déconseillé (249 Mo) |
| YouTube | illimité | logo + vidéos suggérées | **exclu par le client** |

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
