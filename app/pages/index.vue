<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateFr,
  formatEur
} from '~/utils/calculator'

const bva = useBeauvaisData()
const mrs = useMarseilleData()
const p4 = bva.officialParkings.find((p) => p.id === 'p4')!
const aerobus = bva.shuttles.find((s) => s.id === 'aerobus-a01')!

const airports = [
  { data: bva, shuttle: 'Aérobus', fare: aerobus.adultReturn, parking: 'P4', reference: p4 },
  {
    data: mrs,
    shuttle: 'A1',
    fare: mrs.shuttles[0]?.adultReturn,
    parking: 'Éco',
    reference: mrs.officialParkings.find((parking) => parking.id === 'eco')
  }
]

useAeroSeo({
  title: 'AeroMalin : parking ou navette à Beauvais et Marseille ?',
  description:
    'Comparez le coût du parking et de la navette à Paris-Beauvais et Marseille-Provence selon la durée du séjour et le nombre de voyageurs.',
  path: '/',
  schemaType: 'home'
})

const quickLinks = [
  {
    to: '/paris-beauvais/parking',
    badge: 'Comparatif parkings',
    title: 'Parkings Paris-Beauvais (BVA)',
    desc: 'Officiels P1/P2, P3, P4 face aux parkings privés avec navette : tableaux chiffrés et simulateur.',
    image: '/images/card-parking.webp',
    imageAlt: 'Parking aéroport en plein air baigné par la lumière du matin face au terminal',
    icon: 'parking' as const
  },
  {
    to: '/paris-beauvais/navette-paris',
    badge: 'Bus & Train',
    title: 'Navettes Paris – Beauvais',
    desc: 'Aérobus A01 (Porte Maillot), A04 (La Villette), Flibco, TER et VTC comparés simplement.',
    image: '/images/card-navette.webp',
    imageAlt: 'Car navette express moderne devant le terminal avec des voyageurs et leurs valises',
    icon: 'bus' as const
  },
  {
    to: '/paris-beauvais/parking-p4',
    badge: 'Longue durée',
    title: 'Guide Parking Officiel P4',
    desc: '10 min à pied du T2, sans navette, réservation en ligne obligatoire et barème de référence.',
    image: '/images/card-p4-acces.webp',
    imageAlt: 'Deux voyageurs avec leurs valises cabine marchant sur l’allée piétonne vers le terminal',
    icon: 'walk' as const
  },
  {
    to: '/paris-beauvais/vol-matinal',
    badge: 'Départ 4h',
    title: 'Vol tôt / Arriver à 4h du matin',
    desc: 'Premières navettes, parkings à pied ou 24/24 et hôtels proches pour partir l’esprit léger.',
    image: '/images/card-vol-matinal.webp',
    imageAlt: 'Avion sur le tarmac au lever du jour vu depuis les grandes baies vitrées du terminal',
    icon: 'sunrise' as const
  }
]

const upcomingAirports = [
  { name: 'Bordeaux-Mérignac', iata: 'BOD' },
  { name: 'Bâle-Mulhouse', iata: 'BSL' },
  { name: 'Lyon-Saint-Exupéry', iata: 'LYS' },
  { name: 'Nantes-Atlantique', iata: 'NTE' },
  { name: 'Bruxelles-Charleroi', iata: 'CRL' }
]
</script>

