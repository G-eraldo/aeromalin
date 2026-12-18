<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import { formatDateFr } from '~/utils/calculator'

const mrs = useMarseilleData()
const verifiedFr = formatDateFr(mrs.lastVerified)

useAeroSeo({
  title: `Code promo & Chèque Parking Marseille (${EDITORIAL_YEAR}) : Guide Super Éco`,
  description:
    'Chèque Parking Marseille-Provence devenu Super Éco : comment obtenir les meilleurs tarifs (dès 6–7 €/j), conditions de réservation, tolérance ±4 h et codes promo valides.',
  path: '/marseille-provence/code-promo-cheque-parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Bons plans, code promo et Chèque Parking Super Éco à Marseille-Provence',
  schemaType: 'article',
  dateModified: mrs.lastVerified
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
    value: 'Dès 6–7 €/j',
    detail: 'Rebaptisé Super Éco sur la boutique AMP • 4 jours minimum, en ligne uniquement.',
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
      'La plupart des sites de coupons affichent des codes expirés. Les vraies réductions proviennent de trois leviers fiables : réserver le Super Éco ou le P3 plusieurs semaines à l’avance (tarification dynamique), surveiller les campagnes officielles de la boutique AMP, ou comparer avec les parkings privés de Marignane hors pics.'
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
        <span>Bons plans vérifiés • MRS</span>
        <span aria-hidden="true">•</span>
        <span>Relevé du {{ verifiedFr }}</span>
      </div>
      <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Code Promo &amp; Chèque Parking Marseille-Provence ({{ EDITORIAL_YEAR }}) : Ce qui marche vraiment
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Si vous cherchez un <strong>code promo parking Marseille</strong> ou l’ancien
        <strong>Chèque Parking</strong>, inutile de perdre du temps sur des coupons expirés :
        l’offre a été rebaptisée <strong>Super Éco</strong> et repose surtout sur l’anticipation
        de votre réservation en ligne.
      </p>
    </header>

    <div class="mt-6">
      <AffiliateDisclosure />
    </div>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Chèque Parking & remises Marseille (${EDITORIAL_YEAR})`"
        subtitle="Conditions officielles vérifiées sur marseille.aeroport.fr."
        :verified-date="mrs.lastVerified"
        :points="verdictPoints"
      />
    </div>

    <section
      class="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      aria-labelledby="mrs-promo-levers"
    >
      <h2 id="mrs-promo-levers" class="text-xl font-bold text-foreground sm:text-2xl">
        Les 3 leviers réels pour payer moins cher son parking à Marignane
      </h2>
      <div class="mt-5 grid gap-4 md:grid-cols-3">
        <div class="rounded-xl border border-border bg-background p-5">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Levier 1</p>
          <h3 class="mt-1 text-base font-bold text-foreground">Réserver le Super Éco tôt</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Pour 4 jours ou plus, le tarif dynamique démarre autour de 6–7 €/jour (environ
            44–61 € / 7 j hors vacances scolaires) si vous réservez plusieurs semaines avant le vol.
          </p>
        </div>

        <div class="rounded-xl border border-border bg-background p-5">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Levier 2</p>
          <h3 class="mt-1 text-base font-bold text-foreground">Vérifier les promos officielles P3</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            En dehors du Super Éco, la boutique officielle AMP propose régulièrement des tarifs
            web réduits sur le P3 et le P8, avec annulation gratuite jusqu’à 24 h avant l’arrivée.
          </p>
        </div>

        <div class="rounded-xl border border-savings-200 bg-savings-50/40 p-5">
          <p class="text-xs font-bold uppercase tracking-wide text-savings-dark">Levier 3</p>
          <h3 class="mt-1 text-base font-bold text-foreground">Comparer les privés avec navette</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Lorsque le Super Éco grimpe en haute saison ou pour un séjour de moins de 4 jours,
            les parkings privés autour de Marignane restent souvent entre 41 € et 50 € la semaine.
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

    <section class="mt-12" aria-labelledby="mrs-promo-related">
      <h2 id="mrs-promo-related" class="text-lg font-bold text-foreground">
        Poursuivre votre comparaison
      </h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SiloNavCard
          to="/marseille-provence/parking-eco-super-eco"
          badge="Longue durée"
          title="Éco (P5/P7/P8) vs Super Éco"
          description="Tableau détaillé des barèmes sur 1 à 14 jours."
        />
        <SiloNavCard
          to="/marseille-provence/parking-sans-cles"
          badge="Sécurité"
          title="Garder ses clés à MRS"
          description="Vérifier la politique de remise des clés avant de réserver un privé."
        />
        <SiloNavCard
          to="/marseille-provence/parking"
          badge="Simulateur"
          title="Simulateur MRS complet"
          description="Comparer parking officiel, privé et Navette A1 Saint-Charles."
        />
      </div>
    </section>
  </div>
</template>
