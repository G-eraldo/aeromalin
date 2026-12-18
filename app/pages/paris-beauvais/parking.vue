<script setup>
import { EDITORIAL_YEAR } from '~/config/site'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateLongFr,
  formatDuration,
  formatEur
} from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedLongFr = formatDateLongFr(bva.lastVerified)
const p1p2 = bva.officialParkings.find((p) => p.id === 'p1-p2')
const p3 = bva.officialParkings.find((p) => p.id === 'p3')
const p4 = bva.officialParkings.find((p) => p.id === 'p4')
const privateEstimate = (days) => formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, days))
const aerobus = bva.shuttles.find((s) => s.id === 'aerobus-a04')

useAeroSeo({
  title: `Parking aéroport Beauvais (${EDITORIAL_YEAR}) : prix et accès`,
  description:
    `Comparez les parkings pas chers à l’aéroport Paris-Beauvais : officiels P1–P4, privés avec navette et Aérobus. Tarifs relevés le ${verifiedLongFr}.`,
  path: '/paris-beauvais/parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Parking longue durée à l’aéroport Paris-Beauvais',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Comparatif Parkings', to: '/paris-beauvais/parking' }
]

const faqItems = [
  {
    question: `Quel est le parking le moins cher à l’aéroport de Paris-Beauvais en ${EDITORIAL_YEAR} ?`,
    answer:
      `Pour un séjour d’une semaine (7 jours), les parkings privés avec navette ressortent généralement autour de ${privateEstimate(7)} (estimation hors pics saisonniers), contre 78,50 € en barème de référence pour le parking officiel P4 et 111 € pour le P3. Pour un très court séjour de 1 à 2 jours, le P4 officiel (15 € pour 1 jour, 28,50 € pour 2 jours selon barème de référence) est souvent plus avantageux.`
  },
  {
    question: 'Le parking officiel P4 dispose-t-il d’une navette jusqu’aux terminaux ?',
    answer:
      'Non. Le parking officiel P4 est accessible uniquement à pied (environ 10 minutes de marche jusqu’au terminal T2), n’est pas couvert et fonctionne sur réservation en ligne obligatoire.'
  },
  {
    question: 'Vaut-il mieux prendre sa voiture ou l’Aérobus depuis Paris ?',
    answer:
      `Pour 1 voyageur seul sur 7 jours, l’Aérobus A/R en ligne coûte 26,70 € depuis La Villette et 29,90 € depuis Porte Maillot, soit nettement moins cher qu’un parking. Il reste généralement devant jusqu’à 3 adultes (80,10 € depuis La Villette), car le parking privé (~${privateEstimate(7)} estimés) s’ajoute au trajet en voiture (carburant ou électricité + 12 € de péage A/R). À 4 adultes, l’écart se joue à quelques euros. Utilisez notre simulateur ci-dessus pour estimer votre cas.`
  },
  {
    question: 'Peut-on garder ses clés dans tous les parkings autour de Beauvais ?',
    answer:
      'Vous gardez systématiquement vos clés sur les parkings officiels (P1, P2, P3, P4). Sur les parkings privés avec navette, la règle dépend de chaque opérateur : vérifiez toujours cette condition avant de réserver.'
  },
  {
    question: 'Existe-t-il un parking gratuit à l’aéroport de Beauvais ?',
    answer:
      'Non, il n’existe pas de parking longue durée gratuit sur l’enceinte de l’aéroport Paris-Beauvais. Des zones de dépose-minute existent uniquement pour déposer ou récupérer un passager sur une durée très courte (conditions et durée exactes à vérifier sur le site officiel de l’aéroport). Le stationnement dans les rues résidentielles de Tillé est fortement déconseillé en raison des restrictions locales et risques d’amende ou de mise en fourrière.'
  }
]
</script>

<template>
  <div>
    <AccessHero :width="840" :height="560" alt="Parking extérieur devant le terminal" image="card-parking.webp" :breadcrumbs="breadcrumbs" compact>
      Parking aéroport Beauvais : <br><span class="text-primary">prix et comparatif</span>
      <template #description>Comparez les prix des parkings accessibles à pied et des offres privées avec navette pour la durée de votre séjour.</template>
    </AccessHero>
    <div class="am-wrap">
      <ParkingComparisonTable />
      <h2 class="am-title mt-9 mb-4">Parking ou navette pour votre groupe ?</h2>
      <LazyAirportCalculator :airport="bva" placement="bva_parking_pillar" />
      <!-- Arbitrage factuel par scénario -->
      <section class="mt-12 grid gap-5 md:grid-cols-2" aria-labelledby="arbitrage-heading">
        <div class="md:col-span-2">
          <h2 id="arbitrage-heading" class="text-xl font-bold text-foreground sm:text-2xl">
            Quel parking pas cher réserver selon votre profil de voyage ?
          </h2>
        </div>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Séjour court (1 à 2 jours)</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Sur 1 ou 2 jours, le
            <NuxtLink to="/paris-beauvais/parking-p4" class="font-semibold text-primary underline hover:no-underline">
              parking officiel P4
            </NuxtLink>
            ({{ formatEur(p4.day1) }} pour 1 j / {{ formatEur(p4.days2) }} pour 2 j au barème de
            référence) passe devant l’estimation d’un parking privé ({{ privateEstimate(3) }} jusqu’à 3 j),
            tout en évitant l’attente d’une navette. Pour un accès immédiat face aux terminaux, P1/P2
            coûtent {{ formatEur(p1p2.day1) }} (1 j) et {{ formatEur(p1p2.days2) }} (2 j).
          </p>
        </article>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Semaine complète (7 à 14 jours)</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            À partir d’une semaine, comparez les parkings privés avec navette (~{{ privateEstimate(7) }}
            estimés pour 7 j, ~{{ privateEstimate(14) }} pour 14 j), le P4 officiel ({{ formatEur(calculateOfficialParkingPrice(p4, 7)) }}
            pour 7 j, {{ formatEur(calculateOfficialParkingPrice(p4, 14)) }} pour 14 j au barème de
            référence) et le P3 ({{ formatEur(calculateOfficialParkingPrice(p3, 7)) }} pour 7 j).
          </p>
          <div class="mt-4">
            <AffiliateCTA
              affiliate-key="looking4-bva"
              label="Comparer les parkings privés BVA"
              placement="bva_pillar_week_card"
              size="sm"
            />
          </div>
        </article>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Garder ses clés ou vol très tôt (4h)</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Si vous ne souhaitez pas confier vos clés, consultez notre guide dédié
            <NuxtLink to="/paris-beauvais/parking-sans-cles" class="font-semibold text-primary underline hover:no-underline">
              parkings sans laisser ses clés
            </NuxtLink>.
            Pour un départ au petit matin, vérifiez l’organisation sur
            <NuxtLink to="/paris-beauvais/vol-matinal" class="font-semibold text-primary underline hover:no-underline">
              arriver à Beauvais à 4h du matin
            </NuxtLink>.
          </p>
        </article>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Voiture vs Navette depuis Paris</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Depuis Paris, l’Aérobus A/R revient à {{ formatEur(aerobus.adultReturn) }} par adulte
            en ligne depuis La Villette, pour environ {{ formatDuration(aerobus.durationMin) }} de trajet. Retrouvez le match
            complet Aérobus A01, A04, Flibco, TER et VTC dans notre guide
            <NuxtLink to="/paris-beauvais/navette-paris" class="font-semibold text-primary underline hover:no-underline">
              Navette Paris – Beauvais
            </NuxtLink>.
          </p>
        </article>
      </section>

      <!-- Focus prestataires privés -->
      <section class="mt-10 rounded-2xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="private-reviews-heading">
        <h2 id="private-reviews-heading" class="text-lg font-bold text-foreground">
          Fiches factuelles de parkings privés autour de Beauvais
        </h2>
        <p class="mt-1 text-sm text-muted">
          Avant de réserver un parking privé, consultez nos fiches sans avis inventés ni notes
          artificielles, axées sur les critères à vérifier.
        </p>
        <div class="mt-4 grid gap-3 sm:grid-cols-2">
          <NuxtLink
            to="/paris-beauvais/avis-jt-parking"
            class="rounded-xl border border-border bg-background p-4 transition hover:border-primary-200"
          >
            <p class="text-sm font-bold text-primary">JT Parking Beauvais →</p>
            <p class="mt-1 text-xs text-muted">
              Fonctionnement, points de vigilance (clés, navette, horaires) et alternatives chiffrées.
            </p>
          </NuxtLink>
          <NuxtLink
            to="/paris-beauvais/avis-air-parking"
            class="rounded-xl border border-border bg-background p-4 transition hover:border-primary-200"
          >
            <p class="text-sm font-bold text-primary">Air Parking BVA Beauvais →</p>
            <p class="mt-1 text-xs text-muted">
              Critères clés à vérifier avant paiement et comparaison directe avec P4, P3 et Aérobus.
            </p>
          </NuxtLink>
        </div>
      </section>

      <FaqAccordion :title="`Questions fréquentes — Parkings Paris-Beauvais (${EDITORIAL_YEAR})`" :items="faqItems" />

      <SiloNavCard current-path="/paris-beauvais/parking" />
    </div>
  </div>
</template>
