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
        Avant de réserver, repérez la zone adaptée à votre terminal (Terminal 1 Halls A/B ou
        Terminal 2 low-cost) et à votre durée de séjour :
      </p>

      <!-- Schéma visuel simplifié des zones de stationnement MRS -->
      <figure class="mt-5 overflow-hidden rounded-xl border border-border bg-background p-4">
        <svg
          viewBox="0 0 760 270"
          class="h-auto w-full"
          role="img"
          aria-labelledby="mrs-plan-svg-title mrs-plan-svg-desc"
        >
          <title id="mrs-plan-svg-title">Schéma des zones de parkings de l’aéroport Marseille-Provence</title>
          <desc id="mrs-plan-svg-desc">
            Répartition schématique par distance aux terminaux T1 et T2 : P1 et P4/P6 couverts au plus près, P3 intermédiaire, zone Éco P5/P7/P8, Super Éco à 8–13 minutes à pied et parkings privés hors aéroport avec navette.
          </desc>
          <rect x="0" y="0" width="760" height="270" rx="12" class="fill-surface" />
          <!-- Terminaux -->
          <rect x="24" y="24" width="160" height="96" rx="10" class="fill-primary" />
          <text x="104" y="64" text-anchor="middle" class="fill-white text-[14px] font-bold">TERMINAL 1</text>
          <text x="104" y="84" text-anchor="middle" class="fill-primary-100 text-[11px]">Halls A &amp; B</text>
          <rect x="24" y="138" width="160" height="96" rx="10" class="fill-primary-dark" />
          <text x="104" y="178" text-anchor="middle" class="fill-white text-[14px] font-bold">TERMINAL 2</text>
          <text x="104" y="198" text-anchor="middle" class="fill-primary-100 text-[11px]">Vols low-cost</text>

          <!-- Zone Proximité -->
          <rect x="210" y="24" width="150" height="100" rx="10" class="fill-primary-50 stroke-primary-200" stroke-width="1.5" />
          <text x="285" y="52" text-anchor="middle" class="fill-primary text-[11px] font-bold">PROXIMITÉ • COUVERT</text>
          <text x="285" y="76" text-anchor="middle" class="fill-foreground text-[14px] font-bold">P1 (22 €/j)</text>
          <text x="285" y="96" text-anchor="middle" class="fill-muted text-[11px]">P4 / P6 (20,50 €/j)</text>
          <text x="285" y="112" text-anchor="middle" class="fill-muted text-[10px]">À pied, sans navette</text>

          <!-- Zone Intermédiaire -->
          <rect x="210" y="138" width="150" height="96" rx="10" class="fill-background stroke-border" stroke-width="1.5" />
          <text x="285" y="166" text-anchor="middle" class="fill-primary text-[11px] font-bold">INTERMÉDIAIRE</text>
          <text x="285" y="190" text-anchor="middle" class="fill-foreground text-[14px] font-bold">P3 (15,90 €/j)</text>
          <text x="285" y="210" text-anchor="middle" class="fill-muted text-[11px]">À pied, promos web AMP</text>

          <!-- Zone Eco & Super Eco -->
          <rect x="386" y="24" width="170" height="100" rx="10" class="fill-background stroke-border" stroke-width="1.5" />
          <text x="471" y="52" text-anchor="middle" class="fill-primary text-[11px] font-bold">LONGUE DURÉE ÉCO</text>
          <text x="471" y="76" text-anchor="middle" class="fill-foreground text-[14px] font-bold">P5 / P7 / P8</text>
          <text x="471" y="96" text-anchor="middle" class="fill-muted text-[11px]">13,90 €/24h • P8 en ligne</text>
          <text x="471" y="112" text-anchor="middle" class="fill-muted text-[10px]">À pied vers T1 / T2</text>

          <rect x="386" y="138" width="170" height="96" rx="10" class="fill-savings-50 stroke-savings-200" stroke-width="1.5" />
          <text x="471" y="164" text-anchor="middle" class="fill-savings-dark text-[11px] font-bold">OFFICIEL LE MOINS CHER</text>
          <text x="471" y="186" text-anchor="middle" class="fill-foreground text-[14px] font-bold">Super Éco</text>
          <text x="471" y="204" text-anchor="middle" class="fill-muted text-[11px]">Dès 6–7 €/j (4 j min.)</text>
          <text x="471" y="220" text-anchor="middle" class="fill-muted text-[10px]">8–13 min à pied, sans navette</text>

          <!-- Hors aéroport -->
          <rect x="582" y="24" width="154" height="210" rx="10" class="fill-warm stroke-border" stroke-width="1.5" stroke-dasharray="5 4" />
          <text x="659" y="54" text-anchor="middle" class="fill-savings-dark text-[11px] font-bold">HORS AÉROPORT</text>
          <text x="659" y="82" text-anchor="middle" class="fill-foreground text-[13px] font-bold">Privés Marignane</text>
          <text x="659" y="100" text-anchor="middle" class="fill-muted text-[11px]">~41–50 € / 7 j</text>
          <text x="659" y="116" text-anchor="middle" class="fill-muted text-[10px]">Navette incluse</text>
          <line x1="604" y1="136" x2="714" y2="136" class="stroke-border" stroke-width="1" />
          <text x="659" y="160" text-anchor="middle" class="fill-foreground text-[13px] font-bold">Navette A1 / L91</text>
          <text x="659" y="178" text-anchor="middle" class="fill-muted text-[11px]">26 € A/R adulte</text>
          <text x="659" y="196" text-anchor="middle" class="fill-muted text-[10px]">Marseille St-Charles</text>
          <text x="659" y="212" text-anchor="middle" class="fill-muted text-[10px]">~30–50 min</text>
        </svg>
        <figcaption class="mt-2.5 text-xs text-muted">
          Schéma indicatif d’orientation (hors échelle) des parkings officiels et privés de
          Marseille-Provence. Vérifiez la signalétique exacte sur votre confirmation AMP.
        </figcaption>
      </figure>

      <div class="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-xl border border-border bg-background p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Zone Proximité</p>
          <h3 class="mt-1 text-sm font-bold text-foreground">P1 &amp; P4 / P6 (Couverts)</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-muted">
            Parkings couverts au plus près des terminaux, à pied sans navette. Barème sur place :
            22 €/j (P1) et 20,50 €/j (P4/P6). Pertinent pour 1 à 3 jours.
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
            P5/P7 à 13,90 €/24h (P8 en ligne). Super Éco (ex-Chèque Parking) à 8–13 min à pied sans
            navette, dès 6–7 €/j en ligne (4 j min., tolérance ±4 h).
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

    <SiloNavCard
      current-path="/marseille-provence/parking"
      airport="marseille-provence"
    />
  </div>
</template>
