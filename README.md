# AeroMalin.fr

Comparateur éditorial indépendant pour choisir l’accès le plus économique et pratique vers votre aéroport (parkings officiels vs privés avec navette, bus, transferts, vols matinaux).

Site statique généré (SSG) avec **Nuxt 4**, **Vue 3**, **TypeScript strict** et **Tailwind CSS v4** (`@tailwindcss/vite`).

## Prérequis

- **Node.js 24 LTS** (`>= 24.0.0`)
- **npm**

## Installation & Commandes

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Vérifier ESLint, TypeScript (vue-tsc) et Vitest
npm run check

# Lancer individuellement
npm run lint
npm run typecheck
npm test

# Générer le site statique (.output/public) pour Vercel
npm run generate
```

## Architecture

```text
app/
├── assets/css/tailwind.css      # Configuration CSS-first Tailwind CSS v4 (@theme)
├── components/                  # AirportCalculator, ParkingComparisonTable, AffiliateCTA, etc.
├── composables/
│   ├── useAeroSeo.ts            # SEO, canonicals, og:image et JSON-LD (Organization/WebSite/Article)
│   ├── useBeauvaisData.ts       # Accès typé aux données vérifiées BVA
│   └── useTracking.ts           # Événements GA4, envoyés avec l'accord du visiteur
├── config/
│   ├── affiliates.ts            # URLs sortantes centralisées (rel affiliés vs sources officielles)
│   └── site.ts                  # Constantes globales (SITE_URL, EDITORIAL_YEAR, DEFAULT_OG_IMAGE)
├── data/airports/
│   └── paris-beauvais.json      # Grilles tarifaires datées et sourcées (BVA)
├── layouts/default.vue          # Header / Footer uniformes
├── pages/                       # Pages statiques + silo complet /paris-beauvais/*
└── utils/calculator.ts          # Fonctions pures de calcul testées avec Vitest
public/
├── favicon.svg / favicon.ico / apple-touch-icon.png
└── images/                      # Visuels WebP optimisés + og-aeromalin.jpg (1200×630)
tests/
└── calculator.test.ts           # Suite de tests unitaires Vitest
```

## Mesure d’audience et consentement

- `NUXT_PUBLIC_GA_ID=G-XXXXXXXXXX` (identifiant public), lu **au build** car le site est statique. Valeur de production dans le `Dockerfile`, surchargeable par un *build argument* Dokploy (l’onglet Environment n’a pas d’effet). Vide en local : aucun GA4.
- GA4 et le script Travelpayouts (Mitgo) ne sont chargés qu’après accord, chacun séparément (`app/plugins/consent.client.ts`).
- Dans le flux GA4, désactiver les **mesures améliorées** : le site envoie lui-même `page_view`, elles créeraient des doublons.
- Dimensions personnalisées (portée événement) à déclarer : `airport`, `merchant`, `page_type`, `placement`.

## Maintenance éditoriale

- **Mettre à jour les grilles tarifaires** : éditer `app/data/airports/paris-beauvais.json` (y compris `lastVerified` / `verifiedAt`). Toutes les dates affichées et les `dateModified` JSON-LD se mettent à jour automatiquement.
- **Changer l’année éditoriale** : modifier `EDITORIAL_YEAR` dans `app/config/site.ts`.
- **Activer l’indexation de `/aeroports`** : dès qu’un deuxième aéroport est publié, retirer `noindex: true` dans `app/pages/aeroports.vue` et retirer `'/aeroports'` de `sitemap.exclude` dans `nuxt.config.ts`.
- **Déploiement** : hébergement statique sur **Vercel** (`npm run generate`, dossier `.output/public`).
