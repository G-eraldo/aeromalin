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

const mrs = useMarseilleData()
const verifiedFr = formatDateFr(mrs.lastVerified)
const verifiedLongFr = formatDateLongFr(mrs.lastVerified)
const p1 = mrs.officialParkings.find((p) => p.id === 'p1')!
const p4 = mrs.officialParkings.find((p) => p.id === 'p4')!
const eco = mrs.officialParkings.find((p) => p.id === 'eco')!
const navette = mrs.shuttles[0]!

useAeroSeo({
  title: `Parking aéroport Marseille (${EDITORIAL_YEAR}) : tarifs, plan & réservation`,
  description:
    `Réservation et comparatif des parkings à l’aéroport Marseille-Provence : P1, P4, Éco, Super Éco (ex-Chèque Parking), privés avec navette et plan. Relevé le ${verifiedLongFr}.`,
  path: '/marseille-provence/parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Parking longue durée à l’aéroport Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified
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
    value: 'Dès 6–7 €/j',
    detail: 'Ex-Chèque Parking • 4 jours minimum, environ 44–61 € / 7 j hors pics, tolérance ±4 h.',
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
      'Côté parkings officiels, le Super Éco (anciennement Chèque Parking) est le plus économique dès 4 jours de séjour (à partir de 6–7 €/jour en réservation anticipée sur la boutique officielle AMP). Côté parkings privés autour de Marignane avec navette, les offres hors pics tournent généralement entre 41 € et 50 € la semaine.'
  },
  {
    question: 'Faut-il réserver son parking à l’aéroport de Marseille à l’avance ?',
    answer:
      'Oui. Le Super Éco et le P8 ne sont accessibles que sur réservation en ligne. Pour les autres parkings (P1, P3, P4, P5, P7), réserver à l’avance garantit votre place même en haute saison et permet souvent d’obtenir un tarif inférieur au barème sur place, avec annulation ou modification gratuite jusqu’à 24 h avant l’arrivée.'
  },
  {
    question: 'Comment s’y retrouver sur le plan des parkings de Marseille-Provence ?',
    answer:
      'Les parkings sont organisés en cercles concentriques autour des terminaux T1 et T2 : P1 (couvert) et P4/P6 sont les plus proches à pied ; P3 constitue le niveau intermédiaire ; P5, P7 et P8 regroupent l’offre Éco longue durée ; enfin Super Éco est situé en périphérie sur réservation.'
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
        subtitle="Distinction stricte entre grilles publiées sur place, offres en ligne variables et estimations privées."
        :verified-date="mrs.lastVerified"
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
        Avant de réserver, repérez la zone adaptée à votre terminal (Terminal 1 Halls A/B ou
        Terminal 2 low-cost) et à votre durée de séjour :
      </p>

      <div class="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-xl border border-border bg-background p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Zone Proximité</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">P1 (Couvert) &amp; P4 / P6</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-muted">
            Au pied des terminaux, à pied sans navette. Barème sur place : 22 €/j (P1) et
            20,50 €/j (P4/P6). Pertinent pour 1 à 3 jours ou un déplacement pro.
          </p>
        </div>

        <div class="rounded-xl border border-border bg-background p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Zone Intermédiaire</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">Parking officiel P3</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-muted">
            Compromis distance / prix à 15,90 €/24h sur place, avec des promotions ponctuelles en
            réservation anticipée sur la boutique AMP.
          </p>
        </div>

        <div class="rounded-xl border border-border bg-background p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Zone Éco &amp; Longue durée</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">P5, P7, P8 &amp; Super Éco</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-muted">
            P5/P7 à 13,90 €/24h (P8 en ligne). Super Éco (ex-Chèque Parking) en périphérie dès
            6–7 €/j en ligne (4 jours min., tolérance ±4 h).
          </p>
        </div>

        <div class="rounded-xl border border-border bg-background p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-savings-dark">Hors aéroport</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">Privés navette &amp; Voituriers</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-muted">
            Parkings clôturés autour de Marignane / Vitrolles (~41–50 € / 7 j avec navette) ou
            voituriers au dépose-minute (~59–70 € / 7 j).
          </p>
        </div>
      </div>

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

    <div class="mt-10">
      <FaqAccordion
        title="Questions fréquentes — Réservation & parkings Marseille-Provence"
        :items="faqItems"
      />
    </div>

    <section class="mt-12" aria-labelledby="mrs-silo-links">
      <h2 id="mrs-silo-links" class="text-lg font-bold text-foreground">
        Approfondir votre choix à Marseille-Provence
      </h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SiloNavCard
          to="/marseille-provence/parking-eco-super-eco"
          badge="Longue durée"
          title="Éco (P5/P7/P8) & Super Éco"
          description="Comparatif des parkings économiques officiels et du P4 face aux privés."
        />
        <SiloNavCard
          to="/marseille-provence/parking-p1"
          badge="Couvert"
          title="Parking officiel P1"
          description="Tarif 22 €/j, avantages du couvert et alternatives moins chères."
        />
        <SiloNavCard
          to="/marseille-provence/code-promo-cheque-parking"
          badge="Bons plans"
          title="Code promo & Chèque Parking"
          description="Tout sur le passage au Super Éco, la tolérance ±4 h et les remises."
        />
        <SiloNavCard
          to="/marseille-provence/parking-sans-cles"
          badge="Sécurité"
          title="Garder ses clés à MRS"
          description="Quels parkings officiels et privés vous laissent conserver vos clés."
        />
      </div>
    </section>
  </div>
</template>
