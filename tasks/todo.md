# Plan SEO AeroMalin — fusion audit Claude + ChatGPT

18 décembre 2026. Chaque point a été recoupé dans le code (`app/utils/calculator.ts`,
`app/data/airports/paris-beauvais.json`, pages). Déjà fait : og:image, JSON-LD
(Organization, WebSite, Article, WebPage, BreadcrumbList), noindex sur /aeroports,
`EDITORIAL_YEAR`.

## Principe directeur

Le site vend une promesse : un comparatif **honnête et sourcé**. Tout ce qui fragilise
cette promesse (verdict faussé, montant sans source, deux fiches identiques) coûte plus
cher en SEO qu'une balise manquante. On corrige d'abord la fiabilité, ensuite la vitrine.

---

## Lot 0 — Mise en ligne (bloquant — hors code / déploiement Vercel)

- [x] Préparation `vercel.json` avec en-têtes HSTS (`Strict-Transport-Security`), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `cleanUrls` et `trailingSlash: false`
- [ ] `aeromalin.fr` et `www` répondent en 200 en HTTPS, `www` redirige en 301 vers le domaine nu (configuration domaine Vercel)
- [ ] 200 sur `/`, `/robots.txt`, `/sitemap.xml`, `/paris-beauvais/parking` ; vraie 404 sur un chemin inexistant
- [ ] Search Console : propriété domaine, envoi du sitemap, inspection de 3 URL
- **Vérifier :** `curl -sI https://aeromalin.fr` depuis deux réseaux. **Échec si** Search Console affiche « Page non indexée : erreur serveur ».

## Lot 1 — Fiabilité du simulateur (terminé)

- [x] Mode par défaut passé à `thermal` (trajet voiture inclus) pour comparer des périmètres comparables ; en mode `parking_only`, l'Aérobus est affiché hors classement sans fausse économie déclarée
- [x] Bandeau de périmètre affiché juste au-dessus du résultat (change dynamiquement avec `thermal` / `electric` / `parking_only`)
- [x] Mention explicite que l'Aérobus exclut le trajet jusqu'à Porte Maillot / La Villette
- [x] **P4** séparé et affiché en « Prix selon vos dates » avec lien officiel et **exclu du calcul du gagnant** (`isCheapest: false`, `excludedFromRanking: true`)
- [x] Tests Vitest ajoutés : 2 adultes / 7 j en mode `thermal` → Aérobus premier ; P4 jamais `isCheapest` ; `parking_only` sans fausse économie ; devis privé personnalisé

## Lot 2 — Sources et dates honnêtes (terminé côté code)

- [x] Repère privé 52 € présenté comme « hypothèse modifiable » avec champ éditable + bouton réinitialiser dans le simulateur
- [x] `sourceUrl` ajouté à `privateParkingEstimate` dans `app/data/airports/paris-beauvais.json`
- [x] Titres et descriptions ajustés : année conservée où pertinent, promesse « tarifs 2027 » retirée au profit de la date réelle du relevé (`17 décembre 2026`)
- [x] Accueil : `<title>` passé à « AeroMalin : parking ou navette pour Paris-Beauvais ? »
- [x] Guide P4 : superlatif remplacé par « Le P4 est un parking officiel longue durée, à environ 10 minutes à pied du T2 » avec conditions de réservation
- [x] Sitemap : `autoLastmod: false` + `defaults.lastmod` alimenté depuis `paris-beauvais.json` (`2026-12-17`) pour des dates stables entre builds
- [x] `datePublished` (`2026-12-17`) ajouté aux schémas `Article` JSON-LD
- [ ] En janvier 2027 : revérifier les grilles officielles et publier un échantillon daté d'offres privées avant d'avancer `lastVerified`

## Lot 3 — Fiches d'avis JT Parking / Air Parking (relevé terrain à faire sous un mois)

Constat confirmé : les deux fiches ont la même structure, les mêmes repères de prix et le même
lien (`parkmundo_beauvais`). Google risque de n'en garder qu'une, ou aucune.

- [ ] Pour chaque exploitant, relever et dater : adresse de dépôt, remise des clés, horaires et
      fréquence de navette, suppléments (nuit, bagages, retard), annulation. Une source propre à chaque exploitant
- [ ] Lien sortant vers la fiche de l'exploitant (ou sa page chez le comparateur), plus la page générale ParkMundo
- [ ] Si aucune différence vérifiable : fusionner dans un guide « Parkings privés de Beauvais »,
      regarder d'abord les clics des deux URL dans Search Console, puis rediriger en 301
- **Échec si** au bout de 60 jours les deux URL n'ont aucune impression sur « jt parking beauvais » / « air parking beauvais ».

## Lot 4 — Mobile et mesure

- [x] À 390 px : résumé compact actualisé (périmètre + gagnant + lien « Voir le détail ↓ ») affiché avant les réglages du simulateur
- [ ] Après mise en ligne : mesurer LCP / INP / CLS réels (PageSpeed Insights, puis Core Web Vitals Search Console)
- [ ] Suivre sur 28 jours impressions, clics et position par requête, plus les clics sortants (`useTracking`)

## Lot 5 — Finitions (terminé)

- [x] Footer : « © 2026–2027 » remplacé par `EDITORIAL_YEAR` (`app/layouts/default.vue`)
- [x] Logo carré 512 px (`public/images/logo-512.png`) pour le schéma `Organization`
- [x] Images Open Graph / `Article.image` dédiées par thématique (`og-parking.jpg`, `og-navette.jpg`, `og-p4.jpg`, `og-vol-matinal.jpg`)
- [x] Variante mobile de l'image hero (`hero-depart-mobile.webp`, 768w, 26,4 Ko vs 80,2 Ko) via `srcset`
- [x] `/aeroports` conservé en `noindex, follow` et hors sitemap jusqu'au 2e aéroport
- [x] `README.md` du starter Nuxt remplacé par la documentation AeroMalin

## Écarté volontairement

- Score « 80/100 » et tableau de « mots longs » : non actionnables
- Schéma `FAQPage` : plus de résultat enrichi Google depuis mai 2026
- Retirer l'année des titres : on la garde, on corrige seulement la promesse « tarifs 2027 »
