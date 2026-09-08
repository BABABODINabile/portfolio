# Charte Graphique — Portfolio BABABODI Nabile

> Version 2.0 — Base **Anthracite** + Accent **Terracotta** · Mise à jour : 07/09/2026
> Domaine : `nabile-bababodi.dev`

---

## 1. Philosophie

Un portfolio doit être **sérieux et original**. Le sérieux vient de la rigueur : base neutre,
typographie sobre, espacement maîtrisé. L'originalité vient d'un **contre-pied assumé** :
un accent chaud (terracotta) posé sur un fond froid (anthracite), là où la majorité des
portfolios développeurs utilisent du cyan/violet.

Règle d'or : **60-30-10**

| Surface | Part | Rôle |
|---|---|---|
| Fond neutre | 60 % | Anthracite — le sérieux |
| Textes & structure | 30 % | Blanc / gris perle — la lisibilité |
| Accent | 10 % | Terracotta — boutons, liens actifs, focus, hover |

L'accent **n'accentue que ce qui doit être accentué**. S'il est partout, il n'accentue plus rien.

---

## 2. Logo & Signature

### Monogramme
- Gravé `BN` en **Space Grotesk Bold**, dégradé terracotta (`#DE9375 → #A84E2C`).
- Présent dans le header (logo) et comme favicon.

### Signature complète
`BABABODI Nabile` — **Space Grotesk Bold** 1.25rem, `text-primary`.

### Rôle-type
- Header : monogramme à gauche, nav + switch FR/EN à droite.
- Footer : nom + description courte + réseaux.

---

## 3. Couleurs

### 3.1 Base sombre (par défaut)

| Token | Hex | Usage | Contraste (sur fond base) |
|---|---|---|---|
| `--color-bg-primary` | `#12131C` | Fond principal | — |
| `--color-bg-secondary` | `#181A24` | Sections alternées | — |
| `--color-bg-elevated` | `#23262F` | Cartes, surfaces hautes | — |
| `--color-bg-glass` | `rgba(35,38,47,.7)` | Verre dépoli (`glass`) | — |
| `--color-text-primary` | `#FFFFFF` | Titres, texte fort | 17.5:1 |
| `--color-text-secondary` | `#A5A7B4` | Corps de texte | 8.1:1 |
| `--color-text-muted` | `#6B6E80` | Légendes, meta | 4.6:1 |
| `--color-border` | `rgba(255,255,255,.08)` | Bordures fines | — |
| `--color-border-hover` | `rgba(255,255,255,.16)` | Bordures au survol | — |
| `--color-surface` | `rgba(255,255,255,.03)` | Fonds d'éléments subtils (chips, champs) | — |
| `--color-surface-hover` | `rgba(255,255,255,.06)` | Fonds au survol | — |
| `--color-card-shadow` | `rgba(0,0,0,.45)` | Ombres portées cartes (éventail arch.) | — |

### 3.2 L'accent — Terracotta (le « 10 % »)

| Token | Hex | Usage |
|---|---|---|
| `--color-accent` | `#C86B49` | Accent principal — liens, icônes, dots (5.0:1 sur fond ✓) |
| `--color-accent-light` | `#DE9375` | Surfaces claires, catégorie 1 skills |
| `--color-accent-dark` | `#A84E2C` | **Fond des boutons CTA** — texte blanc (5.5:1 ✓ AA) |
| `--color-accent-glow` | `rgba(200,107,73,.3)` | Halos (`box-shadow`) |
| `--color-accent-secondary*` | rampe sombre `#A84E2C` → `#8A3D22` | Gradients d'appui |
| `--color-accent-tertiary*` | rampe claire `#DE9375` → `#ECA784` | Gradients d'appui, blobs |

> **Règle hue unique** : TOUTES les variantes restent dans la famille terracotta. Interdiction
> de réintroduire une seconde teinte décorative (bleu, violet, vert, rose).

### 3.3 Exceptions sémantiques (cachetées, non décoratives)
- Statut « disponible » : vert `#22c55e` (dot de présence About).
- Succès formulaire : `#22c55e → #16a34a`.
- Sélection texte : fond terracotta, texte `bg-primary`.

