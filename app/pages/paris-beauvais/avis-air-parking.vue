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
const a04 = bva.shuttles.find((s) => s.id === 'aerobus-a04')!

useAeroSeo({
  title: `Air Parking BVA Beauvais (${EDITORIAL_YEAR}) : Avis & Alternatives`,
  description:
    'Analyse et avis factuel sur Air Parking BVA Beauvais : critères clés à vérifier (navette, tarifs, clés) et alternatives officielles P4 et P3.',
  path: '/paris-beauvais/avis-air-parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Analyse factuelle Air Parking BVA Beauvais et alternatives',
  schemaType: 'article',
  dateModified: bva.lastVerified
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
    status: 'Parking privé avec service de navette à proximité de Paris-Beauvais (BVA)',
    verified: true
  },
  {
    criterion: 'Grille tarifaire selon dates',
    status: 'À vérifier — prix variable selon durée, période et disponibilités',
    verified: false
  },
  {
    criterion: 'Temps de transfert navette',
    status: 'À vérifier sur la fiche du prestataire au moment de la réservation',
    verified: false
  },
  {
    criterion: 'Remise ou conservation des clés',
    status: 'À vérifier (contrôler l’existence éventuelle d’une option dédiée)',
    verified: false
  },
  {
    criterion: 'Fonctionnement nocturne (vols dès 4h)',
    status: 'À vérifier (horaires d’accueil et éventuels frais de nuit)',
    verified: false
  },
  {
    criterion: 'Annulation et modification',
    status: 'À vérifier selon les conditions exactes de la plateforme de réservation',
    verified: false
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Air Parking BVA est-il un parking officiel de l’aéroport Paris-Beauvais ?',
    answer:
      'Non. Les parkings officiels situés dans l’enceinte de l’aéroport sont uniquement les parkings P1, P2, P3 et P4. Air Parking BVA est un opérateur privé tiers fonctionnant avec navette.'
  },
  {
    question: 'AeroMalin a-t-il testé Air Parking BVA sur place ?',
    answer:
      'Non. Conformément à notre charte éditoriale, nous ne simulons jamais de faux retour d’expérience personnel et n’inventons aucune note client. Nous listons les vérifications objectives à effectuer et comparons le budget avec les grilles officielles vérifiées.'
  },
  {
    question: 'Comment savoir si un parking privé vaut le coup face au P4 officiel ?',
    answer:
      'Comparez le devis exact obtenu pour vos dates avec le tarif officiel en ligne du P4 (barème de référence : 78,50 € pour 7 jours, 10 min à pied sans navette) et avec le coût de l’Aérobus (dès 26,70 € A/R par adulte) grâce à notre calculateur.'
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
        notre analyse factuelle des points à contrôler (navette, clés, tarifs) et les repères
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
        Aucune donnée inventée (ni note sur 5, ni nombre de places non sourcé, ni tarif figé) : les
        paramètres dépendant de vos dates ou susceptibles d’évoluer sont signalés « À vérifier ».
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
    </section>

    <!-- 2. Points de vigilance -->
    <section class="mt-10 rounded-2xl border border-border bg-surface p-6" aria-labelledby="air-vigilance-heading">
      <h2 id="air-vigilance-heading" class="text-xl font-bold text-foreground">
        2. Points de vigilance avant de réserver
      </h2>
      <ul class="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
        <li>
          <strong>Marge d’arrivée avant le vol :</strong> intégrez toujours le temps de contrôle du
          véhicule, le chargement des bagages et la rotation de la navette (en particulier en période
          de vacances scolaires ou sur un
          <NuxtLink to="/paris-beauvais/vol-matinal" class="font-semibold text-primary underline">
            vol tôt le matin
          </NuxtLink>).
        </li>
        <li>
          <strong>Conservation des clés :</strong> vérifiez avant paiement si le véhicule reste garé à
          son emplacement ou peut être déplacé par l’équipe (voir
          <NuxtLink to="/paris-beauvais/parking-sans-cles" class="font-semibold text-primary underline">
            parkings sans laisser ses clés
          </NuxtLink>).
        </li>
        <li>
          <strong>Prix total réel :</strong> comparez le tarif final (éventuels frais de dossier ou de
          nuit inclus) avec les parkings officiels P4/P3 sur les mêmes dates.
        </li>
        <li>
          <strong>Procédure retour :</strong> notez le point de rendez-vous exact de la navette aux
          terminaux T1/T2 et le numéro à appeler dès la récupération des bagages.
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
          <p class="text-xs font-semibold uppercase text-primary">Officiel P4 (réf.)</p>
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
