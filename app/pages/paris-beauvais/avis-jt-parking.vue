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
const operator = bva.privateOperators.find((o) => o.id === 'jt-parking')!
const operatorVerifiedFr = formatDateFr(operator.verifiedAt)
const a04 = bva.shuttles.find((s) => s.id === 'aerobus-a04')!

useAeroSeo({
  title: `JT Parking Beauvais (${EDITORIAL_YEAR}) : Avis, Prix & Alternatives`,
  description:
    'JT Parking Beauvais : navette, clés, horaires, annulation et suppléments d’après les sources consultées, avec les alternatives chiffrées.',
  path: '/paris-beauvais/avis-jt-parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Analyse factuelle JT Parking Beauvais et alternatives',
  schemaType: 'article',
  dateModified: operator.verifiedAt
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Parkings', to: '/paris-beauvais/parking' },
  { label: 'JT Parking Beauvais', to: '/paris-beauvais/avis-jt-parking' }
]

const criteriaRows = [
  {
    criterion: 'Type de prestataire',
    status: 'Parking privé extérieur avec navette, au 10 rue de Nivillers à Bonlier, à environ 3 km de l’aéroport',
    verified: true
  },
  {
    criterion: 'Exemples de prix',
    status: `Prix affichés par ${operator.displayedPrices.source}, sans dates précises : ${formatEur(operator.displayedPrices.days3)} pour 3 jours, ${formatEur(operator.displayedPrices.days7)} pour 7 jours, ${formatEur(operator.displayedPrices.days15)} pour 15 jours. Le tarif final dépend de vos dates.`,
    verified: false
  },
  {
    criterion: 'Navette',
    status: '5 à 10 min de trajet selon l’opérateur. Dépose et reprise au parking P3 de l’aéroport. 3 passagers inclus, puis 5 € aller-retour par personne supplémentaire',
    verified: true
  },
  {
    criterion: 'Clés',
    status: 'À remettre au parking pendant le séjour, selon les conditions générales',
    verified: true
  },
  {
    criterion: 'Horaires',
    status: 'Navettes organisées selon votre vol, dès 4 h d’après les conditions générales : le numéro de vol est demandé à la réservation. L’accueil est affiché de 6 h à minuit',
    verified: true
  },
  {
    criterion: 'Annulation',
    status: 'En réservant en direct : aucun remboursement sans l’assurance annulation payante. Par un comparateur, ses propres conditions s’appliquent',
    verified: true
  },
  {
    criterion: 'Suppléments annoncés',
    status: '15 € pour un véhicule rallongé, 30 € pour un très grand véhicule ou un camping-car, 3 € pour un siège enfant, 5 € pour plus de 30 min de retard',
    verified: true
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Faut-il laisser ses clés chez JT Parking Beauvais ?',
    answer:
      'Oui, selon les conditions générales de l’opérateur : le client remet ses clés, conservées par le parking pendant le séjour. Pour garder vos clés, les parkings officiels P1 à P4 sont une alternative.'
  },
  {
    question: 'Peut-on annuler une réservation chez JT Parking ?',
    answer:
      'En réservant directement auprès de l’opérateur, l’annulation n’est remboursée que si vous avez pris l’assurance annulation, dont le coût reste dû. Si vous réservez par un comparateur, vérifiez ses propres conditions avant de payer.'
  },
  {
    question: 'Pourquoi AeroMalin n’affiche-t-il pas de note sur 5 pour JT Parking Beauvais ?',
    answer:
      'Par souci de transparence éditoriale, nous n’inventons ni ne recopions de notes figées qui évoluent chaque semaine selon les plateformes. Nous indiquons explicitement les critères factuels à contrôler directement avant paiement.'
  },
  {
    question: `Quel ordre de prix prévoir pour un parking privé autour de Beauvais en ${EDITORIAL_YEAR} ?`,
    answer:
      `Hors pics saisonniers, notre estimation pour les parkings privés avec navette autour de BVA est d’environ ${formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 3))} jusqu’à 3 jours et ${formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7))} pour 7 jours (+${formatEur(bva.privateParkingEstimate.extraDayPrice)}/jour au-delà). Le tarif exact de JT Parking dépend toutefois de vos dates précises.`
  },
  {
    question: 'Quelle est la meilleure alternative officielle si je ne veux pas de navette ?',
    answer:
      `Le parking officiel P4 (10 min à pied du T2, ${formatEur(calculateOfficialParkingPrice(p4, 7))} en général pour 7 jours, réservation en ligne obligatoire) et le P3 (moins de 4 min à pied, ${formatEur(calculateOfficialParkingPrice(p3, 7))} en ligne pour 7 jours) permettent de garder vos clés et de rejoindre le terminal à pied.`
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <span class="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border">
        Fiche analyse factuelle • Sans test sur place simulé
      </span>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        JT Parking Beauvais ({{ EDITORIAL_YEAR }}) : Avis, Fonctionnement et Alternatives
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Vous cherchez un avis objectif sur JT Parking près de l’aéroport Paris-Beauvais ? Retrouvez
        les conditions annoncées (navette, clés, horaires, annulation), les points à confirmer et les
        alternatives chiffrées vérifiées le {{ verifiedFr }}.
      </p>
      <div class="mt-4 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="looking4-bva"
          label="Vérifier disponibilités & tarifs privés"
          placement="bva_jt_hero_compare"
        />
        <NuxtLink
          to="/paris-beauvais/parking"
          class="inline-flex items-center rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary-200 hover:text-primary"
        >
          ← Comparatif complet parkings BVA
        </NuxtLink>
      </div>
    </header>

    <!-- 1. Caractéristiques vérifiées & éléments à vérifier -->
    <section class="mt-8" aria-labelledby="jt-facts-heading">
      <h2 id="jt-facts-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        1. Caractéristiques vérifiées et éléments à contrôler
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
              <th scope="col" class="px-4 py-3">État / Information</th>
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
    <section class="mt-10 rounded-2xl border border-border bg-surface p-6" aria-labelledby="jt-vigilance-heading">
      <h2 id="jt-vigilance-heading" class="text-xl font-bold text-foreground">
        2. Points de vigilance avant de valider votre réservation
      </h2>
      <ul class="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
        <li>
          <strong>Clés :</strong> elles sont à remettre à l’équipe. Si vous préférez les garder, consultez notre guide des
          <NuxtLink to="/paris-beauvais/parking-sans-cles" class="font-semibold text-primary underline">
            parkings sans laisser ses clés
          </NuxtLink>.
        </li>
        <li>
          <strong>Vol matinal ou retour tardif :</strong> indiquez bien votre numéro de vol, qui sert à organiser la navette. Pour un <NuxtLink to="/paris-beauvais/vol-matinal" class="font-semibold text-primary underline">
            vol tôt le matin
          </NuxtLink>
          ou une arrivée après minuit, faites confirmer l’heure de prise en charge.
        </li>
        <li>
          <strong>Annulation :</strong> en direct, la réservation est ferme sans l’assurance annulation. Comparez avec les
          conditions du comparateur avant de choisir où réserver.
        </li>
        <li>
          <strong>Retour anticipé :</strong> l’opérateur demande d’être prévenu au moins 48 h à l’avance, sous peine de frais.
        </li>
        <li>
          <strong>Responsabilité :</strong> les conditions générales écartent la responsabilité du parking en cas de vol ou de
          dégradation. Photographiez votre voiture au dépôt et vérifiez votre assurance.
        </li>
      </ul>
    </section>

    <!-- 3. Alternatives comparées -->
    <section class="mt-10" aria-labelledby="jt-alternatives-heading">
      <h2 id="jt-alternatives-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        3. Alternatives comparées à Paris-Beauvais (repères 7 jours vérifiés le {{ verifiedFr }})
      </h2>

      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-2xl border border-savings-200 bg-savings-50/40 p-4">
          <p class="text-xs font-semibold uppercase text-savings-dark">Estimation privés BVA</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            ~{{ formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7)) }}
          </p>
          <p class="mt-1 text-xs text-muted">Estimation 7 jours (navette incluse, hors pics).</p>
        </div>

        <div class="rounded-2xl border border-border bg-background p-4">
          <p class="text-xs font-semibold uppercase text-primary">Officiel P4 (en ligne)</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            {{ formatEur(calculateOfficialParkingPrice(p4, 7)) }}
          </p>
          <p class="mt-1 text-xs text-muted">10 min à pied, sans navette, clés conservées.</p>
          <NuxtLink to="/paris-beauvais/parking-p4" class="mt-2 inline-block text-xs font-semibold text-primary underline">
            Guide P4 →
          </NuxtLink>
        </div>

        <div class="rounded-2xl border border-border bg-background p-4">
          <p class="text-xs font-semibold uppercase text-primary">Officiel P3 (publié)</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            {{ formatEur(calculateOfficialParkingPrice(p3, 7)) }}
          </p>
          <p class="mt-1 text-xs text-muted">Moins de 4 min à pied du T2, sans navette.</p>
        </div>

        <div class="rounded-2xl border border-border bg-background p-4">
          <p class="text-xs font-semibold uppercase text-primary">Aérobus A/R adulte</p>
          <p class="mt-1 text-2xl font-extrabold text-foreground">
            {{ formatEur(a04.adultReturn ?? 26.7) }}
          </p>
          <p class="mt-1 text-xs text-muted">Par adulte en ligne depuis La Villette (53,40 € pour 2 adultes).</p>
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
          Estimer votre budget dans le calculateur
        </NuxtLink>
        <NuxtLink
          to="/paris-beauvais/avis-air-parking"
          class="text-sm font-semibold text-primary underline hover:no-underline"
        >
          Voir aussi : Fiche Air Parking BVA Beauvais →
        </NuxtLink>
      </div>
    </section>

    <div class="mt-8">
      <AffiliateDisclosure />
    </div>

    <FaqAccordion title="Questions fréquentes — JT Parking Beauvais" :items="faqItems" />

    <SiloNavCard current-path="/paris-beauvais/avis-jt-parking" />
  </div>
</template>
