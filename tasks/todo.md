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

---

## Feuille de route multi-silos (référence obligatoire : `docs/etude-openseo-2026-12.md`)

> **Règle avant tout nouveau silo :** toujours s’appuyer sur les volumes et KD vérifiés dans
> [`docs/etude-openseo-2026-12.md`](../docs/etude-openseo-2026-12.md) (relevé OpenSEO FR du 17/12/2026)
> et ne publier un nouvel aéroport qu’après relevé manuel daté des grilles officielles, privées et navettes.

- [ ] AirHelp BVA : remplacer le lien provisoire par celui au sous-ID `aeromalin_bva_airhelp` (`shared/data/affiliates.ts`)
- [x] Mesure d’audience : GA4 avec consentement à la place d’Umami (`app/plugins/consent.client.ts`)

### Silo 1 — Paris-Beauvais (BVA) · Actif (validation Lot 0 + 28 j Search Console)
Mots-clés prioritaires OpenSEO (KD 0–7) déjà mappés sur les pages :
- `/paris-beauvais/parking` → `parking aeroport beauvais` (22 200, KD 0), `parking aeroport beauvais prix` (590, KD 0), `tarif parking aeroport beauvais` (480, KD 0), `parking pas cher aeroport beauvais` (320, KD 0), `parking aeroport beauvais reservation` (210, KD 0)
- `/paris-beauvais/navette-paris` → `navette paris beauvais aeroport` (14 800, KD 5), `navette aeroport beauvais` (2 400, KD 7), `bus beauvais aeroport paris` (480, KD 4), `transfert aeroport beauvais paris` (170, KD 0)
- `/paris-beauvais/parking-p4` → `parking aeroport beauvais p4` (590, KD 0)
- `/paris-beauvais/vol-matinal` → `aller aeroport beauvais 4h du matin`, `aeroport paris beauvais hotel` (90, KD 0)
- `/paris-beauvais/parking-sans-cles` → `parking aeroport beauvais sans laisser ses cles`, `parking aeroport beauvais particulier` (140, KD 0)

### Silo 2 — Marseille-Provence (MRS) · Prioritaire (6 720 req./mois en KD 0–6)
Préparer en parallèle du Lot 0, publier après validation Search Console de Beauvais (cible : février 2027) :
- [ ] Relever et dater les grilles officielles MRS (P1, Éco, Super Éco, P4, Chèque Parking) + échantillon parkings privés + navette Marseille Saint-Charles / Aix
- [ ] Généraliser l’architecture données (`app/data/airports/*.json`) pour supporter plusieurs aéroports proprement
- [ ] Créer le silo `/marseille-provence/*` calé sur les meilleurs mots-clés OpenSEO :
  - `/marseille-provence/parking` → `réservation parking aeroport marseille` (1 000, KD 2, CPC 1,63 $), `plan parking aeroport marseille` (1 000, KD 3), comparatif officiels vs privés
  - `/marseille-provence/parking-eco-super-eco` → `parking eco aeroport marseille` (880, KD 1), `parking super eco marseille aéroport` (590, KD 0), `parking p4 aeroport marseille` (260, KD 0)
  - `/marseille-provence/parking-p1` → `parking p1 aéroport marseille provence` (1 600, KD 6, CPC 1,01 $)
  - `/marseille-provence/code-promo-cheque-parking` → `code promo parking aeroport marseille` (1 000, KD 0), `cheque parking marseille aeroport` (390, KD 0)
  - `/marseille-provence/parking-sans-cles` (+ 1 comparatif « A vs B » sourcé entre 2 parkings privés vérifiés)
- [ ] À la publication du Silo 2 : retirer `noindex: true` sur `app/pages/aeroports.vue` et retirer `'/aeroports'` de `sitemap.exclude` dans `nuxt.config.ts`

### Silo 3 — Bordeaux-Mérignac (BOD) · Juste derrière (4 960 req./mois en KD 0–6 · 6 260 en KD 0–11)
- [ ] Relever et dater les grilles officielles BOD (P4, P0/P1/P2) + privés + Navette 30’Direct & Tram A
- [ ] Créer le silo `/bordeaux-merignac/*` calé sur les meilleurs mots-clés OpenSEO :
  - `/bordeaux-merignac/parking` → `prix parking aeroport bordeaux` (1 000, KD 1), `tarif parking aeroport bordeaux` (590, KD 11), `réserver parking aeroport bordeaux` (390, KD 7, CPC 1,73 $), `aeroport bordeaux parking pas cher` (320, KD 9), `code promo parking aéroport bordeaux` (260, KD 0)
  - `/bordeaux-merignac/parking-p4` → `parking p4 aeroport bordeaux` (2 400, KD 0, CPC 1,06 $)
  - `/bordeaux-merignac/navette-tram` → `navette aeroport bordeaux` (1 300, KD 5, CPC 1,21 $) + Tram A
  - `/bordeaux-merignac/parking-sans-cles` (+ 1 comparatif « A vs B » sourcé entre 2 parkings privés vérifiés)

