<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import { formatDateFr } from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)

useAeroSeo({
  title: `Calculateur Parking vs Navette Aéroport (${EDITORIAL_YEAR}) | AeroMalin`,
  description:
    `Calculez le coût du parking et de la navette à Paris-Beauvais ou Marseille-Provence en ${EDITORIAL_YEAR} selon vos dates et le nombre de voyageurs.`,
  path: '/outils',
  schemaType: 'webpage',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Calculateur & Outils', to: '/outils' }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Calculateur d’accès aéroport ({{ EDITORIAL_YEAR }})
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Sélectionnez votre aéroport pour comparer le prix du parking, le trajet en voiture
        et les billets de navette aller-retour pour votre groupe.
      </p>
    </header>

    <nav id="choisir-aeroport" aria-label="Choisir un simulateur" class="mt-6 flex scroll-mt-24 flex-wrap gap-3">
      <NuxtLink to="/outils#calculateur" class="rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white">
        Paris-Beauvais · Aérobus et parkings
      </NuxtLink>
      <NuxtLink to="/marseille-provence/parking#calculateur" class="rounded-lg border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-primary-50">
        Marseille-Provence · Navette A1 et parkings
      </NuxtLink>
    </nav>

    <div class="mt-8">
      <AirportCalculator :airport="bva" placement="outils_hub" />
    </div>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <section class="mt-10 rounded-2xl border border-border bg-surface p-6" aria-labelledby="calc-hypotheses">
      <h2 id="calc-hypotheses" class="text-lg font-bold text-foreground">
        Hypothèses de calcul pour Paris-Beauvais (vérifiées le {{ verifiedFr }})
      </h2>
      <div class="mt-4 grid gap-4 text-sm text-muted md:grid-cols-2">
        <div class="rounded-xl border border-border bg-background p-4">
          <h3 class="font-bold text-foreground">Grilles officielles &amp; Aérobus</h3>
          <ul class="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed">
            <li>
              <strong>Aérobus A/R en ligne</strong> : 29,90 € / adulte et 19,90 € / enfant (4–11 ans),
              identique sur les lignes A01 (Porte Maillot) et A04 (La Villette).
            </li>
            <li>
              <strong>Parking officiel P3</strong> : 27,50 € (1 j), 46 € (2 j), +13 €/j du 3e au 7e j,
              126 € (8 j), puis +11 €/j au-delà.
            </li>
            <li>
              <strong>Parking officiel P4 (référence)</strong> : 15 € (1 j), 28,50 € (2 j), +10 €/j du
              3e au 7e j, 80 € (8 j), puis +5 €/j au-delà. Tarif variable en ligne selon les dates.
            </li>
          </ul>
        </div>

        <div class="rounded-xl border border-border bg-background p-4">
          <h3 class="font-bold text-foreground">Parkings privés &amp; trajet voiture</h3>
          <ul class="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed">
            <li>
              <strong>Parking privé avec navette (estimation)</strong> : base 30 € jusqu’à 3 jours,
              52 € pour 7 jours, puis +6 €/jour supplémentaire (hors pics saisonniers).
            </li>
            <li>
              <strong>Trajet thermique</strong> : 0,13 €/km aller-retour + 12 € de péage A/R
              (distance par défaut : 85 km aller simple, modifiable).
            </li>
            <li>
              <strong>Trajet électrique</strong> : 0,05 €/km aller-retour + 12 € de péage A/R
              (distance par défaut : 85 km aller simple, modifiable).
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap gap-3">
        <NuxtLink
          to="/paris-beauvais/parking"
          class="text-sm font-semibold text-primary underline hover:no-underline"
        >
          Voir le comparatif complet des parkings Paris-Beauvais →
        </NuxtLink>
        <NuxtLink
          to="/paris-beauvais/navette-paris"
          class="text-sm font-semibold text-primary underline hover:no-underline"
        >
          Comparer Aérobus, Flibco, TER et VTC →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
