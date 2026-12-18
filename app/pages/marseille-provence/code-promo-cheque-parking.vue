<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import { formatDateFr } from '~/utils/calculator'

const mrs = useMarseilleData()
const verifiedFr = formatDateFr(mrs.lastVerified)

useAeroSeo({
  title: `Code promo parking aéroport Marseille (${EDITORIAL_YEAR}) et Super Éco`,
  description:
    'Comment vérifier un code promo parking à Marseille-Provence et comparer le prix final avec le Super Éco, ancien Chèque Parking, dès 4 jours.',
  path: '/marseille-provence/code-promo-cheque-parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Bons plans, code promo et Chèque Parking Super Éco à Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified,
  noindex: true
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Marseille-Provence', to: '/marseille-provence' },
  { label: 'Parkings', to: '/marseille-provence/parking' },
  { label: 'Code promo & Chèque Parking', to: '/marseille-provence/code-promo-cheque-parking' }
]

const verdictPoints = [
  {
    label: 'Chèque Parking = Super Éco',
    value: 'Dès 7 €/j',
    detail: 'Rebaptisé Super Éco sur la boutique AMP • 4 j min., 8–10 min à pied sans navette.',
    badge: 'Officiel',
    highlight: true
  },
  {
    label: 'Tolérance retard vol',
    value: '± 4 heures',
    detail: 'Entrée possible 4 h avant et sortie jusqu’à 4 h après l’horaire réservé sans surcoût.',
    badge: 'Inclus'
  },
  {
    label: 'Annulation / Modif.',
    value: 'Jusqu’à 24 h avant',
    detail: 'Sans frais sur les réservations de la boutique officielle AMP (vérifier conditions à l’achat).',
    badge: 'Souple'
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Le Chèque Parking de l’aéroport Marseille-Provence existe-t-il encore ?',
    answer:
      'L’offre existe toujours mais elle a été officiellement rebaptisée « Parking Super Éco ». Elle fonctionne uniquement sur réservation en ligne par carte bancaire sur la boutique officielle AMP (les chèques papier et chèques-vacances ne sont pas acceptés en ligne).'
  },
  {
    question: 'Existe-t-il de vrais codes promo pour le parking de l’aéroport de Marseille ?',
    answer:
      'Si vous avez reçu un code, vérifiez les dates de réservation et de stationnement, le parking éligible et la durée minimale. Comparez le total avant et après saisie du code, avant de payer.'
  },
  {
    question: 'Comment accéder au parking après avoir réservé un Super Éco ?',
    answer:
      'L’accès s’effectue par lecture automatique de la plaque d’immatriculation (à renseigner impérativement sans erreur lors de la commande) ou via le QR code reçu par e-mail. Même si le parking affiche complet à l’entrée, votre place réservée est garantie.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <div class="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">
        <span>Réductions parking • MRS</span>
        <span aria-hidden="true">•</span>
        <span>Relevé du {{ verifiedFr }}</span>
      </div>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Code promo parking à l’aéroport Marseille-Provence et Chèque Parking ({{ EDITORIAL_YEAR }})
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        <strong>Au {{ verifiedFr }}, nous n’avons trouvé aucun code public sur la
          <a class="text-primary underline" href="https://store.marseille.aeroport.fr/fr_FR/reservation/parking/stationnement/">page de réservation de l’aéroport</a>.</strong>
        Le Chèque Parking désigne l’ancienne offre devenue Super Éco. Vous pouvez réserver
        ce parking dès quatre jours sans saisir de coupon.
      </p>
    </header>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Chèque Parking & remises Marseille (${EDITORIAL_YEAR})`"
        note="Conditions officielles vérifiées sur marseille.aeroport.fr."
        :verified-at="verifiedFr"
        :points="verdictPoints"
      />
    </div>

    <section
      class="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      aria-labelledby="mrs-promo-levers"
    >
      <h2 id="mrs-promo-levers" class="text-xl font-bold text-foreground sm:text-2xl">
        Comment vérifier que la remise vaut le coup
      </h2>
      <div class="mt-5 grid gap-4 md:grid-cols-3">
        <div class="rounded-xl border border-border bg-background p-5">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Levier 1</p>
          <h3 class="mt-1 text-base font-bold text-foreground">Réserver le Super Éco tôt</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Relevez le montant du
            <NuxtLink class="text-primary underline" to="/marseille-provence/parking-eco-super-eco">Super Éco</NuxtLink>
            pour vos horaires exacts. Le prix affiché à partir de 7 €/jour varie selon les dates.
          </p>
        </div>

        <div class="rounded-xl border border-border bg-background p-5">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Levier 2</p>
          <h3 class="mt-1 text-base font-bold text-foreground">Vérifier le prix après remise</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Exemple fictif pour un même séjour. Une remise de 10 % sur 80 € ramène le prix à
            72 €. Si le Super Éco est proposé à 65 €, vous économisez encore 7 € en le choisissant.
          </p>
        </div>

        <div class="rounded-xl border border-savings-200 bg-savings-50/40 p-5">
          <p class="text-xs font-bold uppercase tracking-wide text-savings-dark">Levier 3</p>
          <h3 class="mt-1 text-base font-bold text-foreground">Comparer les privés avec navette</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Pour moins de quatre jours, comparez le P3 et les parkings privés. Ajoutez au devis
            les éventuels frais de nuit ou de passager supplémentaire avant de choisir.
          </p>
        </div>
      </div>

      <div class="mt-6 flex flex-wrap gap-3">
        <AffiliateCTA
          affiliate-key="official_mrs_parking"
          label="Vérifier le tarif Super Éco sur AMP"
          airport="marseille-provence"
          placement="mrs_promo_official"
          variant="outline"
          size="md"
        />
        <AffiliateCTA
          affiliate-key="parkmundo-mrs"
          label="Comparer les privés sur ParkMundo"
          airport="marseille-provence"
          placement="mrs_promo_private"
          variant="cta"
          size="md"
        />
      </div>
    </section>

    <div class="mt-10">
      <FaqAccordion
        title="Questions fréquentes — Code promo & Chèque Parking MRS"
        :items="faqItems"
      />
    </div>

    <SiloNavCard
      current-path="/marseille-provence/code-promo-cheque-parking"
      airport="marseille-provence"
    />
  </div>
</template>
