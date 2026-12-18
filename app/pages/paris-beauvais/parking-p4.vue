<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateFr,
  formatEur
} from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)
const p4 = bva.officialParkings.find((p) => p.id === 'p4')!
const p3 = bva.officialParkings.find((p) => p.id === 'p3')!

useAeroSeo({
  title: `Parking Aéroport Beauvais P4 (${EDITORIAL_YEAR}) : accès & barème`,
  description:
    'Parking officiel P4 Paris-Beauvais : accès à 10 min à pied du T2, sans navette, réservation en ligne obligatoire, barème de référence et alternatives.',
  path: '/paris-beauvais/parking-p4',
  image: '/images/og-p4.jpg',
  imageAlt: 'Accès piéton vers le terminal depuis le parking officiel P4 de Paris-Beauvais',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Parkings', to: '/paris-beauvais/parking' },
  { label: 'Parking officiel P4', to: '/paris-beauvais/parking-p4' }
]

const durations = [1, 2, 3, 5, 7, 8, 10, 14]

const gridRows = computed(() =>
  durations.map((days) => ({
    days,
    p4Price: calculateOfficialParkingPrice(p4, days),
    p3Price: calculateOfficialParkingPrice(p3, days),
    privateEst: calculatePrivateParkingEstimate(bva.privateParkingEstimate, days)
  }))
)

const verdictPoints = [
  {
    label: 'Accès terminaux',
    value: '10 min à pied (T2)',
    detail: 'Parking non couvert et sans navette : prévoyez la marche avec vos bagages.',
    badge: 'À pied'
  },
  {
    label: 'Réservation',
    value: 'En ligne uniquement',
    detail: 'Réservation préalable obligatoire sur le site officiel de l’aéroport.',
    badge: 'Obligatoire'
  },
  {
    label: 'Référence 7 jours / 8 jours',
    value: `${formatEur(calculateOfficialParkingPrice(p4, 7))} / ${formatEur(p4.days8)}`,
    detail: 'Barème public de dépassement ; tarif en ligne variable selon les dates.',
    badge: 'Barème réf.',
    highlight: true
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Y a-t-il une navette entre le parking P4 et les terminaux de Beauvais ?',
    answer:
      'Non. Le parking officiel P4 ne dispose d’aucune navette. Le trajet jusqu’au terminal T2 s’effectue exclusivement à pied en environ 10 minutes.'
  },
  {
    question: 'Peut-on entrer au parking P4 sans réservation préalable ?',
    answer:
      'Non, le parking P4 fonctionne sur réservation en ligne uniquement via le site officiel de l’aéroport Paris-Beauvais.'
  },
  {
    question: 'Le prix affiché pour le P4 est-il fixe toute l’année ?',
    answer:
      `Non. Le tarif en ligne du P4 varie selon les dates et la demande (yield management). Les montants présentés sur cette page correspondent au barème public de dépassement vérifié le ${verifiedFr} et servent de référence.`
  },
  {
    question: 'Dois-je laisser mes clés au parking P4 ?',
    answer:
      'Non. Comme sur l’ensemble des parkings officiels de l’aéroport Paris-Beauvais, vous garez vous-même votre véhicule et conservez vos clés pendant tout le séjour.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Parking Aéroport Beauvais P4 : accès à pied, barème et alternatives
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Le P4 est un parking officiel longue durée, à environ <strong>10 minutes à pied du T2</strong>
        (<strong>non couvert</strong>, <strong>sans navette</strong>, <strong>réservation en ligne
        obligatoire</strong>). Le tarif réservable varie selon vos dates ; les montants ci-dessous
        correspondent au barème public de dépassement relevé le {{ verifiedFr }}.
      </p>
      <div class="mt-4 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="official_bva_parking"
          label="Vérifier le tarif P4 sur le site officiel"
          placement="bva_p4_hero_official"
          variant="primary"
        />
        <NuxtLink
          to="/paris-beauvais/parking"
          class="inline-flex items-center rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary-200 hover:text-primary"
        >
          ← Retour au comparatif complet
        </NuxtLink>
      </div>
    </header>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`P4 Beauvais — L’essentiel à vérifier en ${EDITORIAL_YEAR}`"
        :verified-at="verifiedFr"
        :points="verdictPoints"
        :note="p4.notes"
      />
    </div>

    <!-- Barème détaillé P4 vs P3 vs Privé -->
    <section class="mt-10" aria-labelledby="p4-grid-heading">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="p4-grid-heading" class="text-xl font-bold text-foreground sm:text-2xl">
            Barème de dépassement P4 (relevé du {{ verifiedFr }}) face au P3 et au privé
          </h2>
          <p class="mt-1 text-sm text-muted">
            Grille P4 officielle : {{ formatEur(p4.day1) }} (1 j), {{ formatEur(p4.days2) }} (2 j),
            +{{ formatEur(p4.extraDay3to7) }}/j du 3e au 7e j, {{ formatEur(p4.days8) }} (8 j), puis
            +{{ formatEur(p4.extraDayAfter8) }}/j au-delà.
          </p>
        </div>
        <span class="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border">
          Vérifié le {{ verifiedFr }}
        </span>
      </div>

      <div class="mt-4 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-border bg-surface text-xs font-bold uppercase tracking-wider text-muted">
                <th scope="col" class="px-4 py-3">Durée</th>
                <th scope="col" class="px-4 py-3 text-right">Officiel P4 (référence)</th>
                <th scope="col" class="px-4 py-3 text-right">Officiel P3 (publié)</th>
                <th scope="col" class="px-4 py-3 text-right">Privé navette (estimation)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="row in gridRows" :key="row.days" class="hover:bg-surface/60">
                <td class="px-4 py-3 font-semibold text-foreground">
                  {{ row.days }} jour{{ row.days > 1 ? 's' : '' }}
                </td>
                <td class="px-4 py-3 text-right font-extrabold tabular-nums text-primary">
                  {{ formatEur(row.p4Price) }}
                </td>
                <td class="px-4 py-3 text-right tabular-nums text-muted">
                  {{ formatEur(row.p3Price) }}
                </td>
                <td class="px-4 py-3 text-right font-semibold tabular-nums text-savings-dark">
                  ~{{ formatEur(row.privateEst) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p class="mt-3 text-xs text-muted">
        Source officielle :
        <a
          :href="p4.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-primary underline hover:no-underline"
        >
          aeroportparisbeauvais.com
        </a>
        (vérifié le {{ verifiedFr }}). Le P4 applique une tarification dynamique en ligne selon les
        dates ; les parkings privés restent une estimation hors pics saisonniers.
      </p>
    </section>

    <!-- Quand choisir P4 vs alternatives -->
    <section class="mt-10 grid gap-5 md:grid-cols-2" aria-labelledby="p4-choice-heading">
      <div class="md:col-span-2">
        <h2 id="p4-choice-heading" class="text-xl font-bold text-foreground sm:text-2xl">
          P4 ou alternative : comment trancher ?
        </h2>
      </div>

      <div class="rounded-2xl border border-border bg-background p-5">
        <h3 class="text-base font-bold text-primary">Quand le P4 officiel est pertinent</h3>
        <ul class="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
          <li>Séjour court de 1 à 2 jours (15 € à 28,50 € en référence) où un parking privé avec navette revient à environ {{ formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 3)) }}.</li>
          <li>Vol très tôt le matin (4 h) si vous souhaitez marcher directement au terminal sans dépendre d’une navette.</li>
          <li>Volonté absolue de <NuxtLink to="/paris-beauvais/parking-sans-cles" class="font-semibold text-primary underline">garder vos clés</NuxtLink> sur un terrain officiel.</li>
        </ul>
      </div>

      <div class="rounded-2xl border border-border bg-background p-5">
        <h3 class="text-base font-bold text-primary">Quand préférer un parking privé ou le P3</h3>
        <ul class="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
          <li>Séjour de 7 jours ou plus : l’estimation d’un parking privé avec navette (~{{ formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7)) }}) est inférieure au barème de référence du P4 (78,50 €).</li>
          <li>Bagages encombrants, pluie ou mobilité réduite : 10 minutes à pied à découvert peuvent peser ; le P3 (moins de 4 min à pied) ou une navette privée deviennent plus confortables.</li>
        </ul>
        <div class="mt-4 flex flex-wrap gap-2.5">
          <AffiliateCTA
            affiliate-key="looking4-bva"
            label="Comparer les parkings privés BVA"
            placement="bva_p4_alt_private"
            size="sm"
          />
          <NuxtLink
            to="/paris-beauvais/parking#calculateur"
            class="inline-flex items-center rounded-lg border border-primary px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary-50"
          >
            Simuler avec le calculateur
          </NuxtLink>
        </div>
      </div>
    </section>

    <div class="mt-8">
      <AffiliateDisclosure />
    </div>

    <FaqAccordion title="Questions fréquentes — Parking officiel P4 Beauvais" :items="faqItems" />

    <AirHelpNotice :airport="bva" placement="bva_p4_airhelp" />

    <SiloNavCard current-path="/paris-beauvais/parking-p4" />
  </div>
</template>
