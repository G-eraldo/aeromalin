<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import { formatDateFr } from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)

// Passée en noindex tant qu'un seul aéroport est publié ; retirer noindex dès l'ouverture du 2e aéroport.
useAeroSeo({
  title: `Aéroports couverts (${EDITORIAL_YEAR}) : Parkings & Navettes | AeroMalin`,
  description:
    'Retrouvez les guides et simulateurs d’accès aéroport d’AeroMalin.fr : couverture complète de Paris-Beauvais (BVA) et prochains aéroports couverts.',
  path: '/aeroports',
  schemaType: 'webpage',
  dateModified: bva.lastVerified,
  noindex: true
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Aéroports', to: '/aeroports' }
]

const upcomingAirports = [
  { name: 'Marseille-Provence', iata: 'MRS', status: 'En préparation' },
  { name: 'Bordeaux-Mérignac', iata: 'BOD', status: 'Bientôt' },
  { name: 'Bâle-Mulhouse', iata: 'BSL', status: 'Bientôt' },
  { name: 'Lyon-Saint-Exupéry', iata: 'LYS', status: 'Bientôt' },
  { name: 'Nantes-Atlantique', iata: 'NTE', status: 'Bientôt' },
  { name: 'Bruxelles-Charleroi', iata: 'CRL', status: 'Bientôt' }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Index des aéroports — Comparatifs {{ EDITORIAL_YEAR }}
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Chaque guide aéroport d’AeroMalin repose sur des grilles tarifaires vérifiées manuellement et
        un simulateur dédié. Paris-Beauvais (BVA) est notre premier aéroport couvert en détail.
      </p>
    </header>

    <!-- Aéroport disponible -->
    <section class="mt-8" aria-labelledby="active-airports-heading">
      <h2 id="active-airports-heading" class="text-lg font-bold text-foreground">
        Aéroport disponible dès aujourd’hui
      </h2>

      <article class="mt-4 rounded-2xl border border-primary-200 bg-primary-50/40 p-6 shadow-sm">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="rounded-full bg-savings-solid px-2.5 py-0.5 text-xs font-bold text-white">
                Disponible
              </span>
              <span class="rounded-full bg-background px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-border">
                Code IATA : {{ bva.iata }}
              </span>
              <span class="text-xs text-muted">Vérifié le {{ verifiedFr }}</span>
            </div>
            <h3 class="mt-3 text-2xl font-extrabold text-foreground">
              Aéroport {{ bva.name }} ({{ bva.iata }})
            </h3>
            <p class="mt-1.5 max-w-2xl text-sm text-muted">
              7 guides pratiques et 1 simulateur interactif : parkings officiels P1/P2,
              P3, P4 (longue durée), parkings privés avec navette, Aérobus A01/A04, Flibco, vols à 4 h
              du matin et fiches factuelles (JT Parking, Air Parking BVA).
            </p>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <NuxtLink
              to="/paris-beauvais/parking"
              class="rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cta-hover"
            >
              Comparer les parkings BVA
            </NuxtLink>
            <NuxtLink
              to="/paris-beauvais"
              class="rounded-lg border border-primary bg-background px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary-50"
            >
              Ouvrir le hub BVA
            </NuxtLink>
          </div>
        </div>

        <div class="mt-5 grid gap-2.5 border-t border-primary-200/70 pt-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <NuxtLink to="/paris-beauvais/parking-p4" class="rounded-lg bg-background p-3 font-semibold text-foreground ring-1 ring-border transition hover:text-primary">
            Parking officiel P4 →
          </NuxtLink>
          <NuxtLink to="/paris-beauvais/parking-sans-cles" class="rounded-lg bg-background p-3 font-semibold text-foreground ring-1 ring-border transition hover:text-primary">
            Parking sans laisser ses clés →
          </NuxtLink>
          <NuxtLink to="/paris-beauvais/navette-paris" class="rounded-lg bg-background p-3 font-semibold text-foreground ring-1 ring-border transition hover:text-primary">
            Navettes Aérobus &amp; Flibco →
          </NuxtLink>
          <NuxtLink to="/paris-beauvais/vol-matinal" class="rounded-lg bg-background p-3 font-semibold text-foreground ring-1 ring-border transition hover:text-primary">
            Vol tôt / arriver à 4h →
          </NuxtLink>
        </div>
      </article>
    </section>

    <!-- Prochains aéroports -->
    <section class="mt-12" aria-labelledby="upcoming-airports-heading">
      <h2 id="upcoming-airports-heading" class="text-lg font-bold text-foreground">
        Prochains aéroports en préparation
      </h2>
      <p class="mt-1 text-sm text-muted">
        Nous publions un nouvel aéroport uniquement une fois les grilles officielles et les navettes
        vérifiées manuellement.
      </p>

      <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="airport in upcomingAirports"
          :key="airport.iata"
          class="flex items-center justify-between rounded-xl border border-border bg-surface p-4"
        >
          <div>
            <p class="text-sm font-bold text-foreground">{{ airport.name }}</p>
            <p class="text-xs text-muted">Code IATA : {{ airport.iata }}</p>
          </div>
          <span class="rounded-full bg-background px-2.5 py-1 text-[11px] font-medium text-muted ring-1 ring-border">
            {{ airport.status }}
          </span>
        </div>
      </div>
    </section>
  </div>
</template>
