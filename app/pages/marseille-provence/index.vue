<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateFr,
  formatEur
} from '~/utils/calculator'

const mrs = useMarseilleData()
const verifiedFr = formatDateFr(mrs.lastVerified)
const p1 = mrs.officialParkings.find((p) => p.id === 'p1')!
const eco = mrs.officialParkings.find((p) => p.id === 'eco')!
const navette = mrs.shuttles[0]!

useAeroSeo({
  title: `Accès Aéroport Marseille-Provence (${EDITORIAL_YEAR}) : Parkings & Navette`,
  description:
    'Guide Marseille-Provence (MRS) : parkings officiels P1, P4, Éco et Super Éco (ex-Chèque Parking), privés avec navette et Navette A1 Saint-Charles.',
  path: '/marseille-provence',
  schemaType: 'webpage',
  dateModified: mrs.lastVerified,
  noindex: true
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Aéroports', to: '/aeroports' },
  { label: 'Marseille-Provence (MRS)', to: '/marseille-provence' }
]

const verdictPoints = [
  {
    label: 'Parking privé (7 jours)',
    value: `~${formatEur(calculatePrivateParkingEstimate(mrs.privateParkingEstimate, 7))}`,
    detail: 'Hypothèse moyenne hors pics saisonniers (fourchette 41–50 €), navette incluse.',
    badge: 'Estimation',
    highlight: true
  },
  {
    label: 'Navette A1 / L91 A/R',
    value: formatEur(navette.adultReturn ?? 26),
    detail: `Marseille Saint-Charles ↔ MRS • ~${navette.durationMin} min • toutes les 10 min en journée.`,
    badge: 'Tarif officiel'
  },
  {
    label: 'Officiel Éco P5/P7 (7 jours)',
    value: formatEur(calculateOfficialParkingPrice(eco, 7)),
    detail: `Barème publié 13,90 €/j • Super Éco (ex-Chèque Parking) dès 6–7 €/j en ligne.`,
    badge: 'Officiel MRS'
  }
]

const guides = [
  {
    to: '/marseille-provence/parking',
    badge: 'Comparatif complet',
    title: 'Réservation & Tarifs Parkings Marseille-Provence',
    desc: `Simulateur interactif, plan des zones et comparatif chiffré : P1 (${formatEur(calculateOfficialParkingPrice(p1, 7))}/7j), P4, Éco (${formatEur(calculateOfficialParkingPrice(eco, 7))}/7j), Super Éco vs privés.`
  },
  {
    to: '/marseille-provence/parking-eco-super-eco',
    badge: 'Longue durée',
    title: 'Parkings Éco (P5/P7/P8), Super Éco & P4',
    desc: 'Comment choisir entre les parkings longue durée officiels de Marignane et les parkings privés avec navette.'
  },
  {
    to: '/marseille-provence/parking-p1',
    badge: 'Proximité couverte',
    title: 'Parking officiel P1 Marseille-Provence',
    desc: 'Tarif 22 €/24h, accès direct aux terminaux à pied et cas où le P1 reste rentable face au P3 ou au privé.'
  },
  {
    to: '/marseille-provence/code-promo-cheque-parking',
    badge: 'Bons plans',
    title: 'Code promo & Chèque Parking (Super Éco)',
    desc: 'Ce que devient le Chèque Parking (rebaptisé Super Éco), tolérance ±4 h, annulation 24 h et astuces pour payer moins.'
  },
  {
    to: '/marseille-provence/parking-sans-cles',
    badge: 'Sécurité',
    title: 'Parking Marseille-Provence sans laisser ses clés',
    desc: 'Officiels 100 % clés en poche, parkings privés avec navette vs voituriers : les points à vérifier avant de payer.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <div class="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
        <span>Hub Aéroport • Code IATA : {{ mrs.iata }}</span>
        <span aria-hidden="true">•</span>
        <span>Relevé du {{ verifiedFr }}</span>
      </div>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Aéroport Marseille-Provence ({{ mrs.iata }}) : Guide Parkings &amp; Navettes {{ EDITORIAL_YEAR }}
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Comparez de façon transparente toutes les options pour rejoindre l’aéroport de Marignane :
        parkings officiels (P1 couvert, P3, P4/P6, Éco P5/P7/P8, Super Éco ex-Chèque Parking),
        parkings privés avec navette et Navette A1 / L91 depuis Marseille Saint-Charles.
      </p>
    </header>

    <div class="mt-8">
      <QuickVerdictBox
        :title="`Repères clés — Marseille-Provence (${EDITORIAL_YEAR})`"
        note="Grilles officielles AMP et Navette A1 vérifiées manuellement."
        :verified-at="verifiedFr"
        :points="verdictPoints"
      />
    </div>

    <section class="mt-10" aria-labelledby="mrs-guides-heading">
      <h2 id="mrs-guides-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Tous nos guides pratiques Marseille-Provence
      </h2>
      <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="guide in guides"
          :key="guide.to"
          :to="guide.to"
          class="group flex flex-col justify-between rounded-2xl border border-border bg-background p-5 shadow-sm transition hover:border-primary-200 hover:shadow-md"
        >
          <div>
            <span class="inline-block rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
              {{ guide.badge }}
            </span>
            <h3 class="mt-3 text-base font-bold text-foreground group-hover:text-primary">
              {{ guide.title }}
            </h3>
            <p class="mt-1.5 text-sm leading-relaxed text-muted">
              {{ guide.desc }}
            </p>
          </div>
          <span class="mt-4 inline-flex items-center text-xs font-semibold text-primary">
            Lire le guide →
          </span>
        </NuxtLink>
      </div>
    </section>

    <section
      class="mt-12 rounded-2xl border border-primary-200 bg-primary-50/40 p-6 sm:p-8"
      aria-labelledby="mrs-sim-cta"
    >
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="max-w-2xl">
          <h2 id="mrs-sim-cta" class="text-xl font-extrabold text-primary">
            Calculez votre budget exact parking vs Navette A1
          </h2>
          <p class="mt-1.5 text-sm text-muted">
            Entre Marseille centre et Marignane (54 km A/R sans péage), la Navette A1 (52 € A/R) et
            le parking privé (~53 € trajet thermique inclus) sont au coude-à-coude pour 2 adultes
            sur 7 jours ; la voiture passe devant dès 2–3 voyageurs selon votre motorisation et
            votre devis.
          </p>
        </div>
        <NuxtLink
          to="/marseille-provence/parking#calculateur"
          class="rounded-xl bg-cta px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-cta-hover"
        >
          Ouvrir le simulateur MRS →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
