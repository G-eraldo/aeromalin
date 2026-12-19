<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import {
  calculateOfficialParkingPrice,
  formatDateFr,
  formatDuration,
  formatEur
} from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)
const p4 = bva.officialParkings.find((p) => p.id === 'p4')!
const p3 = bva.officialParkings.find((p) => p.id === 'p3')!
const a01 = bva.shuttles.find((s) => s.id === 'aerobus-a01')!
const a04 = bva.shuttles.find((s) => s.id === 'aerobus-a04')!

useAeroSeo({
  title: `Beauvais à 4h du matin (${EDITORIAL_YEAR}) : Navettes, Parkings, Hôtels`,
  description:
    `Vol tôt à Beauvais (${EDITORIAL_YEAR}) : horaires navette, combien de temps arriver avant le vol, parkings 24/24 à pied et hôtels proches des terminaux.`,
  path: '/paris-beauvais/vol-matinal',
  image: '/images/og-vol-matinal.jpg',
  imageAlt: 'Départ matinal au lever du jour à l’aéroport Paris-Beauvais',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Vol tôt / arriver à 4h du matin', to: '/paris-beauvais/vol-matinal' }
]

const verdictPoints = [
  {
    label: 'Accès sans attente',
    value: 'P3 (< 4 min) ou P4 (10 min)',
    detail: `À pied, sans dépendre d’une navette. P4 en ligne : ${formatEur(calculateOfficialParkingPrice(p4, 7))}/7j ; P3 : ${formatEur(calculateOfficialParkingPrice(p3, 7))}/7j.`,
    badge: 'Autonomie',
    highlight: true
  },
  {
    label: 'Navettes depuis Paris',
    value: `Aérobus dès ${formatEur(a04.adultReturn ?? 26.7)} A/R`,
    detail: `Trajet indicatif : ${formatDuration(a01.durationMin)} (A01) à ${formatDuration(a04.durationMin)} (A04). Horaires navette du premier départ : à vérifier selon la date du vol.`,
    badge: 'Bus direct'
  },
  {
    label: 'Hôtel la veille',
    value: 'Tarif selon dates',
    detail: 'Option confortable près de Beauvais-Tillé pour éviter un réveil au milieu de la nuit (À vérifier).',
    badge: 'À vérifier'
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Les terminaux de Paris-Beauvais sont-ils ouverts toute la nuit ?',
    answer:
      'Les amplitudes d’ouverture des terminaux T1 et T2 dépendent du programme de vols et des consignes de l’aéroport. Avant d’envisager d’attendre sur place la nuit, vérifiez impérativement les horaires d’ouverture actualisés sur le site officiel de l’aéroport Paris-Beauvais.'
  },
  {
    question: 'Tous les parkings privés assurent-ils une navette à 4h du matin ?',
    answer:
      'Non, cela dépend de chaque opérateur. Certains parkings privés fonctionnent en continu selon les horaires des premiers vols, d’autres appliquent des plages horaires ou un supplément nocturne. Vérifiez systématiquement cet engagement par écrit avant de réserver.'
  },
  {
    question: 'Combien de temps arriver avant le vol à l’aéroport de Beauvais ?',
    answer:
      'Suivez impérativement l’heure limite d’enregistrement et de dépose bagages indiquée par votre compagnie aérienne, puis ajoutez une marge pour les contrôles de sûreté (souvent denses sur la vague des premiers vols matinaux) et pour votre acheminement : 10 minutes à pied depuis le P4 ou le temps de rotation d’une navette privée. Vérifiez également l’heure d’ouverture du terminal la veille sur le site officiel.'
  },
  {
    question: 'Est-il plus sûr de prendre l’Aérobus ou la voiture pour un vol très matinal ?',
    answer:
      'L’Aérobus adapte ses départs au programme des vols (horaires exacts à confirmer sur aerobus.fr pour votre date), ce qui reste très pratique pour un voyageur seul. Si vous voyagez à plusieurs ou depuis la périphérie sans transports en commun nocturnes à Paris, la voiture avec un parking officiel accessible à pied (P3 ou P4) supprime toute correspondance.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Aller à l’aéroport de Beauvais à 4h du matin ({{ EDITORIAL_YEAR }}) : Navettes, Parkings &amp; Hôtels
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        De nombreux vols tôt décollent de Paris-Beauvais (BVA) dès le début de matinée. Horaires
        navette, combien de temps arriver avant le vol, parkings 24/24 ou hôtel la veille : voici les
        3 scénarios fiables pour rejoindre votre terminal sans stress.
      </p>
      <div class="mt-4 flex flex-wrap gap-3">
        <NuxtLink
          to="/paris-beauvais/navette-paris"
          class="inline-flex items-center rounded-lg border border-primary bg-background px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary-50"
        >
          Comparatif Navettes Paris – Beauvais →
        </NuxtLink>
        <NuxtLink
          to="/paris-beauvais/parking"
          class="inline-flex items-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary-200 hover:text-primary"
        >
          ← Comparatif Parkings BVA
        </NuxtLink>
      </div>
    </header>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`Vol matinal à Beauvais : les 3 options concrètes (${EDITORIAL_YEAR})`"
        :verified-at="verifiedFr"
        :points="verdictPoints"
        note="Les horaires précis d’ouverture des terminaux et des premières navettes varient selon la saison : vérifiez-les la semaine du départ."
      />
    </div>

    <!-- Les 3 scénarios pratiques -->
    <section class="mt-10 space-y-5" aria-labelledby="morning-scenarios-heading">
      <h2 id="morning-scenarios-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Comparatif des 3 scénarios pour un départ très tôt
      </h2>

      <div class="grid gap-5 lg:grid-cols-3">
        <!-- Scénario 1 : Navette matinale -->
        <article class="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 shadow-sm">
          <div>
            <span class="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary">
              Option 1 — Sans voiture
            </span>
            <h3 class="mt-3 text-lg font-bold text-foreground">
              Navettes matinales depuis Paris
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              Aérobus (lignes A01 Porte Maillot et A04 La Villette) et Flibco assurent des liaisons
              directes d’environ {{ formatDuration(a01.durationMin) }} à {{ formatDuration(a04.durationMin) }}. En pleine nuit, anticipez comment rejoindre le point de
              départ parisien (métro fermé la nuit : bus Noctilien, taxi ou VTC).
            </p>
            <ul class="mt-3 space-y-1.5 text-xs text-muted">
              <li>• <strong>Aérobus A/R en ligne :</strong> {{ formatEur(a04.adultReturn ?? 26.7) }} (A04) ou {{ formatEur(a01.adultReturn ?? 29.9) }} (A01) / adulte.</li>
              <li>• <strong>Flibco :</strong> dès 16,90 € l’aller simple.</li>
              <li>• <strong>Horaire 1er départ :</strong> <span class="font-semibold text-foreground">À vérifier</span> sur la billetterie à la date du vol.</li>
            </ul>
          </div>
          <div class="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <AffiliateCTA
              affiliate-key="aerobus_official"
              label="Vérifier les horaires Aérobus"
              placement="bva_morning_aerobus"
              variant="primary"
              size="sm"
              full-width
            />
            <NuxtLink
              to="/paris-beauvais/navette-paris"
              class="text-center text-xs font-semibold text-primary underline hover:no-underline"
            >
              Voir le comparatif complet des navettes →
            </NuxtLink>
          </div>
        </article>

        <!-- Scénario 2 : Voiture + Parking -->
        <article class="flex flex-col justify-between rounded-2xl border border-savings-200 bg-background p-5 shadow-sm">
          <div>
            <span class="rounded-full bg-savings-solid px-2.5 py-0.5 text-xs font-bold text-white">
              Option 2 — Autonomie maximale
            </span>
            <h3 class="mt-3 text-lg font-bold text-foreground">
              Voiture + Parking à pied ou 24/24
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              Arriver en voiture supprime la contrainte des transports parisiens nocturnes. Les
              parkings officiels vous permettent de marcher directement au terminal sans attendre de
              chauffeur.
            </p>
            <ul class="mt-3 space-y-1.5 text-xs text-muted">
              <li>• <strong>Officiel P3 :</strong> moins de 4 min à pied du T2 ({{ formatEur(calculateOfficialParkingPrice(p3, 7)) }} / 7 j).</li>
              <li>• <strong>Officiel P4 :</strong> 10 min à pied, réservation en ligne obligatoire ({{ formatEur(calculateOfficialParkingPrice(p4, 7)) }} en général / 7 j).</li>
              <li>• <strong>Parking privé 24/24 :</strong> confirmer la navette nocturne et l’absence de supplément de nuit (<span class="font-semibold text-foreground">À vérifier</span>).</li>
            </ul>
          </div>
          <div class="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <AffiliateCTA
              :affiliate-key="bva.privateParkingEstimate.affiliateKey"
              placement="bva_morning_private_parking"
              variant="cta"
              size="sm"
              full-width
            />
            <NuxtLink
              to="/paris-beauvais/parking-p4"
              class="text-center text-xs font-semibold text-primary underline hover:no-underline"
            >
              Consulter le guide du parking P4 →
            </NuxtLink>
          </div>
        </article>

        <!-- Scénario 3 : Hôtel la veille -->
        <article class="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 shadow-sm">
          <div>
            <span class="rounded-full bg-cta-100 px-2.5 py-0.5 text-xs font-semibold text-cta-text">
              Option 3 — Confort / Familles
            </span>
            <h3 class="mt-3 text-lg font-bold text-foreground">
              Dormir à l’hôtel près de Beauvais-Tillé
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              Si vous habitez loin de l’aéroport ou voyagez avec des enfants, passer la nuit à
              proximité de Beauvais évite un départ en pleine nuit.
            </p>
            <ul class="mt-3 space-y-1.5 text-xs text-muted">
              <li>• <strong>Prix de la nuitée :</strong> variable selon saison et anticipation (<span class="font-semibold text-foreground">À vérifier</span>).</li>
              <li>• <strong>Formule Hôtel + Parking :</strong> vérifier si le stationnement longue durée et le transfert matinal sont inclus (<span class="font-semibold text-foreground">À vérifier</span>).</li>
              <li>• <strong>Transfert hôtel → terminal :</strong> distance à pied ou taxi matinal à réserver la veille.</li>
            </ul>
          </div>
          <div class="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <NuxtLink class="am-link text-sm" to="/paris-beauvais/hotels">Comparer les hôtels et le coût du transfert →</NuxtLink>
            <AffiliateCTA
              affiliate-key="booking-bva"
              placement="bva_morning_hotels"
              variant="outline"
              size="sm"
              full-width
            />
            <NuxtLink
              to="/paris-beauvais/parking#calculateur"
              class="text-center text-xs font-semibold text-primary underline hover:no-underline"
            >
              Calculer mon budget parking →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <section v-if="bva.privateTransfers.length" class="mt-10" aria-labelledby="morning-transfer-heading">
      <h2 id="morning-transfer-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Autre possibilité : le transfert privé de nuit
      </h2>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        Si aucune navette matinale ne correspond à votre vol et que vous ne souhaitez pas dormir à
        l’hôtel, un transfert privé peut être une alternative. Vérifiez que le sens Paris → Beauvais et
        votre heure de prise en charge sont proposés : le tarif dépend de l’adresse, de la date, de
        l’horaire et du véhicule.
      </p>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <article
          v-for="transfer in bva.privateTransfers"
          :key="transfer.id"
          class="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 shadow-sm"
        >
          <div>
            <h3 class="text-lg font-bold text-foreground">{{ transfer.name }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ transfer.description }}</p>
            <p class="mt-2 text-xs leading-relaxed text-muted">
              <strong class="text-foreground">Sens Paris → Beauvais :</strong>
              <template v-if="transfer.toAirportSourceUrl">
                trajet
                <a
                  :href="transfer.toAirportSourceUrl"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  class="font-medium text-primary underline"
                >référencé par {{ transfer.name }}</a>, horaire de nuit à vérifier.
              </template>
              <template v-else>
                non confirmé à ce jour ; seul le sens aéroport → Paris a été vérifié.
              </template>
            </p>
          </div>
          <div class="mt-4 border-t border-border pt-4">
            <AffiliateCTA
              :affiliate-key="transfer.id"
              label="Vérifier le tarif et la disponibilité"
              :aria-label="`Vérifier le tarif et la disponibilité ${transfer.name} (nouvel onglet)`"
              placement="bva_morning_transfert_prive"
              variant="outline"
              size="sm"
              full-width
            />
          </div>
        </article>
      </div>
      <p class="mt-3 text-xs text-muted">
        Liens affiliés. L’ordre de présentation ne constitue pas un classement.
      </p>
    </section>

    <!-- Check-list 4h du matin -->
    <section class="mt-10 rounded-2xl border border-border bg-surface p-6" aria-labelledby="checklist-4am">
      <h2 id="checklist-4am" class="text-lg font-bold text-foreground">
        Check-list indispensable avant un vol tôt à Beauvais
      </h2>
      <ol class="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
        <li>
          Vérifier l’heure d’ouverture exacte du terminal (T1 ou T2) sur le site officiel de l’aéroport
          la veille du départ (<strong class="text-foreground">À vérifier</strong> selon votre date).
        </li>
        <li>
          Si vous venez en bus : confirmer l’arrêt exact (Porte Maillot pour A01, La Villette pour A04)
          et prévoir un moyen de rejoindre l’arrêt avant l’ouverture du métro.
        </li>
        <li>
          Si vous réservez un parking privé : noter le numéro de téléphone d’astreinte de la navette
          et vérifier la politique d’attente en cas de retard au retour.
        </li>
      </ol>
    </section>

    <div class="mt-8">
      <AffiliateDisclosure />
    </div>

    <FaqAccordion title="Questions fréquentes — Arriver à Beauvais à 4h du matin" :items="faqItems" />

    <SiloNavCard current-path="/paris-beauvais/vol-matinal" />
  </div>
</template>