### 3.4 Mode clair (`[data-theme="light"]`)
Identités conservées, valeurs inversées pour rester AA sur fond clair :

| Token | Hex |
|---|---|
| `--color-bg-primary` | `#F9F6F0` |
| `--color-bg-secondary` | `#F0EDE6` |
| `--color-bg-elevated` | `#FFFFFF` |
| `--color-text-primary` | `#1A1A1A` |
| `--color-text-secondary` | `#55544E` |
| `--color-text-muted` | `#8E8C84` |
| `--color-accent` | `#AA4E2C` |
| `--color-accent-light` | `#C86B49` |
| `--color-accent-dark` | `#823B20` |

---

## 4. Typographie

### 4.1 Familles
| Rôle | Police | Graisses | Usage |
|---|---|---|---|
| Affichage | **Space Grotesk** | 500 – 600 – 700 | Titres, monogramme, rôle |
| Texte | **Inter** | 400 – 500 – 600 | Corps, UI, légendes |

Chargées via Google Fonts avec `display=swap`, `preconnect` avant récupération.

### 4.2 Échelle
| Élément | Taille | Interligne | Grasse |
|---|---|---|---|
| Hero H1 | `clamp(2.5rem, 7vw, 4.5rem)` | 1.05 | 700, `-0.03em` |
| Rôle hero | `clamp(1.5rem, 4vw, 2.75rem)` | — | 600 (Space Grotesk) |
| Titre de section | `clamp(1.75rem, 4vw, 2.5rem)` | — | 700 |
| Titre de carte | `1.375rem` | — | 600 |
| Corps | `0.9375 – 1.0625rem` | 1.65 – 1.8 | 400 |
| Labels/secs | `0.8125rem` + `letter-spacing .12-.15em` | — | 600, uppercase |

---

## 5. Grille & Espacement

| Règle | Valeur |
|---|---|
| Conteneur | `max-width: 72rem` (1152px) |
| Padding conteneur | `1.5rem` en mobile, fluid |
| Sections | `padding: 6rem 0` |
| Grille projets | `repeat(auto-fill, minmax(320px, 1fr))`, gap `1.5rem` |
| Grille skills | `repeat(auto-fit, minmax(300px, 1fr))`, gap `1.5rem` |
| Rayon cartes | `1rem` |
| Rayon pills / boutons | `999px` |
| Header | fixe, `72px` de hauteur |
| Breakpoints | `768px` (menu mobile), `640px` (skills 1col) |

---

## 6. Matière & Effets

- `.glass` : `bg-glass` + `blur(12px)` + bordure `border`.
- `.mesh-bg` : 1 nappe terracotta (`rgba 0.18`) + 2 nappes neutres — jamais 3 teintes vives.
- `.text-gradient` : dégradé **2 tons** terracotta (`accent-light → accent-dark`).
- Halos : `--shadow-glow` terracotta, réservés aux CTA.
- Fond header scrolled : `bg-glass` + `blur(16px)` + bordure basse `border`.

---

## 7. Composants récurrents

### Boutons CTA
- Fond : `linear-gradient(120deg, accent, accent-dark)` (base `accent-dark` **AA**).
- Texte blanc, graisse 600, rayons `999px`.
- Hover : `transform: translateY(-2px)` + halo renforcé.
- Magnétisme léger (`x/y × 0.3`, retour `elastic.out`).

### Badge / tags / pastilles
- Tags projets : fond `rgba(255,255,255,.05)`, bordure `border`, texte `text-secondary`.
- Badge « Featured » : pastille ronde fond `accent`, texte blanc, `blur(8px)` derrière.
- Pastille skill : icône sur fond `rgba(.04)`, teinte accent de catégorie.

### Cartes projets
- Fond `bg-elevated`, bordure `border`, `border-radius 1rem`, rayon hover `0 20px 60px rgba(0,0,0,.4)`.
- Hover : `translateY(-6px)`, bordure et glow dans l'accent unifié `#C86B49`.
- Image 16:10, zoom `scale(1.06)` au survol.

### Cartes architecture (éventail « fan deck »)
- 4 cartes `glass` chevauchées (`width 14rem`, marges négatives), rayons `1rem`, rotations `--fan`
  (`-8° / -5° / +2° / +8°`), **z-index croissant vers la droite** (Infra au premier plan).
  Couches : Frontend, Backend·API, Données, Infra.
