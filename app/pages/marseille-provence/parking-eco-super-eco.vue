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
const eco = mrs.officialParkings.find((p) => p.id === 'eco')!
const p4 = mrs.officialParkings.find((p) => p.id === 'p4')!
const p3 = mrs.officialParkings.find((p) => p.id === 'p3')!

useAeroSeo({
  title: `Parking Éco, Super Éco & P4 Marseille (${EDITORIAL_YEAR}) : Prix & Avis`,
  description:
    'Parkings longue durée Marseille-Provence : Éco (P5/P7/P8 à 13,90 €/j), Super Éco (8–10 min à pied, dès 7 €/j), P4 couvert et privés avec navette.',
  path: '/marseille-provence/parking-eco-super-eco',
  image: '/images/og-p4.jpg',
  imageAlt: 'Parking longue durée Éco et Super Éco à l’aéroport Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified,
  noindex: true
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Marseille-Provence', to: '/marseille-provence' },
  { label: 'Parkings', to: '/marseille-provence/parking' },
  { label: 'Éco, Super Éco & P4', to: '/marseille-provence/parking-eco-super-eco' }
]

const durations = [1, 3, 4, 7, 8, 14]

const gridRows = computed(() =>
  durations.map((days) => ({
    days,
    ecoPrice: calculateOfficialParkingPrice(eco, days),
    p3Price: calculateOfficialParkingPrice(p3, days),
    p4Price: calculateOfficialParkingPrice(p4, days),
    privateEst: calculatePrivateParkingEstimate(mrs.privateParkingEstimate, days)
  }))
)

const verdictPoints = [
  {
    label: 'Super Éco (ex-Chèque Parking)',
    value: 'Dès 7 €/j',
    detail: '8–10 min à pied sans navette • en ligne uniquement • 4 j min..',
    badge: 'Officiel le moins cher',
    highlight: true
  },
  {
    label: 'Parkings Éco (P5 / P7 / P8)',
    value: `${formatEur(eco.day1)} / 24h`,
    detail: `${formatEur(calculateOfficialParkingPrice(eco, 7))} pour 7 jours sur barème publié • P8 en ligne uniquement.`,
    badge: 'Grille publiée'
  },
  {
    label: 'Parkings P4 / P6',
    value: `${formatEur(p4.day1)} / 24h`,
    detail: `${formatEur(calculateOfficialParkingPrice(p4, 7))} pour 7 jours • plus proche des terminaux que la zone Éco.`,
    badge: 'Proximité'
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Quelle différence entre Parking Éco (P5/P7/P8) et Super Éco à Marseille ?',
    answer:
      'Les parkings Éco (P5 et P7 accessibles sur place ou en ligne, P8 en ligne) affichent un barème public de 13,90 €/24h sans durée minimale. Le Super Éco (anciennement Chèque Parking) est réservé aux séjours d’au moins 4 jours en ligne uniquement, avec une tarification dynamique démarrant autour de 7 €/jour.'
  },
  {
    question: 'Le parking P4 de Marseille-Provence est-il intéressant pour 7 jours ?',
    answer:
      `Au barème public sur place (20,50 €/24h, soit ${formatEur(calculateOfficialParkingPrice(p4, 7))} pour 7 jours), le P4 reste sensiblement plus cher que les parkings Éco, Super Éco ou privés. Il est surtout pertinent pour 1 à 3 jours ou lorsque la boutique officielle AMP propose une remise en réservation anticipée.`
  },
  {
    question: 'Que se passe-t-il si mon vol retour a du retard au Super Éco ?',
    answer:
      'Les réservations Super Éco incluent une tolérance de 4 heures avant l’heure d’entrée et jusqu’à 4 heures après l’heure de sortie prévue sans surcoût. Au-delà, un supplément peut être demandé à la sortie.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <div class="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
        <span>Longue durée MRS</span>
        <span aria-hidden="true">•</span>
        <span>Relevé du {{ verifiedFr }}</span>
      </div>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Parkings Éco (P5/P7/P8), Super Éco &amp; P4 à Marseille-Provence : Comparatif {{ EDITORIAL_YEAR }}
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Pour un séjour de 4 à 14 jours à l’aéroport de Marignane, trois offres officielles se
        distinguent : le <strong>Super Éco</strong> (ex-Chèque Parking, en ligne uniquement), les
        parkings <strong>Éco P5/P7/P8</strong> (13,90 €/j) et le <strong>P4</strong> (plus proche,
        20,50 €/j). Voici comment les arbitrer face aux parkings privés avec navette.
      </p>
    </header>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Parkings longue durée Marseille (${EDITORIAL_YEAR})`"
        note="Relevé des grilles officielles marseille.aeroport.fr et repère privé ParkMundo."
        :verified-at="verifiedFr"
        :points="verdictPoints"
      />
    </div>

    <section class="mt-10" aria-labelledby="mrs-eco-grid-heading">
      <h2 id="mrs-eco-grid-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Comparatif des barèmes publiés : Éco (P5/P7) vs P3 vs P4 vs Privé
      </h2>
      <p class="mt-1 text-sm text-muted">
        Le Super Éco variant selon les dates (dès 7 €/j à partir de 4 jours), le tableau
        ci-dessous compare les barèmes officiels fixes publiés à l’hypothèse parking privé.
        Si vous avez reçu un coupon, vérifiez
        <NuxtLink to="/marseille-provence/code-promo-cheque-parking" class="text-primary underline">comment appliquer une remise sur votre réservation</NuxtLink>.
      </p>

      <div class="mt-4 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-border bg-surface text-xs font-bold uppercase tracking-wider text-muted">
                <th scope="col" class="px-4 py-3">Durée</th>
                <th scope="col" class="px-4 py-3 text-right">Privé (hypothèse)</th>
                <th scope="col" class="px-4 py-3 text-right">Éco P5/P7 (13,90 €/j)</th>
                <th scope="col" class="px-4 py-3 text-right">P3 (15,90 €/j)</th>
                <th scope="col" class="px-4 py-3 text-right">P4 / P6 (20,50 €/j)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="row in gridRows" :key="row.days" class="hover:bg-surface/60">
                <td class="px-4 py-3 font-semibold text-foreground">
                  {{ row.days }} jour{{ row.days > 1 ? 's' : '' }}
                </td>
                <td class="px-4 py-3 text-right font-bold tabular-nums text-savings-dark">
                  ~{{ formatEur(row.privateEst) }}
                </td>
                <td class="px-4 py-3 text-right font-semibold tabular-nums text-primary">
                  {{ formatEur(row.ecoPrice) }}
                </td>
                <td class="px-4 py-3 text-right tabular-nums text-foreground">
                  {{ formatEur(row.p3Price) }}
                </td>
                <td class="px-4 py-3 text-right tabular-nums text-muted">
                  {{ formatEur(row.p4Price) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="official_mrs_parking"
          label="Vérifier les tarifs Super Éco / Éco (AMP)"
          airport="marseille-provence"
          placement="mrs_eco_official"
          variant="outline"
          size="md"
        />
        <AffiliateCTA
          affiliate-key="parkmundo-mrs"
          label="Comparer les parkings privés MRS"
          airport="marseille-provence"
          placement="mrs_eco_private"
          variant="cta"
          size="md"
        />
      </div>
    </section>

    <div class="mt-10">
      <FaqAccordion
        title="Questions fréquentes — Éco, Super Éco et P4 à Marseille"
        :items="faqItems"
      />
    </div>

    <AirHelpNotice :airport="mrs" placement="mrs_eco_airhelp" />

    <SiloNavCard
      current-path="/marseille-provence/parking-eco-super-eco"
      airport="marseille-provence"
    />
  </div>
</template>
