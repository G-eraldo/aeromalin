<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import { calculateOfficialParkingPrice, calculatePrivateParkingEstimate, compareAirportOptions, formatDateFr, formatEur } from '~/utils/calculator'

const bva = useBeauvaisData()
const example = compareAirportOptions(bva, { adults: 4, children: 0, days: 7, carMode: 'thermal' })
const bus = example.options.find((option) => option.id === 'aerobus')!
const car = example.options.find((option) => option.id === 'private_parking')!
const p4 = bva.officialParkings.find((p) => p.id === 'p4')!
const verifiedFr = formatDateFr(bva.lastVerified)

useAeroSeo({
  title: `Calculateur Parking vs Navette Aéroport (${EDITORIAL_YEAR}) | AeroMalin`,
  description:
    `Estimez et comparez le coût de votre accès à l’aéroport Paris-Beauvais (BVA) en ${EDITORIAL_YEAR} : parking privé, Aérobus A/R, P4, P3, carburant et péage.`,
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
        Estimez et comparez en quelques secondes le coût de votre stationnement (parking privé avec
        navette, officiel P4 ou P3) face à l’Aérobus A/R en ligne, avec option carburant/électricité
        et péage A/R.
      </p>
    </header>

    <div class="mt-8">
      <h2 class="sr-only">Comparer les budgets de transport</h2>
      <LazyAirportCalculator :airport="bva" placement="outils_hub" />
    </div>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <section class="mt-10 max-w-3xl text-sm leading-relaxed text-muted" aria-labelledby="calc-methode">
      <h2 id="calc-methode" class="text-xl font-bold text-foreground sm:text-2xl">
        Comment fonctionne le calculateur parking ou navette ?
      </h2>
      <ol class="mt-3 list-decimal space-y-2 pl-5">
        <li>
          <strong class="text-foreground">En voiture</strong>, il additionne le stationnement pour
          toute la durée, l’énergie de l’aller-retour et le péage. Ce total vaut pour une voiture, quel
          que soit le nombre de passagers.
        </li>
        <li>
          <strong class="text-foreground">En navette</strong>, il multiplie le billet Aérobus
          aller-retour de la ligne choisie (A04 La Villette ou A01 Porte Maillot) par le nombre
          d’adultes et d’enfants (4–11 ans). La durée du séjour ne change rien au prix.
        </li>
        <li>
          <strong class="text-foreground">Le verdict</strong> affiche l’écart entre la voiture avec le
          parking le moins cher et l’Aérobus. Avec « Je cherche un parking », il compare uniquement les
          parkings entre eux.
        </li>
      </ol>
      <p class="mt-3">
        <strong class="text-foreground">Exemple pour 4 adultes et 7 jours :</strong>
        la voiture coûte {{ formatEur(car.basePrice) }} de parking privé estimé +
        {{ formatEur(car.carTripCost) }} de route, soit {{ formatEur(car.totalPrice) }}. L’Aérobus
        revient à {{ formatEur(bus.totalPrice) }} pour le groupe, hors trajet jusqu’à l’arrêt.
      </p>
      <p class="mt-3">
        Pour un résultat plus juste, remplacez l’estimation par le devis obtenu pour vos dates. Le P3 et le
        <NuxtLink to="/paris-beauvais/parking-p4" class="font-semibold text-primary underline hover:no-underline">P4</NuxtLink>
        ont le même prix de base ; leur prix exact change selon la réservation.
      </p>
    </section>

    <section class="mt-10 rounded-2xl border border-border bg-surface p-6" aria-labelledby="calc-hypotheses">
      <h2 id="calc-hypotheses" class="text-lg font-bold text-foreground">
        Hypothèses de calcul transparentes (vérifiées le {{ verifiedFr }})
      </h2>
      <div class="mt-4 grid gap-4 text-sm text-muted md:grid-cols-2">
        <div class="rounded-xl border border-border bg-background p-4">
          <h3 class="font-bold text-foreground">Grilles officielles &amp; Aérobus</h3>
          <ul class="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed">
            <li>
              <strong>Aérobus A/R en ligne</strong> : 26,70 € / adulte et 16,60 € / enfant (4–11 ans) sur
              la ligne A04 (Paris La Villette, 30 av. Corentin-Cariou) ; 29,90 € et 19,90 € sur la ligne
              A01 (Paris Porte Maillot, bd Pershing) ; gratuit de 0 à 3 ans. Sélectionnez votre ligne
              dans le simulateur (lignes A02, A03 et A05 fermées ou suspendues au {{ verifiedFr }}).
            </li>
            <li>
              <strong>Parkings officiels P3 et P4, en ligne</strong> : {{ formatEur(p4.day1) }} (1 j), {{ formatEur(p4.days2) }} (2 j),
              puis +{{ formatEur(p4.extraDay3to7) }}/j jusqu’à {{ formatEur(calculateOfficialParkingPrice(p4, 7)) }} pour 7 jours ; {{ formatEur(p4.day8) }} pour 8 jours, puis +{{ formatEur(p4.extraDayAfter8) }}/j.
              Prix de base relevés le {{ formatDateFr(p4.verifiedAt) }}, variables selon les dates.
            </li>
          </ul>
        </div>

        <div class="rounded-xl border border-border bg-background p-4">
          <h3 class="font-bold text-foreground">Parkings privés &amp; trajet voiture</h3>
          <ul class="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed">
            <li>
              <strong>Parking privé avec navette (estimation)</strong> : base {{ formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 3)) }} jusqu’à 3 jours,
              {{ formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7)) }} pour 7 jours, puis +{{ formatEur(bva.privateParkingEstimate.extraDayPrice) }}/jour supplémentaire (hors pics saisonniers).
              Médiane arrondie de 4 parkings, relevée le {{ formatDateFr(bva.privateParkingEstimate.verifiedAt) }}.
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
