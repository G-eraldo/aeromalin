<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateFr,
  formatDateLongFr,
  formatEur
} from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)
const verifiedLongFr = formatDateLongFr(bva.lastVerified)
const p1p2 = bva.officialParkings.find((p) => p.id === 'p1-p2')!
const p3 = bva.officialParkings.find((p) => p.id === 'p3')!
const p4 = bva.officialParkings.find((p) => p.id === 'p4')!
const aerobus = bva.shuttles.find((s) => s.id === 'aerobus-a01')!

useAeroSeo({
  title: `Parking aéroport Beauvais (${EDITORIAL_YEAR}) : prix et accès`,
  description:
    `Comparez les parkings pas chers à l’aéroport Paris-Beauvais : officiels P1–P4, privés avec navette et Aérobus. Tarifs relevés le ${verifiedLongFr}.`,
  path: '/paris-beauvais/parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Parking longue durée à l’aéroport Paris-Beauvais',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Comparatif Parkings', to: '/paris-beauvais/parking' }
]

const verdictPoints = [
  {
    label: 'Parking privé (7 jours)',
    value: `~${formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7))}`,
    detail: 'Estimation moyenne hors pics saisonniers (base 30 € / 3 j, +6 €/j après 7 j).',
    badge: 'Estimation',
    highlight: true
  },
  {
    label: 'Officiel P4 (7 jours)',
    value: formatEur(calculateOfficialParkingPrice(p4, 7)),
    detail: 'Barème de référence • 10 min à pied du T2, sans navette, en ligne uniquement.',
    badge: 'Officiel réf.'
  },
  {
    label: 'Officiel P3 (7 jours)',
    value: formatEur(calculateOfficialParkingPrice(p3, 7)),
    detail: 'Moins de 4 min à pied du T2 • 27,50 € (1 j), 126 € (8 j).',
    badge: 'Grille publiée'
  }
]

const faqItems: FaqItem[] = [
  {
    question: `Quel est le parking le moins cher à l’aéroport de Paris-Beauvais en ${EDITORIAL_YEAR} ?`,
    answer:
      'Pour un séjour d’une semaine (7 jours), les parkings privés avec navette ressortent généralement autour de 52 € en estimation moyenne (hors pics saisonniers), contre 78,50 € en barème de référence pour le parking officiel P4 et 111 € pour le P3. Pour un très court séjour de 1 à 2 jours, le P4 officiel (15 € pour 1 jour, 28,50 € pour 2 jours selon barème de référence) est souvent plus avantageux.'
  },
  {
    question: 'Le parking officiel P4 dispose-t-il d’une navette jusqu’aux terminaux ?',
    answer:
      'Non. Le parking officiel P4 est accessible uniquement à pied (environ 10 minutes de marche jusqu’au terminal T2), n’est pas couvert et fonctionne sur réservation en ligne obligatoire.'
  },
  {
    question: 'Vaut-il mieux prendre sa voiture ou l’Aérobus depuis Paris ?',
    answer:
      'Pour 1 voyageur seul sur 7 jours, l’Aérobus A/R en ligne revient à 29,90 €, soit nettement moins cher qu’un parking. À partir de 2 adultes (59,80 € d’Aérobus A/R), le parking privé (~52 € estimés hors carburant/péage) devient compétitif, mais l’ajout du trajet voiture (carburant/électricité + 12 € de péage A/R) peut faire basculer le résultat en faveur du bus. Utilisez notre simulateur ci-dessus pour estimer votre cas.'
  },
  {
    question: 'Peut-on garder ses clés dans tous les parkings autour de Beauvais ?',
    answer:
      'Vous gardez systématiquement vos clés sur les parkings officiels (P1, P2, P3, P4). Sur les parkings privés avec navette, la règle dépend de chaque opérateur : vérifiez toujours cette condition avant de réserver.'
  },
  {
    question: 'Existe-t-il un parking gratuit à l’aéroport de Beauvais ?',
    answer:
      'Non, il n’existe pas de parking longue durée gratuit sur l’enceinte de l’aéroport Paris-Beauvais. Des zones de dépose-minute existent uniquement pour déposer ou récupérer un passager sur une durée très courte (conditions et durée exactes à vérifier sur le site officiel de l’aéroport). Le stationnement dans les rues résidentielles de Tillé est fortement déconseillé en raison des restrictions locales et risques d’amende ou de mise en fourrière.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <!-- Intro courte (3 lignes max) avant le calculateur -->
    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Parking Aéroport Beauvais ({{ EDITORIAL_YEAR }}) : Comparatif Prix, Officiels vs Privés
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Trouvez un parking pas cher à l’aéroport Paris-Beauvais : comparez les grilles officielles
        P1–P4 à pied, les parkings privés avec navette sur réservation et l’Aérobus depuis Paris
        (tarifs relevés le {{ verifiedLongFr }}).
      </p>
    </header>

    <!-- Micro-calculateur au-dessus de la ligne de flottaison -->
    <div class="mt-6">
      <AirportCalculator :airport="bva" placement="bva_parking_pillar" />
    </div>

    <!-- Encart En bref -->
    <div class="mt-8">
      <QuickVerdictBox
        :title="`En bref — Quel parking choisir à Beauvais en ${EDITORIAL_YEAR} ?`"
        :verified-at="verifiedFr"
        :points="verdictPoints"
        note="Rappel : l’Aérobus A/R en ligne coûte 29,90 € par adulte (19,90 € enfant 4–11 ans). Pour 1 personne, le bus reste le plus économique."
      />
    </div>

    <!-- Tableau comparatif détaillé -->
    <div class="mt-10">
      <ParkingComparisonTable :airport="bva" placement="bva_parking_pillar_table" />
    </div>

    <!-- Arbitrage factuel par scénario -->
    <section class="mt-12 grid gap-5 md:grid-cols-2" aria-labelledby="arbitrage-heading">
      <div class="md:col-span-2">
        <h2 id="arbitrage-heading" class="text-xl font-bold text-foreground sm:text-2xl">
          Quel parking pas cher réserver selon votre profil de voyage ?
        </h2>
      </div>

      <article class="rounded-2xl border border-border bg-background p-5">
        <h3 class="text-base font-bold text-primary">Séjour court (1 à 2 jours)</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Sur 1 ou 2 jours, le
          <NuxtLink to="/paris-beauvais/parking-p4" class="font-semibold text-primary underline hover:no-underline">
            parking officiel P4
          </NuxtLink>
          ({{ formatEur(p4.day1) }} pour 1 j / {{ formatEur(p4.days2) }} pour 2 j au barème de
          référence) passe devant l’estimation moyenne d’un parking privé (forfait 30 € jusqu’à 3 j),
          tout en évitant l’attente d’une navette. Pour un accès immédiat face aux terminaux, P1/P2
          coûtent {{ formatEur(p1p2.day1) }} (1 j) et {{ formatEur(p1p2.days2) }} (2 j).
        </p>
      </article>

      <article class="rounded-2xl border border-border bg-background p-5">
        <h3 class="text-base font-bold text-primary">Semaine complète (7 à 14 jours)</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Dès 4 à 7 jours, l’écart se creuse entre les parkings privés avec navette (~52 € estimés
          pour 7 j, ~94 € pour 14 j), le P4 officiel ({{ formatEur(calculateOfficialParkingPrice(p4, 7)) }}
          pour 7 j, {{ formatEur(calculateOfficialParkingPrice(p4, 14)) }} pour 14 j au barème de
          référence) et le P3 ({{ formatEur(calculateOfficialParkingPrice(p3, 7)) }} pour 7 j).
        </p>
        <div class="mt-4">
          <AffiliateCTA
            affiliate-key="parkmundo-bva"
            label="Comparer les parkings privés BVA"
            placement="bva_pillar_week_card"
            size="sm"
          />
        </div>
      </article>

      <article class="rounded-2xl border border-border bg-background p-5">
        <h3 class="text-base font-bold text-primary">Garder ses clés ou vol très tôt (4h)</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Si vous ne souhaitez pas confier vos clés, consultez notre guide dédié
          <NuxtLink to="/paris-beauvais/parking-sans-cles" class="font-semibold text-primary underline hover:no-underline">
            parkings sans laisser ses clés
          </NuxtLink>.
          Pour un départ au petit matin, vérifiez l’organisation sur
          <NuxtLink to="/paris-beauvais/vol-matinal" class="font-semibold text-primary underline hover:no-underline">
            arriver à Beauvais à 4h du matin
          </NuxtLink>.
        </p>
      </article>

      <article class="rounded-2xl border border-border bg-background p-5">
        <h3 class="text-base font-bold text-primary">Voiture vs Navette depuis Paris</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Depuis Paris, l’Aérobus A/R revient à {{ formatEur(aerobus.adultReturn ?? 29.9) }} par adulte
          (en ligne) pour environ {{ aerobus.durationMin }} minutes de trajet. Retrouvez le match
          complet Aérobus A01, A04, Flibco, TER et VTC dans notre guide
          <NuxtLink to="/paris-beauvais/navette-paris" class="font-semibold text-primary underline hover:no-underline">
            Navette Paris – Beauvais
          </NuxtLink>.
        </p>
      </article>
    </section>

    <!-- Focus prestataires privés -->
    <section class="mt-10 rounded-2xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="private-reviews-heading">
      <h2 id="private-reviews-heading" class="text-lg font-bold text-foreground">
        Fiches factuelles de parkings privés autour de Beauvais
      </h2>
      <p class="mt-1 text-sm text-muted">
        Avant de réserver un parking privé, consultez nos fiches sans avis inventés ni notes
        artificielles, axées sur les critères à vérifier.
      </p>
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <NuxtLink
          to="/paris-beauvais/avis-jt-parking"
          class="rounded-xl border border-border bg-background p-4 transition hover:border-primary-200"
        >
          <p class="text-sm font-bold text-primary">JT Parking Beauvais →</p>
          <p class="mt-1 text-xs text-muted">
            Fonctionnement, points de vigilance (clés, navette, horaires) et alternatives chiffrées.
          </p>
        </NuxtLink>
        <NuxtLink
          to="/paris-beauvais/avis-air-parking"
          class="rounded-xl border border-border bg-background p-4 transition hover:border-primary-200"
        >
          <p class="text-sm font-bold text-primary">Air Parking BVA Beauvais →</p>
          <p class="mt-1 text-xs text-muted">
            Critères clés à vérifier avant paiement et comparaison directe avec P4, P3 et Aérobus.
          </p>
        </NuxtLink>
      </div>
    </section>

    <div class="mt-8">
      <AffiliateDisclosure />
    </div>

    <FaqAccordion :title="`Questions fréquentes — Parkings Paris-Beauvais (${EDITORIAL_YEAR})`" :items="faqItems" />

    <SiloNavCard current-path="/paris-beauvais/parking" />
  </div>
</template>
