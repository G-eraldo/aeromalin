<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import { calculateOfficialParkingPrice, formatDateFr, formatEur } from '~/utils/calculator'

const mrs = useMarseilleData()
const verifiedFr = formatDateFr(mrs.lastVerified)
const eco = mrs.officialParkings.find((p) => p.id === 'eco')!

useAeroSeo({
  title: `Parking Marseille sans laisser ses clés (${EDITORIAL_YEAR}) : Guide`,
  description:
    'Où garer sa voiture à l’aéroport Marseille-Provence sans laisser ses clés ? Officiels (P1 à Super Éco) garantis clés en poche vs parkings privés navette et voituriers.',
  path: '/marseille-provence/parking-sans-cles',
  image: '/images/og-parking.jpg',
  imageAlt: 'Stationnement sans remise de clés à l’aéroport Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Marseille-Provence', to: '/marseille-provence' },
  { label: 'Parkings', to: '/marseille-provence/parking' },
  { label: 'Parking sans laisser ses clés', to: '/marseille-provence/parking-sans-cles' }
]

const verdictPoints = [
  {
    label: 'Tous les officiels AMP',
    value: 'Clés conservées 100 %',
    detail: `P1, P3, P4, Éco (${formatEur(calculateOfficialParkingPrice(eco, 7))}/7j) et Super Éco : vous gardez toujours vos clés.`,
    badge: 'Garanti',
    highlight: true
  },
  {
    label: 'Privés avec navette',
    value: 'Selon opérateur',
    detail: 'Certains parkings de Marignane proposent l’option « garder ses clés » incluse ou en supplément.',
    badge: 'À vérifier'
  },
  {
    label: 'Services voituriers',
    value: 'Remise obligatoire',
    detail: 'Un voiturier récupère votre voiture au dépose-minute : remise des clés indispensable par définition.',
    badge: 'Clés confiées'
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Garde-t-on ses clés sur le parking Super Éco de Marseille-Provence ?',
    answer:
      'Oui. Sur l’ensemble des parkings officiels de l’aéroport Marseille-Provence (P1, P3, P4, P5, P6, P7, P8 et Super Éco), vous garez vous-même votre véhicule et repartez systématiquement avec vos clés.'
  },
  {
    question: 'Comment savoir si un parking privé à Marignane exige les clés ?',
    answer:
      'Sur les comparateurs comme ParkMundo ou Looking4, utilisez le filtre « Garder ses clés » et vérifiez la fiche détaillée de l’exploitant avant paiement : certains parkings imposent le dépôt des clés en haute saison pour optimiser leurs manœuvres, d’autres le facturent en option.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <div class="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
        <span>Sécurité véhicule • MRS</span>
        <span aria-hidden="true">•</span>
        <span>Relevé du {{ verifiedFr }}</span>
      </div>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Parking Aéroport Marseille-Provence sans laisser ses clés ({{ EDITORIAL_YEAR }})
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Vous ne souhaitez pas confier les clés de votre voiture pendant votre voyage ? Voici
        quelles options à l’aéroport Marseille-Provence vous garantissent de repartir clés en
        poche, et les points de contrôle à vérifier avant de réserver un parking privé.
      </p>
    </header>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Garder ses clés à Marseille-Provence (${EDITORIAL_YEAR})`"
        subtitle="Distinction claire entre officiels AMP, privés avec navette et voituriers."
        :verified-date="mrs.lastVerified"
        :points="verdictPoints"
      />
    </div>

    <section
      class="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      aria-labelledby="mrs-keyless-checklist"
    >
      <h2 id="mrs-keyless-checklist" class="text-xl font-bold text-foreground sm:text-2xl">
        Check-list avant de réserver un parking privé à Marignane
      </h2>
      <ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
        <li>• <strong>Mention explicite « clés conservées »</strong> sur la confirmation de réservation (et non uniquement dans un descriptif générique).</li>
        <li>• <strong>Supplément éventuel</strong> : certains exploitants facturent l’option « garder ses clés » en extra.</li>
        <li>• <strong>État des lieux</strong> : si vous optez finalement pour un voiturier ou un dépôt de clés, photographiez la carrosserie et le compteur kilométrique à la remise.</li>
        <li>• <strong>Alternative zéro doute</strong> : le parking officiel <strong>Super Éco</strong> (dès 6–7 €/j en ligne, 4 j min.) combine prix bas et conservation garantie des clés.</li>
      </ul>

      <div class="mt-6 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="official_mrs_parking"
          label="Voir les officiels AMP (100 % clés en poche)"
          airport="marseille-provence"
          placement="mrs_keyless_official"
          variant="outline"
          size="md"
        />
        <AffiliateCTA
          affiliate-key="parkmundo-mrs"
          label="Filtrer les privés « garder ses clés »"
          airport="marseille-provence"
          placement="mrs_keyless_private"
          variant="cta"
          size="md"
        />
      </div>
    </section>

    <div class="mt-10">
      <FaqAccordion
        title="Questions fréquentes — Remise des clés à Marseille-Provence"
        :items="faqItems"
      />
    </div>

    <section class="mt-12" aria-labelledby="mrs-keyless-related">
      <h2 id="mrs-keyless-related" class="text-lg font-bold text-foreground">
        Autres guides Marseille-Provence
      </h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SiloNavCard
          to="/marseille-provence/parking"
          badge="Comparatif"
          title="Tous les parkings MRS"
          description="Simulateur interactif et plan des zones officielles et privées."
        />
        <SiloNavCard
          to="/marseille-provence/parking-eco-super-eco"
          badge="Longue durée"
          title="Éco & Super Éco"
          description="Les parkings officiels les plus économiques clés en poche."
        />
        <SiloNavCard
          to="/marseille-provence/code-promo-cheque-parking"
          badge="Bons plans"
          title="Code promo & Chèque Parking"
          description="Conditions complètes du Super Éco et tolérance ±4 h."
        />
      </div>
    </section>
  </div>
</template>
