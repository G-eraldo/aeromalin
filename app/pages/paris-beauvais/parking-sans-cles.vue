<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import {
  calculateOfficialParkingPrice,
  formatDateFr,
  formatEur
} from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)
const p4 = bva.officialParkings.find((p) => p.id === 'p4')!
const p3 = bva.officialParkings.find((p) => p.id === 'p3')!

useAeroSeo({
  title: `Parking Beauvais sans laisser ses clés (${EDITORIAL_YEAR}) : Guide`,
  description:
    'Où garer sa voiture à Beauvais sans laisser ses clés ? Comparatif parkings officiels P1–P4, privés avec option clés et stationnement chez un particulier.',
  path: '/paris-beauvais/parking-sans-cles',
  image: '/images/og-parking.jpg',
  imageAlt: 'Stationnement sans remise de clés à l’aéroport Paris-Beauvais',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Parkings', to: '/paris-beauvais/parking' },
  { label: 'Parking sans laisser ses clés', to: '/paris-beauvais/parking-sans-cles' }
]

const verdictPoints = [
  {
    label: 'Parkings officiels P1–P4',
    value: 'Clés conservées 100 %',
    detail: `Vous garez votre véhicule et gardez vos clés. P4 en ligne : ${formatEur(calculateOfficialParkingPrice(p4, 7))} / 7 j.`,
    badge: 'Garanti',
    highlight: true
  },
  {
    label: 'Parkings privés navette',
    value: 'Selon opérateur',
    detail: 'Certains imposent le dépôt des clés pour les manœuvres ; vérifiez la mention avant de payer.',
    badge: 'À vérifier'
  },
  {
    label: 'Chez un particulier',
    value: 'Conditions variables',
    detail: 'Accès, transfert vers BVA et assurance dépendent entièrement de l’hôte ou de la plateforme.',
    badge: 'À vérifier'
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Pourquoi certains parkings privés demandent-ils de laisser les clés ?',
    answer:
      'En haute saison, les exploitants privés optimisent le remplissage de leurs parcs en déplaçant les véhicules selon les dates de retour. D’autres proposent une option « garder ses clés » incluse ou facturée en supplément : ce critère doit toujours être vérifié sur la fiche du parking avant confirmation.'
  },
  {
    question: 'Est-on certain de garder ses clés sur le parking officiel P4 ?',
    answer:
      'Oui. Tous les parkings officiels de l’aéroport Paris-Beauvais (P1, P2, P3, P4) fonctionnent en libre-service : vous stationnez votre voiture et conservez vos clés sur vous.'
  },
  {
    question: 'Le parking chez un particulier autour de Beauvais est-il adapté à un vol à 4h du matin ?',
    answer:
      'Pas toujours. Contrairement aux parkings officiels accessibles à pied ou aux parkings privés disposant d’une navette nocturne confirmée, un particulier peut imposer des horaires de dépôt/reprise ou ne pas assurer le transfert vers le terminal à 4 h du matin.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Parking Aéroport Beauvais sans laisser ses clés &amp; Particuliers ({{ EDITORIAL_YEAR }})
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        De nombreux voyageurs refusent de confier les clés de leur véhicule pendant leurs vacances.
        Voici les solutions concrètes autour de Paris-Beauvais (BVA) et les vérifications
        indispensables avant de réserver.
      </p>
      <div class="mt-4">
        <NuxtLink
          to="/paris-beauvais/parking"
          class="inline-flex items-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary-200 hover:text-primary"
        >
          ← Retour au comparatif complet des parkings BVA
        </NuxtLink>
      </div>
    </header>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`Garder ses clés à Beauvais : panorama ${EDITORIAL_YEAR}`"
        :verified-at="verifiedFr"
        :points="verdictPoints"
      />
    </div>

    <!-- Comparatif des 3 voies -->
    <section class="mt-10 space-y-5" aria-labelledby="keyless-options-heading">
      <h2 id="keyless-options-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Les 3 options pour garder vos clés à Paris-Beauvais
      </h2>

      <div class="grid gap-5 md:grid-cols-3">
        <article class="flex flex-col justify-between rounded-2xl border border-savings-200 bg-background p-5 shadow-sm">
          <div>
            <span class="rounded-full bg-savings-solid px-2.5 py-0.5 text-xs font-bold text-white">
              Clés conservées sans condition
            </span>
            <h3 class="mt-3 text-lg font-bold text-foreground">
              1. Parkings officiels (P1/P2, P3, P4)
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              Solution la plus simple si la conservation des clés est non négociable. Vous stationnez
              sur l’enceinte de l’aéroport, fermez votre voiture et rejoignez votre terminal à pied.
            </p>
            <ul class="mt-3 space-y-1.5 text-xs text-muted">
              <li>• <strong>P4 (en ligne)</strong> : {{ formatEur(calculateOfficialParkingPrice(p4, 7)) }} en général pour 7 j (10 min à pied).</li>
              <li>• <strong>P3 (en ligne)</strong> : {{ formatEur(calculateOfficialParkingPrice(p3, 7)) }} pour 7 j (moins de 4 min à pied).</li>
            </ul>
          </div>
          <div class="mt-4 pt-3 border-t border-border">
            <NuxtLink
              to="/paris-beauvais/parking-p4"
              class="text-xs font-semibold text-primary underline hover:no-underline"
            >
              Voir le guide détaillé du P4 →
            </NuxtLink>
          </div>
        </article>

        <article class="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 shadow-sm">
          <div>
            <span class="rounded-full bg-cta-100 px-2.5 py-0.5 text-xs font-semibold text-cta-text">
              À vérifier sur chaque fiche
            </span>
            <h3 class="mt-3 text-lg font-bold text-foreground">
              2. Parkings privés avec option « garder ses clés »
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              Les plateformes de comparaison permettent généralement de filtrer les parkings privés
              indiquant « vous gardez vos clés ». La disponibilité de cette option peut toutefois
              évoluer en période de forte affluence.
            </p>
            <ul class="mt-3 space-y-1.5 text-xs text-muted">
              <li>• Vérifiez la mention écrite sur le bon de réservation.</li>
              <li>• Vérifiez s’il existe un supplément tarifaire pour conserver les clés.</li>
              <li>• Contrôlez l’horaire de navette si votre vol est matinal.</li>
            </ul>
          </div>
          <div class="mt-4 pt-3 border-t border-border">
            <AffiliateCTA
              affiliate-key="looking4-bva"
              label="Comparer les parkings privés BVA"
              placement="bva_keyless_private"
              size="sm"
              full-width
            />
          </div>
        </article>

        <article class="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 shadow-sm">
          <div>
            <span class="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-muted ring-1 ring-border">
              Vigilance élevée
            </span>
            <h3 class="mt-3 text-lg font-bold text-foreground">
              3. Stationnement chez un particulier
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              Louer une place dans une cour ou un jardin près de Tillé ou Beauvais permet souvent de
              garder ses clés, mais comporte plusieurs contraintes logistiques à anticiper.
            </p>
            <ul class="mt-3 space-y-1.5 text-xs text-muted">
              <li>• <strong>Transfert :</strong> marche à pied, taxi local ou accompagnement par l’hôte (<strong>À vérifier</strong>).</li>
              <li>• <strong>Retard de vol :</strong> vérifier comment accéder à votre véhicule en cas d’atterrissage tardif.</li>
              <li>• <strong>Assurance :</strong> vérifier la couverture prévue par la plateforme d’intermédiation.</li>
            </ul>
          </div>
          <div class="mt-4 pt-3 border-t border-border">
            <NuxtLink
              to="/paris-beauvais/vol-matinal"
              class="text-xs font-semibold text-primary underline hover:no-underline"
            >
              Cas particulier des vols à 4h du matin →
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <div class="mt-8">
      <AffiliateDisclosure />
    </div>

    <FaqAccordion title="Questions fréquentes — Garder ses clés à Beauvais" :items="faqItems" />

    <AirHelpNotice :airport="bva" placement="bva_sans_cles_airhelp" />

    <SiloNavCard current-path="/paris-beauvais/parking-sans-cles" />
  </div>
</template>