## Refonte Beauvais V2
- [x] Intégrer le layout, les quatre pages et le budget partagé sur la base de main.
- [x] Conserver le référencement, les guides, les affiliations et le consentement.
- [x] Vérifier les calculs, la navigation et les rendus mobile et bureau.
- Contrôles locaux : `npm run check`, `node --test tests/beauvaisBudget.test.js`, `npm run generate` et navigation de 320 à 1 440 px.

### Suite de la revue finale (18/12/2026)
- [x] Aérobus A04 : 26,70 € A/R adulte et 16,60 € enfant, environ 1 h 30 (grille et billetterie officielles). A01 inchangée : 29,90 €, 1 h 15 selon la billetterie.
- [x] Calculateur : la ligne Aérobus la moins chère pour le groupe est retenue ; l’autre est citée dans la note.
- [x] Accueil, guide, parking et calculateur : contenus enrichis sous les blocs de conversion, design inchangé.
- [x] Vraies balises `<img>` sur les cartes, header fixe, mention ParkMundo liée à son statut, test de saisie renforcé.
- [x] Looking4Parking (Takeads, SubID `aeromalin_bva_parking`) en bouton parking principal et Booking (Takeads, `aeromalin_bva_hotel`) activés ; ParkMundo reste en second dans le comparatif.
- [x] Estimation parking privé relevée le 18/12/2026 (médiane de 4 parkings avec navette) : 55 € / 3 j, 70 € / 7 j, +5 €/j. Textes alignés.
- [x] Prix en ligne P4/P3 pour 7 jours relevés le 18/12/2026 (captures) : page P4, accueil, calculateur, FAQ parking.
- [x] Grille en ligne officielle de 1 à 7 jours et à 14 jours (captures du 18/12/2026, dates de juillet 2027), anciens barèmes retirés
- [x] Relevés à 8, 15, 21 et 30 jours : 145 € à 8 jours puis +10 €/j (P3/P4), 15 relevés enregistrés ; P3 et P4 classés ensemble
- [x] Fiches JT Parking et Air Parking complétées avec sources (18/12/2026) ; page parking : sections longue durée et payer moins cher
- [x] Encadré des deux fiches retiré de la page parking (fiches non rémunérées en direct, conservées pour Google)
- [ ] Mars 2027 : garder, regrouper ou supprimer les deux fiches selon Search Console, clics affiliés et accord ParkMundo
- [ ] ParkMundo via Tradedoubler et Flibco via Awin : demander l'accès, puis activer les liens.
- [ ] Référence Search Console (`sc-domain:aeromalin.fr`) : données encore en cours de traitement chez Google au 18/12/2026, à relever d’ici un à deux jours. Sitemap lu le 18/12 (12 pages). Les quatre pages à recontrôler `/outils`, `parking-p4`, `avis-jt-parking` et `avis-air-parking` sont désormais indexées.
- Contrôles : `npm run check` (43 tests), `npm run generate` (30 routes), 9 pages de 320 à 1 440 px sans débordement.

### Beauvais — suivi du 18 décembre
- [x] 24 alertes npm (22 tar, 2 minimatch) liées à la construction, dépendances absentes de l’image Nginx finale.
- [ ] Mettre à jour la chaîne de construction et revérifier Dependabot.
- [x] Adapter boutons et conseils, contrôler GA4 et les redirections Takeads.
- [x] Sourcer le guide hôtels, vérifier les totaux, les liens, le mobile et Search Console.
- [ ] Confirmer calculator_result dans GA4 et l’attribution des conversions par SubID dès que les rapports le permettent.

### Calculateur — deux modes
- [x] « Je cherche un parking » par défaut, « Je pars de Paris » sur `/outils` et `/paris-beauvais/navette-paris`, choix du visiteur conservé.
- [ ] Branche `feat/silo-marseille-provence` : après y avoir intégré `main`, adapter à chaque aéroport les intitulés du calculateur (« Je pars de Paris », « Mon parking à Beauvais », « Paris ↔ Beauvais ») et les pages qui ouvrent sur la navette (`SHUTTLE_PAGES`). Les ranger dans le JSON de l'aéroport, avec des libellés courts qui tiennent à 320 px.

### Liens partenaires
- [x] Booking en CPC (pas de CPA dans Takeads), une fiche par hôtel ; lien AirHelp définitif.
- [ ] Début janvier 2027 : vérifier dans Takeads que les tarifs CPC Booking sont reconduits après le 31/12/2026 et que la France est couverte.

### Affiliations du 19 décembre 2026
- [x] Suspendre Looking4Parking, intégrer ParkVia à Beauvais et vérifier le rendu, les redirections et le build.

### PR #20 — corrections avant fusion
- [x] Ajuster les chambres, isoler le suivi du comparatif hôtelier et partager les libellés Aérobus.
- [x] Séparer les dates éditoriales et tarifaires, raccourcir les FAQ et vérifier les liens.
- [x] Contrôler les calculs, le rendu et le build avant envoi sur la branche de la PR.
