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
const operator = bva.privateOperators.find((o) => o.id === 'air-parking')!
const operatorVerifiedFr = formatDateFr(operator.verifiedAt)
const a04 = bva.shuttles.find((s) => s.id === 'aerobus-a04')!

useAeroSeo({
  title: `Air Parking BVA Beauvais (${EDITORIAL_YEAR}) : Avis & Alternatives`,
  description:
    'Air Parking BVA Beauvais : navette, clés, horaires, prix et suppléments d’après les sources consultées, comparés aux parkings P3 et P4.',
  path: '/paris-beauvais/avis-air-parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Analyse factuelle Air Parking BVA Beauvais et alternatives',
  schemaType: 'article',
  dateModified: operator.verifiedAt
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Parkings', to: '/paris-beauvais/parking' },
  { label: 'Air Parking BVA', to: '/paris-beauvais/avis-air-parking' }
]

const criteriaRows = [
  {
    criterion: 'Positionnement',
    status: 'Parking privé avec navette, au 21 rue de Tillé à Beauvais, à 2,5 km de l’aéroport selon l’opérateur. Places extérieures ou couvertes',
    verified: true
  },
  {
    criterion: 'Exemples de prix',
    status: `En direct, du ${operator.directQuote!.period} : ${formatEur(operator.directQuote!.days7)} pour 7 jours de 9 h à 9 h en extérieur, payables en ligne ou sur place. Prix affichés par ${operator.displayedPrices.source}, sans dates précises : ${formatEur(operator.displayedPrices.days3)} pour 3 jours, ${formatEur(operator.displayedPrices.days7)} pour 7 jours, ${formatEur(operator.displayedPrices.days15)} pour 15 jours. Sur ${operator.datedQuote!.source}, du ${operator.datedQuote!.period} : ${formatEur(operator.datedQuote!.outdoor)} en extérieur, ${formatEur(operator.datedQuote!.covered)} en couvert. Le tarif final dépend de vos dates.`,
    verified: false
  },
  {
    criterion: 'Navette',
    status: 'Environ 5 min de trajet. Gratuite pour le conducteur, puis 2 € par passager supplémentaire. Au retour, appelez depuis la dépose-minute : l’opérateur annonce 10 à 15 min maximum',
    verified: true
  },
  {
    criterion: 'Clés',
    status: 'À confier à l’accueil selon TravelCar et Parkos. ParkMundo indique qu’on peut les garder en place couverte : à confirmer',
    verified: false
  },
  {
    criterion: 'Horaires',
    status: 'Parkos indique une ouverture de 0 h à 23 h 45, TravelCar de 4 h à 23 h 30 : à confirmer pour un vol très matinal ou un retour tardif',
    verified: false
  },
  {
    criterion: 'Annulation et modification',
    status: 'Conditions différentes selon l’endroit où vous réservez : à lire avant de payer',
    verified: false
  },
  {
    criterion: 'Suppléments annoncés',
    status: '50 € pour un véhicule hors gabarit, 70 € au-delà de 3,5 tonnes',
    verified: true
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Faut-il laisser ses clés chez Air Parking BVA ?',
    answer:
      'Le plus souvent, oui : TravelCar et Parkos indiquent une remise des clés à l’accueil. ParkMundo mentionne au contraire des clés conservées pour la place couverte. Faites confirmer ce point avant de payer.'
  },
  {
    question: 'La navette d’Air Parking BVA est-elle gratuite ?',
    answer:
      'Elle est annoncée gratuite pour le conducteur seulement. Comptez 2 € par passager supplémentaire.'
  },
  {
    question: 'Air Parking BVA est-il un parking officiel de l’aéroport Paris-Beauvais ?',
    answer:
      'Non. Les parkings officiels situés dans l’enceinte de l’aéroport sont uniquement les parkings P1, P2, P3 et P4. Air Parking BVA est un opérateur privé tiers fonctionnant avec navette.'
  },
  {
    question: 'AeroMalin a-t-il testé Air Parking BVA sur place ?',
    answer:
      'Non. Conformément à notre charte éditoriale, nous ne simulons jamais de faux retour d’expérience personnel et n’inventons aucune note client. Nous présentons les conditions annoncées, avec leurs sources, et comparons le budget avec les grilles officielles vérifiées.'
  },
  {
    question: 'Comment savoir si un parking privé vaut le coup face au P4 officiel ?',
    answer:
      `Comparez le devis exact obtenu pour vos dates avec le tarif officiel en ligne du P4 (${formatEur(calculateOfficialParkingPrice(p4, 7))} en général pour 7 jours, 10 min à pied sans navette) et avec le coût de l’Aérobus (dès ${formatEur(a04.adultReturn ?? 26.7)} A/R par adulte) grâce à notre calculateur.`
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <span class="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border">
        Fiche analyse factuelle • Données transparentes
      </span>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Air Parking BVA Beauvais ({{ EDITORIAL_YEAR }}) : Avis, Fonctionnement et Alternatives
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Vous cherchez un avis fiable sur Air Parking BVA avant de réserver à Paris-Beauvais ? Voici
        les conditions annoncées (navette, clés, horaires, prix), les points à confirmer et les repères
        officiels vérifiés le {{ verifiedFr }} pour comparer sereinement.
      </p>
      <div class="mt-4 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="looking4-bva"
          label="Comparer les offres de parkings privés BVA"
          placement="bva_airparking_hero_compare"
        />
        <NuxtLink
          to="/paris-beauvais/parking"
          class="inline-flex items-center rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary-200 hover:text-primary"
        >
          ← Comparatif complet parkings BVA
        </NuxtLink>
      </div>
    </header>

    <!-- 1. Caractéristiques vérifiées -->
    <section class="mt-8" aria-labelledby="air-facts-heading">
      <h2 id="air-facts-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        1. Caractéristiques vérifiées et critères à contrôler
      </h2>
      <p class="mt-1 text-sm text-muted">
        Nous n’avons pas testé ce parking. Ces informations viennent de l’opérateur et de comparateurs,
        consultés le {{ operatorVerifiedFr }}. Les points marqués « À vérifier » restent incertains ou dépendent de vos dates.
      </p>

      <div class="mt-4 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface text-xs font-bold uppercase tracking-wider text-muted">
              <th scope="col" class="px-4 py-3">Critère</th>
              <th scope="col" class="px-4 py-3">Statut / Vérification recommandée</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="row in criteriaRows" :key="row.criterion">
              <td class="px-4 py-3.5 font-semibold text-foreground">{{ row.criterion }}</td>
              <td class="px-4 py-3.5">
                <span
                  v-if="!row.verified"
                  class="mr-2 inline-block rounded-full bg-cta-100 px-2 py-0.5 text-[11px] font-semibold text-cta-text"
                >
                  À vérifier
                </span>
                <span class="text-muted">{{ row.status }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-3 text-xs text-muted">
        Sources consultées le {{ operatorVerifiedFr }} :
        <template v-for="(source, index) in operator.sources" :key="source.url">
          {{ index ? ' · ' : '' }}<a :href="source.url" target="_blank" rel="nofollow noopener noreferrer" class="underline hover:text-primary">{{ source.label }}</a>
        </template>
      </p>
    </section>

    <!-- 2. Points de vigilance -->
    <section class="mt-10 rounded-2xl border border-border bg-surface p-6" aria-labelledby="air-vigilance-heading">
      <h2 id="air-vigilance-heading" class="text-xl font-bold text-foreground">
        2. Points de vigilance avant de réserver
      </h2>
      <ul class="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
        <li>
          <strong>Heure d’arrivée :</strong> TravelCar recommande d’arriver au parking au moins 2 h avant la fin de
          l’enregistrement. Prévoyez plus large pour un
          <NuxtLink to="/paris-beauvais/vol-matinal" class="font-semibold text-primary underline">
            vol tôt le matin
          </NuxtLink>.
        </li>
        <li>
          <strong>Réservation imprimée :</strong> TravelCar demande de présenter la réservation sur papier.
        </li>
        <li>
          <strong>Clés :</strong> les sources ne disent pas toutes la même chose. Si vous voulez les garder, voyez aussi les
          <NuxtLink to="/paris-beauvais/parking-sans-cles" class="font-semibold text-primary underline">
            parkings sans laisser ses clés
          </NuxtLink>.
        </li>
        <li>
          <strong>Prix total réel :</strong> ajoutez 2 € par passager en plus du conducteur, puis comparez avec le P3 et le P4
          aux mêmes dates.
        </li>
        <li>
          <strong>Procédure retour :</strong> récupérez vos bagages, rejoignez la dépose-minute, puis appelez le numéro
          indiqué sur votre reçu.
        </li>
      </ul>
    </section>

    <!-- 3. Alternatives comparées -->
    <section class="mt-10" aria-labelledby="air-alternatives-heading">
      <h2 id="air-alternatives-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        3. Alternatives comparées à Paris-Beauvais (repères 7 jours vérifiés le {{ verifiedFr }})
      </h2>

      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-2xl border border-savings-200 bg-savings-50/40 p-4">
          <p class="text-xs font-semibold uppercase text-savings-dark">Privés navette (est.)</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            ~{{ formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7)) }}
          </p>
          <p class="mt-1 text-xs text-muted">Estimation 7 jours (base {{ formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 3)) }} / 3 j).</p>
        </div>

        <div class="rounded-2xl border border-border bg-background p-4">
          <p class="text-xs font-semibold uppercase text-primary">Officiel P4 (en ligne)</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            {{ formatEur(calculateOfficialParkingPrice(p4, 7)) }}
          </p>
          <p class="mt-1 text-xs text-muted">10 min à pied, réservation en ligne, sans navette.</p>
          <NuxtLink to="/paris-beauvais/parking-p4" class="mt-2 inline-block text-xs font-semibold text-primary underline">
            Guide P4 →
          </NuxtLink>
        </div>

        <div class="rounded-2xl border border-border bg-background p-4">
          <p class="text-xs font-semibold uppercase text-primary">Officiel P3 (publié)</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            {{ formatEur(calculateOfficialParkingPrice(p3, 7)) }}
          </p>
          <p class="mt-1 text-xs text-muted">Moins de 4 min à pied du T2, clés conservées.</p>
        </div>

        <div class="rounded-2xl border border-border bg-background p-4">
          <p class="text-xs font-semibold uppercase text-primary">Aérobus A/R adulte</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            {{ formatEur(a04.adultReturn ?? 26.7) }}
          </p>
          <p class="mt-1 text-xs text-muted">Par adulte en ligne depuis La Villette (29,90 € depuis Porte Maillot).</p>
          <NuxtLink to="/paris-beauvais/navette-paris" class="mt-2 inline-block text-xs font-semibold text-primary underline">
            Guide navettes →
          </NuxtLink>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap items-center gap-3">
        <NuxtLink
          to="/paris-beauvais/parking#calculateur"
          class="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
        >
          Lancer une simulation personnalisée
        </NuxtLink>
        <NuxtLink
          to="/paris-beauvais/avis-jt-parking"
          class="text-sm font-semibold text-primary underline hover:no-underline"
        >
          Voir aussi : Fiche JT Parking Beauvais →
        </NuxtLink>
      </div>
    </section>

    <div class="mt-8">
      <AffiliateDisclosure />
    </div>

    <FaqAccordion title="Questions fréquentes — Air Parking BVA Beauvais" :items="faqItems" />

    <SiloNavCard current-path="/paris-beauvais/avis-air-parking" />
  </div>
</template>
