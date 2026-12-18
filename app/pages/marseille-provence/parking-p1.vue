<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateFr,
  formatEur
} from '~/utils/calculator'

const mrs = useMarseilleData()
const verifiedFr = formatDateFr(mrs.lastVerified)
const p1 = mrs.officialParkings.find((p) => p.id === 'p1')!
const p4 = mrs.officialParkings.find((p) => p.id === 'p4')!
const eco = mrs.officialParkings.find((p) => p.id === 'eco')!

const parkingComparison = [
  ['P1', '1 min', '5 min', '2,10 m', formatEur(p1.day1)],
  ['P4', '3 min', '2 min', '2,10 m', formatEur(p4.day1)],
  ['P6', '2 min', '8 min', '2,20 m', formatEur(p4.day1)]
]

useAeroSeo({
  title: `Parking P1 Aéroport Marseille-Provence (${EDITORIAL_YEAR}) : Tarif & Accès`,
  description:
    'Parking P1 à Marseille-Provence à 1 min du T1 et 5 min du T2. Hauteur limite de 2,10 m, tarifs sur place et comparaison avec le P4 et le P6.',
  path: '/marseille-provence/parking-p1',
  image: '/images/og-parking.jpg',
  imageAlt: 'Parking couvert P1 au plus près des terminaux de Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified,
  noindex: true
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Marseille-Provence', to: '/marseille-provence' },
  { label: 'Parkings', to: '/marseille-provence/parking' },
  { label: 'Parking officiel P1', to: '/marseille-provence/parking-p1' }
]

const verdictPoints = [
  {
    label: 'Tarif 24h / 3 jours',
    value: `${formatEur(p1.day1)} / ${formatEur(calculateOfficialParkingPrice(p1, 3))}`,
    detail: 'Barème public sur place : 7,50 € (0–15 min), puis 0,20 €/15 min jusqu’à 12h, 22 € / 24h.',
    badge: 'Grille publiée'
  },
  {
    label: 'Tarif 7 jours (P1)',
    value: formatEur(calculateOfficialParkingPrice(p1, 7)),
    detail: `Contre ${formatEur(calculateOfficialParkingPrice(eco, 7))} sur Éco P5/P7 et ~${formatEur(calculatePrivateParkingEstimate(mrs.privateParkingEstimate, 7))} en privé.`,
    badge: 'Confort max'
  },
  {
    label: 'Atout principal',
    value: 'Couvert & à pied',
    detail: 'Au plus près des terminaux, sans navette et vous conservez vos clés.',
    badge: 'Proximité',
    highlight: true
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Le parking P1 de l’aéroport Marseille-Provence est-il couvert ?',
    answer:
      'Oui, le P1 est un parking officiel couvert de proximité situé au contact du Terminal 1 (les parkings P4 et P6 proposent également des places couvertes à 20,50 €/24h). Il protège le véhicule du soleil et des intempéries et permet de rejoindre l’enregistrement à pied sans navette.'
  },
  {
    question: 'Combien coûte le parking P1 à Marseille-Provence pour 1 semaine ?',
    answer:
      `Au barème public publié sur place (22 € par tranche de 24 h), 7 jours au P1 reviennent à ${formatEur(calculateOfficialParkingPrice(p1, 7))}. Pour une semaine de vacances, le Super Éco en ligne ou un parking privé avec navette divise généralement la facture par deux ou trois.`
  },
  {
    question: 'Quand le P1 reste-t-il le meilleur choix ?',
    answer:
      'Le P1 est particulièrement adapté aux déplacements professionnels de 1 à 2 jours, aux vols très matinaux où chaque minute compte, ou lorsque vous voyagez avec des enfants en bas âge / bagages lourds et souhaitez un accès couvert direct.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <div class="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
        <span>Parking officiel couvert • MRS</span>
        <span aria-hidden="true">•</span>
        <span>Relevé du {{ verifiedFr }}</span>
      </div>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Parking P1 Aéroport Marseille-Provence ({{ EDITORIAL_YEAR }}) : Tarifs, Accès &amp; Alternatives
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Le <strong>P1 couvert</strong> se trouve devant les départs du Terminal 1, à une minute
        à pied. Pour un vol au Terminal 2, comptez cinq minutes depuis le P1 ou deux depuis
        le P4, qui coûte {{ formatEur(p1.day1 - p4.day1) }} de moins par jour au tarif sur place.
      </p>
    </header>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Parking officiel P1 Marseille (${EDITORIAL_YEAR})`"
        note="Barème public publié sur marseille.aeroport.fr."
        :verified-at="verifiedFr"
        :points="verdictPoints"
      />
    </div>

    <section class="mt-10" aria-labelledby="p1-access">
      <h2 id="p1-access" class="text-xl font-bold text-foreground sm:text-2xl">
        P1, P4 ou P6 selon votre terminal et la hauteur du véhicule
      </h2>
      <div class="mt-4 overflow-x-auto rounded-xl border border-border">
        <table class="w-full text-left text-sm">
          <caption class="sr-only">Temps à pied, hauteur maximale et tarif sur place pour 24 heures</caption>
          <thead class="bg-surface">
            <tr>
              <th scope="col" class="p-3">Parking</th>
              <th scope="col" class="p-3">T1</th>
              <th scope="col" class="p-3">T2</th>
              <th scope="col" class="p-3">Hauteur maxi</th>
              <th scope="col" class="p-3">24 h</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="row in parkingComparison" :key="row[0]">
              <th scope="row" class="p-3">{{ row[0] }}</th>
              <td v-for="(value, index) in row.slice(1)" :key="index" class="whitespace-nowrap p-3">{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-muted">
        <p>
          Avec un coffre de toit, mesurez la hauteur totale avant de réserver. À 2,15 m,
          seul le P6 convient parmi ces trois parkings. Il est en grande partie couvert.
          Consultez les
          <a class="text-primary underline" href="https://aide.marseille.aeroport.fr/hc/fr/articles/360000459632-Quelles-sont-les-restrictions-de-hauteur-dans-les-parkings-de-l-a%C3%A9roport">limites de hauteur de l’aéroport</a>.
        </p>
        <p>
          <strong>En arrivant en voiture</strong>, suivez les panneaux P1 côté départs du T1.
          Repérez l’entrée sur le
          <a class="text-primary underline" href="https://www.marseille.aeroport.fr/parkings-et-acces/plans/parkings">plan officiel des parkings</a>.
          Si vous avez réservé, vérifiez la plaque saisie et gardez le QR code imprimé à portée
          de main au cas où la lecture automatique échouerait.
        </p>
        <p>
          <strong>Au retour</strong>, la réservation P1 permet de sortir jusqu’à deux heures
          après l’horaire prévu. Au-delà, un supplément peut s’appliquer. Toute sortie est définitive.
          Retrouvez les temps de marche et les conditions sur la
          <a class="text-primary underline" href="https://store.marseille.aeroport.fr/fr_FR/reservation/parking/stationnement/">fiche officielle des parkings</a>
          et les <a class="text-primary underline" :href="mrs.officialParkingSourceUrl">tarifs sur place</a>.
        </p>
      </div>
    </section>

    <section
      class="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      aria-labelledby="p1-arbitrage"
    >
      <h2 id="p1-arbitrage" class="text-xl font-bold text-foreground sm:text-2xl">
        P1 ou alternative moins chère : comment arbitrer ?
      </h2>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <div class="rounded-xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-foreground">Choisir le P1 si…</h3>
          <ul class="mt-2.5 space-y-2 text-sm text-muted">
            <li>• Vous partez <strong>1 à 2 jours</strong> (déplacement pro, aller-retour rapide).</li>
            <li>• Vous voulez un <strong>parking couvert</strong> au pied du terminal sans navette.</li>
            <li>• Vous tenez à garder vos clés et sortir immédiatement à l’atterrissage.</li>
          </ul>
        </div>
        <div class="rounded-xl border border-savings-200 bg-savings-50/40 p-5">
          <h3 class="text-base font-bold text-foreground">Regarder ailleurs si…</h3>
          <ul class="mt-2.5 space-y-2 text-sm text-muted">
            <li>• Vous partez <strong>4 jours ou plus</strong> : le Super Éco officiel (dès 7 €/j) économise souvent plus de 90 € sur une semaine.</li>
            <li>• Vous cherchez le meilleur prix hors pics : un parking privé avec navette tourne autour de <strong>41–50 € / 7 j</strong>.</li>
            <li>• Vous préférez déposer la voiture au terminal et confier vos clés à un voiturier. Demandez un devis pour vos horaires.</li>
          </ul>
        </div>
      </div>

      <div class="mt-6 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="official_mrs_parking"
          label="Réserver le P1 sur le site officiel AMP"
          airport="marseille-provence"
          placement="mrs_p1_official"
          variant="outline"
          size="md"
        />
        <AffiliateCTA
          affiliate-key="parkmundo-mrs"
          label="Comparer les alternatives moins chères"
          airport="marseille-provence"
          placement="mrs_p1_private"
          variant="cta"
          size="md"
        />
      </div>
    </section>

    <div class="mt-10">
      <FaqAccordion
        title="Questions fréquentes — Parking P1 Marseille-Provence"
        :items="faqItems"
      />
    </div>

    <SiloNavCard
      current-path="/marseille-provence/parking-p1"
      airport="marseille-provence"
    />
  </div>
</template>