<template>
  <div>
    <!-- Hero chaleureux avec photographie de départ + calculateur directement intégré -->
    <section class="relative overflow-hidden bg-primary-dark">
      <img
        src="/images/hero-depart.webp"
        srcset="/images/hero-depart-mobile.webp 768w, /images/hero-depart.webp 1440w"
        sizes="100vw"
        alt="Voyageurs marchant avec leurs valises dans un hall d’aéroport lumineux au lever du jour devant un avion en passerelle"
        width="1440"
        height="810"
        fetchpriority="high"
        class="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-primary-dark/45"
        aria-hidden="true"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-transparent to-primary-dark/30"
        aria-hidden="true"
      />

      <div class="relative mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-12">
        <div class="max-w-2xl">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm">
            <span class="h-2 w-2 rounded-full bg-savings" aria-hidden="true" />
            Édition {{ EDITORIAL_YEAR }} • Paris-Beauvais et Marseille-Provence
          </span>

          <h1 class="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Rejoignez votre aéroport au meilleur prix.
          </h1>

          <p class="mt-3 text-base leading-relaxed text-primary-50 sm:text-lg">
            Comparez les parkings officiels, les parkings privés et les navettes pour
            estimer le budget de votre départ en quelques secondes.
          </p>

          <div class="mt-5 flex flex-wrap gap-3">
            <NuxtLink
              to="/paris-beauvais/parking"
              class="inline-flex items-center gap-2 rounded-lg bg-cta px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-cta-hover focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-dark"
            >
              Parkings Paris-Beauvais
            </NuxtLink>
            <NuxtLink
              to="/marseille-provence/parking"
              class="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-dark"
            >
              Parkings Marseille-Provence
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Calculateur central remonté dans le flux du hero -->
    <div class="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:-mt-16 sm:px-6">
      <div class="flex flex-wrap gap-x-3 gap-y-1 rounded-t-2xl bg-background px-5 py-3 text-sm font-semibold">
        <span>Simulateur Paris-Beauvais</span>
        <NuxtLink class="text-primary underline" to="/marseille-provence/parking#calculateur">
          Simuler un départ de Marseille-Provence →
        </NuxtLink>
      </div>
      <AirportCalculator :airport="bva" placement="home_hero" compact-header />
    </div>

    <!-- Cartes de navigation visuelles — Paris-Beauvais -->
    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14" aria-labelledby="home-bva-heading">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-wider text-primary">
            Guides pratiques — Paris-Beauvais (BVA)
          </p>
          <h2 id="home-bva-heading" class="mt-1 text-2xl font-extrabold text-foreground sm:text-3xl">
            Préparez votre départ sereinement
          </h2>
        </div>
        <NuxtLink
          to="/paris-beauvais"
          class="text-sm font-semibold text-primary underline hover:no-underline"
        >
          Voir tous les guides Paris-Beauvais →
        </NuxtLink>
      </div>

      <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
          v-for="card in quickLinks"
          :key="card.to"
          :to="card.to"
          class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-primary-50">
            <img
              :src="card.image"
              :alt="card.imageAlt"
              width="840"
              height="525"
              loading="lazy"
              class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span class="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
              <!-- Icon Parking -->
              <svg
                v-if="card.icon === 'parking'"
                class="h-3.5 w-3.5 text-cta-accent"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 17V7h4a3 3 0 0 1 0 6H9" />
              </svg>
              <!-- Icon Bus -->
              <svg
                v-else-if="card.icon === 'bus'"
                class="h-3.5 w-3.5 text-cta-accent"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                aria-hidden="true"
              >
                <rect x="4" y="3" width="16" height="14" rx="3" />
                <path stroke-linecap="round" d="M4 11h16M8 17v3M16 17v3M8 14h.01M16 14h.01" />
              </svg>
              <!-- Icon Walk -->
              <svg
                v-else-if="card.icon === 'walk'"
                class="h-3.5 w-3.5 text-savings-solid"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                aria-hidden="true"
              >
                <circle cx="13" cy="4.5" r="2" />
                <path stroke-linecap="round" stroke-linejoin="round" d="m10 21 2-6 3 2v4M7 13l3-4 4 1 3 3" />
              </svg>
              <!-- Icon Sunrise -->
              <svg
                v-else
                class="h-3.5 w-3.5 text-cta-accent"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v3M5.6 7.6l2.1 2.1M18.4 7.6l-2.1 2.1M3 16h18M7 16a5 5 0 0 1 10 0M5 20h14" />
              </svg>
              {{ card.badge }}
            </span>
          </div>

          <div class="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div>
              <h3 class="text-base font-bold text-foreground transition group-hover:text-primary">
                {{ card.title }}
              </h3>
              <p class="mt-1.5 text-xs leading-relaxed text-muted">
                {{ card.desc }}
              </p>
            </div>
            <span class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
              Consulter le guide
              <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Section de sélection des aéroports (sans pages vides) -->
    <section class="border-y border-border bg-warm py-12 sm:py-14" aria-labelledby="airport-selector-heading">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-wider text-primary">
            Votre point de départ
          </p>
          <h2 id="airport-selector-heading" class="mt-1 text-2xl font-extrabold text-foreground">
            Choisissez votre aéroport
          </h2>
          <p class="mt-1.5 text-sm text-muted">
            Retrouvez les plans, les tarifs et les accès par terminal dans
            <NuxtLink class="text-primary underline" to="/aeroports">nos guides par aéroport</NuxtLink>.
          </p>
        </div>

        <div class="mt-6 grid gap-5 lg:grid-cols-12">
          <article
            v-for="airport in airports"
            :key="airport.data.iata"
            class="flex flex-col justify-between rounded-2xl border border-primary-200 bg-background p-5 shadow-sm sm:p-6 lg:col-span-6"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-savings-solid px-3 py-0.5 text-xs font-bold text-white">
                  Disponible
                </span>
                <span class="rounded-md bg-primary-50 px-2.5 py-0.5 text-xs font-bold text-primary">
                  {{ airport.data.iata }}
                </span>
              </div>

              <h3 class="mt-3 text-xl font-extrabold text-foreground">
                Aéroport {{ airport.data.name }}
              </h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted">
                Tarifs relevés le {{ formatDateFr(airport.data.lastVerified) }}.
              </p>

              <dl class="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-warm p-3 text-center">
                <div>
                  <dt class="text-[11px] text-muted">{{ airport.shuttle }} A/R</dt>
                  <dd class="mt-0.5 text-sm font-extrabold tabular-nums text-primary">
                    {{ airport.fare == null ? 'Sur devis' : formatEur(airport.fare) }}
                  </dd>
                </div>
                <div>
                  <dt class="text-[11px] text-muted">Privé (7 j est.)</dt>
                  <dd class="mt-0.5 text-sm font-extrabold tabular-nums text-savings-dark">
                    ~{{ formatEur(calculatePrivateParkingEstimate(airport.data.privateParkingEstimate, 7)) }}
                  </dd>
                </div>
                <div>
                  <dt class="text-[11px] text-muted">{{ airport.parking }} (7 j réf.)</dt>
                  <dd class="mt-0.5 text-sm font-extrabold tabular-nums text-foreground">
                    {{ airport.reference ? formatEur(calculateOfficialParkingPrice(airport.reference, 7)) : '—' }}
                  </dd>
                </div>
              </dl>
            </div>

            <div class="mt-5 flex flex-wrap gap-2.5">
              <NuxtLink
                :to="`/${airport.data.slug}/parking`"
                class="inline-flex flex-1 items-center justify-center rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cta-hover"
              >
                Comparer {{ airport.data.iata }}
              </NuxtLink>
              <NuxtLink
                :to="`/${airport.data.slug}`"
                class="inline-flex items-center justify-center rounded-lg border border-primary px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary-50"
              >
                Guides {{ airport.data.name }}
              </NuxtLink>
            </div>
          </article>

          <!-- Prochains aéroports (non cliquables, zéro page vide) -->
          <div class="rounded-2xl border border-border bg-background p-5 sm:p-6 lg:col-span-12">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-base font-bold text-foreground">
                Prochains aéroports en préparation
              </h3>
              <span class="text-xs font-medium text-muted">En cours de vérification</span>
            </div>

            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <div
                v-for="airport in upcomingAirports"
                :key="airport.iata"
                class="flex items-center justify-between rounded-xl border border-border/80 bg-surface/70 px-4 py-3"
              >
                <div class="flex items-center gap-3">
                  <span
                    class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-xs font-extrabold text-primary"
                    aria-hidden="true"
                  >
                    {{ airport.iata }}
                  </span>
                  <span class="text-sm font-semibold text-foreground">{{ airport.name }}</span>
                </div>
                <span class="rounded-full bg-background px-2.5 py-0.5 text-[11px] font-semibold text-muted ring-1 ring-border">
                  Bientôt
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Engagements éditoriaux chaleureux et rassurants -->
    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14" aria-labelledby="home-method-heading">
      <div class="max-w-2xl">
        <p class="text-xs font-bold uppercase tracking-wider text-primary">
          L’esprit AeroMalin
        </p>
        <h2 id="home-method-heading" class="mt-1 text-2xl font-extrabold text-foreground">
          Un guide de départ clair, indépendant et pensé pour les voyageurs
        </h2>
      </div>

      <div class="mt-6 grid gap-5 md:grid-cols-3">
        <div class="rounded-2xl border border-border bg-background p-5 shadow-sm">
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-savings-50 text-savings-solid"
            aria-hidden="true"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18M3 7l9-4 9 4M5 12l-2 5h6l-2-5zm14 0l-2 5h6l-2-5z" />
            </svg>
          </span>
          <h3 class="mt-3 text-base font-bold text-primary">1. Classement indépendant selon le prix</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Le badge vert « Le moins cher selon nos estimations » revient toujours à l’option au coût
            estimé le plus bas, même lorsqu’elle n’est pas partenaire (comme l’Aérobus en solo ou le P4
            pour un court séjour).
          </p>
        </div>

        <div class="rounded-2xl border border-border bg-background p-5 shadow-sm">
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary"
            aria-hidden="true"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
          </span>
          <h3 class="mt-3 text-base font-bold text-primary">2. Tarifs datés et transparents</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Nous distinguons clairement les grilles officielles publiées des estimations moyennes des
            parkings privés. Aucune fausse note client ni promesse de « prix en temps réel ».
          </p>
        </div>

        <div class="rounded-2xl border border-border bg-background p-5 shadow-sm">
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cta-50 text-cta"
            aria-hidden="true"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
          </span>
          <h3 class="mt-3 text-base font-bold text-primary">3. Pensé pour les vrais départs</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Vol à 4 h du matin, envie de garder ses clés, prise en compte du carburant et du péage A/R :
            nous répondons aux vraies questions qui font gagner du temps avant d’embarquer.
          </p>
        </div>
      </div>

      <p class="mt-6 text-sm text-muted">
        Grilles et guides vérifiés par Gérald —
        <NuxtLink to="/a-propos" class="font-semibold text-primary underline hover:no-underline">
          Découvrir notre méthodologie →
        </NuxtLink>
      </p>
    </section>
  </div>
</template>
