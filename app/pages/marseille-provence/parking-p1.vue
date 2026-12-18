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
const eco = mrs.officialParkings.find((p) => p.id === 'eco')!

useAeroSeo({
  title: `Parking P1 Aéroport Marseille-Provence (${EDITORIAL_YEAR}) : Tarif & Accès`,
  description:
    'Tout savoir sur le parking officiel P1 de Marseille-Provence : parking couvert au plus près des terminaux, barème 22 €/24h, accès à pied et alternatives moins chères.',
  path: '/marseille-provence/parking-p1',
  image: '/images/og-parking.jpg',
  imageAlt: 'Parking couvert P1 au plus près des terminaux de Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified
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
      'Oui, le P1 est le parking officiel couvert de proximité situé au plus près des terminaux. Il protège le véhicule du soleil et des intempéries et permet de rejoindre l’enregistrement à pied sans navette.'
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
        Le parking officiel <strong>P1</strong> est le stationnement couvert le plus proche des
        terminaux de Marseille-Provence. Voici son barème officiel vérifié, ses avantages concrets
        et à partir de quelle durée il devient nettement plus cher que les solutions Éco ou privées.
      </p>
    </header>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Parking officiel P1 Marseille (${EDITORIAL_YEAR})`"
        subtitle="Barème public publié sur marseille.aeroport.fr."
        :verified-date="mrs.lastVerified"
        :points="verdictPoints"
      />
    </div>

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
            <li>• Vous partez <strong>4 jours ou plus</strong> : le Super Éco officiel (dès 6–7 €/j) économise souvent plus de 90 € sur une semaine.</li>
            <li>• Vous cherchez le meilleur prix hors pics : un parking privé avec navette tourne autour de <strong>41–50 € / 7 j</strong>.</li>
            <li>• Vous voulez le confort au terminal pour moins cher que P1 : comparez aussi les services voituriers (~59–70 € / 7 j).</li>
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

    <section class="mt-12" aria-labelledby="mrs-p1-related">
      <h2 id="mrs-p1-related" class="text-lg font-bold text-foreground">
        Comparer avec les autres parkings MRS
      </h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SiloNavCard
          to="/marseille-provence/parking-eco-super-eco"
          badge="Longue durée"
          title="Éco (P5/P7/P8) & Super Éco"
          description="Divisez votre facture sur 4 à 14 jours avec les zones économiques."
        />
        <SiloNavCard
          to="/marseille-provence/code-promo-cheque-parking"
          badge="Bons plans"
          title="Code promo & Chèque Parking"
          description="Comment payer moins cher sur la boutique officielle AMP."
        />
        <SiloNavCard
          to="/marseille-provence/parking"
          badge="Simulateur"
          title="Comparatif complet MRS"
          description="Tous les parkings officiels et privés + Navette A1 dans le simulateur."
        />
      </div>
    </section>
  </div>
</template>
