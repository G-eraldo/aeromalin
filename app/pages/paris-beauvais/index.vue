<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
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
const aerobusA01 = bva.shuttles.find((s) => s.id === 'aerobus-a01')!

useAeroSeo({
  title: `Accès Aéroport Paris-Beauvais (${EDITORIAL_YEAR}) : Guide & Transports`,
  description:
    `Préparez votre départ de Paris-Beauvais (BVA) en ${EDITORIAL_YEAR} : accès, navettes Aérobus et Flibco, parkings officiels ou privés et conseils vols matinaux.`,
  path: '/paris-beauvais',
  schemaType: 'webpage',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Aéroports', to: '/aeroports' },
  { label: 'Paris-Beauvais (BVA)', to: '/paris-beauvais' }
]

const verdictPoints = [
  {
    label: 'Parking privé (7 jours)',
    value: `~${formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7))}`,
    detail: 'Estimation moyenne hors pics saisonniers, navette incluse.',
    badge: 'Estimation',
    highlight: true
  },
  {
    label: 'Aérobus A/R adulte',
    value: formatEur(aerobusA01.adultReturn ?? 29.9),
    detail: 'Tarif en ligne (A01 Porte Maillot ou A04 La Villette) • ~75 min.',
    badge: 'Tarif officiel'
  },
  {
    label: 'Parking officiel P4 (7 jours)',
    value: formatEur(calculateOfficialParkingPrice(p4, 7)),
    detail: 'Barème de référence • 10 min à pied du T2, sans navette, en ligne.',
    badge: 'Référence BVA'
  }
]

const featuredGuides = [
  {
    to: '/paris-beauvais/parking',
    badge: 'Comparatif complet',
    title: 'Comparatif Parkings Paris-Beauvais',
    desc: `Officiels P1/P2, P3 (${formatEur(calculateOfficialParkingPrice(p3, 7))}/7j), P4 (${formatEur(calculateOfficialParkingPrice(p4, 7))}/7j) vs parkings privés (~${formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7))}/7j) + simulateur.`,
    image: '/images/card-parking.webp',
    imageAlt: 'Parking longue durée ensoleillé devant un terminal d’aéroport'
  },
  {
    to: '/paris-beauvais/navette-paris',
    badge: 'Bus, TER & VTC',
    title: 'Navette Paris – Aéroport de Beauvais',
    desc: 'Aérobus A01 Porte Maillot (17,90 € AS), A04 La Villette (15,90 € AS), Flibco (dès 16,90 € AS), TER et VTC.',
    image: '/images/card-navette.webp',
    imageAlt: 'Car navette express stationné devant le terminal'
  },
  {
    to: '/paris-beauvais/parking-p4',
    badge: 'Officiel longue durée',
    title: 'Guide Parking Officiel P4',
    desc: 'Barème de référence, 10 min à pied sans navette, réservation en ligne obligatoire et alternatives.',
    image: '/images/card-p4-acces.webp',
    imageAlt: 'Voyageurs rejoignant le terminal à pied avec leurs valises cabine'
  },
  {
    to: '/paris-beauvais/vol-matinal',
    badge: 'Départ 4h',
    title: 'Aller à Beauvais à 4h du matin',
    desc: 'Organisation pratique pour un vol très tôt : navettes, parkings à pied ou 24/24 et hôtels proches.',
    image: '/images/card-vol-matinal.webp',
    imageAlt: 'Avion au lever du jour sur le tarmac vu depuis le terminal'
  }
]

const specializedGuides = [
  {
    to: '/paris-beauvais/parking-sans-cles',
    badge: 'Clés & Particuliers',
    title: 'Parking sans laisser ses clés & Particuliers',
    desc: 'Comment garder ses clés à BVA : parkings officiels, options privées et précautions chez un particulier.'
  },
  {
    to: '/paris-beauvais/avis-jt-parking',
    badge: 'Fiche analyse',
    title: 'JT Parking Beauvais',
    desc: 'Fonctionnement, points de vigilance à vérifier avant de réserver et alternatives chiffrées.'
  },
  {
    to: '/paris-beauvais/avis-air-parking',
    badge: 'Fiche analyse',
    title: 'Air Parking BVA Beauvais',
    desc: 'Critères factuels, vérifications indispensables et comparaison avec P4, P3 et Aérobus.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <span class="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
        Code IATA : BVA • Vérifié le {{ verifiedFr }}
      </span>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Accès Aéroport Paris-Beauvais (BVA) : Transports &amp; Guides {{ EDITORIAL_YEAR }}
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Portail d’orientation pour rejoindre Beauvais-Tillé sans stress : choisissez entre navettes
        depuis Paris, stationnement longue durée, vol tôt à 4 h du matin ou hôtel la veille.
      </p>
    </header>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`Repères clés Paris-Beauvais (${EDITORIAL_YEAR})`"
        :verified-at="verifiedFr"
        :points="verdictPoints"
        note="Les grilles officielles et Aérobus sont issues des sites officiels ; le tarif P4 en ligne et les parkings privés varient selon les dates."
      />
    </div>

    <section class="mt-10" aria-labelledby="hub-guides-heading">
      <h2 id="hub-guides-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Guides essentiels pour préparer votre départ de Paris-Beauvais (BVA)
      </h2>

      <div class="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
          v-for="guide in featuredGuides"
          :key="guide.to"
          :to="guide.to"
          class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-primary-50">
            <img
              :src="guide.image"
              :alt="guide.imageAlt"
              width="840"
              height="525"
              loading="lazy"
              class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <span class="absolute left-3 top-3 rounded-full bg-background/95 px-2.5 py-0.5 text-[11px] font-bold text-primary shadow-sm">
              {{ guide.badge }}
            </span>
          </div>
          <div class="flex flex-1 flex-col justify-between p-4">
            <div>
              <h3 class="text-sm font-bold text-foreground group-hover:text-primary sm:text-base">
                {{ guide.title }}
              </h3>
              <p class="mt-1.5 text-xs leading-relaxed text-muted">
                {{ guide.desc }}
              </p>
            </div>
            <span class="mt-4 text-xs font-semibold text-primary">
              Lire le comparatif →
            </span>
          </div>
        </NuxtLink>
      </div>

      <div class="mt-5 grid gap-4 sm:grid-cols-3">
        <NuxtLink
          v-for="guide in specializedGuides"
          :key="guide.to"
          :to="guide.to"
          class="group flex flex-col justify-between rounded-2xl border border-border bg-warm p-5 transition hover:border-primary-200 hover:bg-background hover:shadow-sm"
        >
          <div>
            <span class="inline-block rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {{ guide.badge }}
            </span>
            <h3 class="mt-2.5 text-base font-bold text-foreground group-hover:text-primary">
              {{ guide.title }}
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-muted">
              {{ guide.desc }}
            </p>
          </div>
          <span class="mt-4 text-xs font-semibold text-primary">
            Consulter la fiche →
          </span>
        </NuxtLink>
      </div>
    </section>

    <section class="mt-12 rounded-2xl border border-primary-200 bg-primary-50/50 p-6 sm:p-8" aria-labelledby="hub-sim-cta">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div class="max-w-2xl">
          <h2 id="hub-sim-cta" class="text-xl font-extrabold text-primary">
            Parking ou Aérobus : simulez le budget de votre départ
          </h2>
          <p class="mt-1.5 text-sm leading-relaxed text-muted">
            Comparez en quelques secondes parkings officiels (P3, P4), parkings privés avec navette et
            Aérobus A/R selon votre durée, votre nombre de passagers et votre trajet voiture.
          </p>
        </div>
        <NuxtLink
          to="/paris-beauvais/parking#calculateur"
          class="inline-flex shrink-0 items-center justify-center rounded-lg bg-cta px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cta-hover"
        >
          Lancer le comparateur BVA →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