- Fond : `linear-gradient` vertical terracotta propre à chaque carte (`--deck-accent` :
  `#DE9375` / `#C86B49` / `#A84E2C` / `#8A3D22`) + grille tech en bas via `mask-image`.
- Bandeau titre sombre (`rgba(12,13,18,.72→.38)`), texte blanc 600 uppercase, centré.
- Footer : `layer-meta` monospace, texte `text-muted`, icône dans `--deck-accent`,
  liste des technos (pas de compteur).
- Ombre portée gauche `--color-card-shadow` ; hover = redressement `rotate(0) translateY(-.75rem)
  scale(1.05)`, z-index 10, bordure + glow `--deck-accent`.
- Breakpoint : empilement vertical dès `900px` (en plus du `768px` global).

### Formulaire
- Champs : fond `rgba(255,255,255,.03)`, bordure `border`, focus = bordure `accent` + anneau 3px `glow`.

---

## 8. Animation

| Usage | Détail |
|---|---|
| Smooth scroll | Lenis — durée `1.2`, easing `1.001 − 2^(−10t)`, synchro `gsap.ticker` |
| Révélation au scroll | GSAP ScrollTrigger, `y: 60 → 0`, durée `1s`, `power3.out` |
| Cascade (groupes) | `stagger .08`, `y:40/scale .95 → 0/1`, `power2.out` |
| Nom du hero | blur-in (`blur(12→0)`, `yPercent 30`), durée `1.4`, `power3.out`, delay `.2` |
| Ligne de rôle | fade + `x:-30 → 0`, stagger `.15` |
| Magnétisme | `mouseleave` → `elastic.out(1,.4)` |
| Bilans scroll | timeline / architecture : durées `.5–.8`, stagger `.2` |

**Accessibilité** : `prefers-reduced-motion: reduce` ⇒ Lenis désactivé, révélations forcées à
l'état visible, zéro animation GSAP. Classe `.js` posée en head (`is:inline`) pour éviter tout FOUC.

---

## 9. États & Accessibilité

- **Focus visible** : anneau 3px `accent-glow` sur les champs ; outlines par défaut conservés.
- **Contrastes clés** (AA) :
  - `text-secondary` sur fond : **8.1:1**
  - `accent` sur fond : **5.0:1**
  - Blanc sur `accent-dark` (CTA) : **5.5:1**
- Ne pas utiliser l'accent pour du texte en dessous de `4.5:1` sur le fond.
- Menu mobile : `aria-expanded`, fermeture au clic, `body.menu-open`.

---

## 10. Do & Don't

**Do**
- Un seul accent, la famille terracotta, à ~10 % de la surface.
- L'accent pour : CTA, liens, hover, focus, dot, badge, timeline.
- Textes secondaires en `text-secondary` (jamais en accent).
- Variantes claires/sombres du terracotta pour créer des hiérarchies.

**Don't**
- Réintroduire cyan / violet / vert / rose décoratifs.
- Dégrader 3 teintes sur un même élément.
- Accent sur du texte de corps (illisible).
- Ajouter une couleur sans passer par un token.

---

## 11. Assets

| Asset | Spec |
|---|---|
| `public/favicon.svg` | Monogramme `BN`, dégradé terracotta (`#DE9375 → #A84E2C`), fond `#12131C`, `rx 20` |
| `public/images/projects/*.svg` (5) | Fond neutre anthracite/élevé, lignes `#3A3D4A`, UN accent terracotta, `viewBox 640×400` |
| `public/robots.txt` | sitemap `sitemap-index.xml` |
| `public/cv-bababodi-nabile.pdf` | CV (placeholder remplaçable) |

---

## 12. État du document

- **À mettre en œuvre** : cette charte doit être synchronisée avec `src/styles/global.css`
  (rampe terracotta, migration `Footer/Contact/LanguageSwitcher`, unifié accents data,
  réinterprétation des assets SVG, CTA sur `accent-dark`).
- Toute évolution visuelle passe par une mise à jour de ce document **puis** des tokens.