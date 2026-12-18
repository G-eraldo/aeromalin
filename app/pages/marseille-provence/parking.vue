<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateFr,
  formatEur
} from '~/utils/calculator'

const mrs = useMarseilleData()
const verifiedFr = formatDateFr(mrs.lastVerified)
const p1 = mrs.officialParkings.find((p) => p.id === 'p1')!
const p4 = mrs.officialParkings.find((p) => p.id === 'p4')!
const eco = mrs.officialParkings.find((p) => p.id === 'eco')!
const navette = mrs.shuttles[0]!

useAeroSeo({
  title: `Parking aéroport Marseille (${EDITORIAL_YEAR}) : tarifs, plan & réservation`,
  description:
    'Comparatif des parkings Marseille-Provence : P1, P4, Éco, Super Éco (ex-Chèque Parking), privés avec navette, plan des zones et simulateur.',
  path: '/marseille-provence/parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Parking longue durée à l’aéroport Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified,
  noindex: true
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Marseille-Provence', to: '/marseille-provence' },
  { label: 'Comparatif Parkings', to: '/marseille-provence/parking' }
]

const verdictPoints = [
  {
    label: 'Parking privé (7 jours)',
    value: `~${formatEur(calculatePrivateParkingEstimate(mrs.privateParkingEstimate, 7))}`,
    detail: 'Hypothèse moyenne hors pics (fourchette 41–50 € constatée sur ParkMundo, navette incluse).',
    badge: 'Estimation',
    highlight: true
  },
  {
    label: 'Super Éco (en ligne)',
    value: 'Dès 7 €/j',
    detail: 'Ex-Chèque Parking • 4 jours minimum, tarif selon les dates, tolérance ±4 h.',
    badge: 'Officiel en ligne'
  },
  {
    label: 'Officiel Éco P5/P7 (7 jours)',
    value: formatEur(calculateOfficialParkingPrice(eco, 7)),
    detail: `Barème publié 13,90 €/24h • P4 à ${formatEur(calculateOfficialParkingPrice(p4, 7))} • P1 couvert à ${formatEur(calculateOfficialParkingPrice(p1, 7))}.`,
    badge: 'Grille publiée'
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Quel est le parking le moins cher à l’aéroport Marseille-Provence ?',
    answer:
      'Côté parkings officiels, le Super Éco (anciennement Chèque Parking) est le plus économique dès 4 jours de séjour (à partir de 7 €/jour en réservation anticipée sur la boutique officielle AMP). Côté parkings privés autour de Marignane avec navette, les offres hors pics tournent généralement entre 41 € et 50 € la semaine.'
  },
  {
    question: 'Faut-il réserver son parking à l’aéroport de Marseille à l’avance ?',
    answer:
      'Oui. Le Super Éco et le P8 ne sont accessibles que sur réservation en ligne. Pour les autres parkings (P1, P3, P4, P5, P6, P7), réserver à l’avance garantit votre place même en haute saison et permet souvent d’obtenir un tarif inférieur au barème sur place, avec annulation ou modification gratuite jusqu’à 24 h avant l’arrivée.'
  },
  {
    question: 'Comment s’y retrouver sur le plan des parkings de Marseille-Provence ?',
    answer:
      'Les parkings sont répartis le long des deux terminaux : P6 (majoritairement couvert) et P5 (Éco) sont côte à côte, côté arrivées du Terminal 1 ; P1 (couvert) est devant les départs du Terminal 1, à côté du P4 ; P4 (couvert) et P3 sont situés côté gare routière, entre le Terminal 1 et le Terminal 2 ; P7, P8 et le Super Éco (8 à 10 minutes à pied, sans navette) couvrent les zones longue durée.'
  },
  {
    question: 'Voiture + parking ou Navette A1 (L91) depuis Marseille Saint-Charles ?',
    answer:
      `Pour 1 adulte, la Navette A1/L91 coûte ${formatEur(navette.adultReturn ?? 26)} A/R (27 € avec le réseau RTM), ce qui reste moins cher que le stationnement sur 7 jours. À partir de 2 adultes (${formatEur((navette.adultReturn ?? 26) * 2)} A/R), un parking Super Éco ou privé avec navette devient très compétitif car l’accès autoroutier Marseille ↔ Marignane est sans péage.`
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <div class="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
        <span>Comparatif &amp; Réservation • MRS</span>
        <span aria-hidden="true">•</span>
        <span>Relevé du {{ verifiedFr }}</span>
      </div>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Parking Aéroport Marseille-Provence ({{ EDITORIAL_YEAR }}) : Tarifs, Plan &amp; Réservation
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Comparez les barèmes publiés des parkings officiels (P1 couvert, P3, P4/P6, Éco P5/P7/P8,
        Super Éco ex-Chèque Parking) avec les parkings privés autour de Marignane et la Navette A1 / L91.
      </p>
    </header>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Prix des parkings Marseille-Provence (${EDITORIAL_YEAR})`"
        note="Distinction stricte entre grilles publiées sur place, offres en ligne variables (Super Éco) et hypothèse parking privé."
        :verified-at="verifiedFr"
        :points="verdictPoints"
      />
    </div>

    <div class="mt-8">
      <AirportCalculator :airport="mrs" placement="mrs_parking_page" />
    </div>

    <div class="mt-10">
      <ParkingComparisonTable :airport="mrs" placement="mrs_parking_table" />
    </div>

    <!-- Plan & repérage des zones (cible "plan parking aeroport marseille" 1000/mois KD 3) -->
    <section
      class="mt-12 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      aria-labelledby="mrs-plan-heading"
    >
      <h2 id="mrs-plan-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Plan et repérage des parkings de l’aéroport Marseille-Provence
      </h2>
      <p class="mt-2 text-sm leading-relaxed text-muted">
        Les parkings officiels ne sont pas regroupés par gamme de prix mais répartis par secteur
        autour des terminaux T1 et T2 : repérez bien votre côté avant de réserver (P4 et P6, par
        exemple, sont à deux extrémités opposées du site).
      </p>

      <!-- Repérage géographique fidèle à la disposition officielle (responsive mobile & desktop) -->
      <div class="mt-5 grid gap-4 md:grid-cols-3">
        <div class="rounded-xl border border-primary-200 bg-background p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Côté Terminal 1</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">P1, P6 &amp; P5 (Éco)</h3>
          <ul class="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
            <li>• <NuxtLink to="/marseille-provence/parking-p1" class="font-bold text-primary underline">P1 (22 €/j)</NuxtLink> : couvert, devant les départs du T1, à côté du P4.</li>
            <li>• <strong>P6 (20,50 €/j)</strong> : majoritairement couvert, côté arrivées T1.</li>
            <li>• <strong>P5 (13,90 €/j)</strong> : zone Éco juste à côté du P6, très pratique pour le T1.</li>
          </ul>
        </div>

        <div class="rounded-xl border border-border bg-background p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Entre T1 et T2 (Gare routière)</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">P4 (couvert), P3 &amp; Navette A1</h3>
          <ul class="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
            <li>• <strong>P4 (20,50 €/j)</strong> : couvert, côté gare routière (à l’opposé du P6).</li>
            <li>• <strong>P3 (15,90 €/j)</strong> : intermédiaire entre T1 et T2, promos web ponctuelles.</li>
            <li>• <strong>Gare routière</strong> : départ/arrivée de la Navette A1 / L91 (Saint-Charles).</li>
          </ul>
        </div>

        <div class="rounded-xl border border-savings-200 bg-savings-50/40 p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-savings-dark">Longue durée &amp; Hors aéroport</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">P7, P8, Super Éco &amp; Privés</h3>
          <ul class="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
            <li>• <strong>P7 / P8 (13,90 €/j)</strong> : zones Éco officielles (P8 en ligne uniquement).</li>
            <li>• <NuxtLink to="/marseille-provence/parking-eco-super-eco" class="font-bold text-primary underline">Super Éco (dès 7 €/j, 4 j min.)</NuxtLink> : 8 à 10 min à pied sans navette.</li>
            <li>• <strong>Privés Marignane (~41–50 €/7 j)</strong> : hors site, transfert navette inclus.</li>
          </ul>
        </div>
      </div>

      <p class="mt-3 text-xs text-muted">
        Pour visualiser le plan détaillé des accès routiers et des cheminements piétons, consultez
        directement le
        <a
          href="https://www.marseille.aeroport.fr/parkings-et-acces/plans/parkings"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-primary underline hover:no-underline"
        >
          plan officiel des parkings sur marseille.aeroport.fr
        </a>.
      </p>

      <div class="mt-6 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="parkmundo-mrs"
          label="Comparer les parkings privés MRS"
          airport="marseille-provence"
          placement="mrs_plan_private"
          variant="cta"
          size="md"
        />
        <AffiliateCTA
          affiliate-key="official_mrs_parking"
          label="Réserver un parking officiel AMP"
          airport="marseille-provence"
          placement="mrs_plan_official"
          variant="outline"
          size="md"
        />
      </div>
    </section>

    <PrivateTransferNotice :airport="mrs" placement="mrs_parking_transfert_prive" />

    <div class="mt-10">
      <FaqAccordion
        title="Questions fréquentes — Réservation & parkings Marseille-Provence"
        :items="faqItems"
      />
    </div>

    <SiloNavCard
      current-path="/marseille-provence/parking"
      airport="marseille-provence"
    />
  </div>
</template>
