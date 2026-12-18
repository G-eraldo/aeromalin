<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'
import type { FaqItem } from '~/types/airport'
import { formatDateFr, formatEur } from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)
const a01 = bva.shuttles.find((s) => s.id === 'aerobus-a01')!
const a04 = bva.shuttles.find((s) => s.id === 'aerobus-a04')!
const flibco = bva.shuttles.find((s) => s.id === 'flibco-paris')!

useAeroSeo({
  title: `Navette Paris – Beauvais (${EDITORIAL_YEAR}) : Aérobus, Flibco, TER`,
  description:
    'Navettes Paris – Beauvais : Aérobus A01 Porte Maillot et A04 La Villette (29,90 € A/R), Flibco dès 16,90 € (Saint-Denis Université), TER et VTC.',
  path: '/paris-beauvais/navette-paris',
  image: '/images/og-navette.jpg',
  imageAlt: 'Car navette express Paris – Aéroport de Beauvais devant le terminal',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Navette Paris – Beauvais', to: '/paris-beauvais/navette-paris' }
]

const verdictPoints = [
  {
    label: 'Aérobus A01 (Porte Maillot)',
    value: `${formatEur(a01.adultOneWay ?? 17.9)} AS / ${formatEur(a01.adultReturn ?? 29.9)} A/R`,
    detail: `Enfant 4–11 ans : ${formatEur(a01.childOneWay ?? 9.9)} AS / ${formatEur(a01.childReturn ?? 19.9)} A/R • ~${a01.durationMin} min.`,
    badge: 'Tarif en ligne'
  },
  {
    label: 'Aérobus A04 (La Villette)',
    value: `${formatEur(a04.adultOneWay ?? 15.9)} AS / ${formatEur(a04.adultReturn ?? 29.9)} A/R`,
    detail: `100 % en ligne • 4 premiers sièges dès 9,90 € l’aller simple • ~${a04.durationMin} min.`,
    badge: 'Bon plan AS',
    highlight: true
  },
  {
    label: 'Flibco (Paris – Beauvais)',
    value: `Dès ${formatEur(flibco.adultOneWayMin ?? 16.9)} AS`,
    detail: `Liaison Saint-Denis Université – Beauvais • tarif variable selon dates • ~${flibco.durationMin} min.`,
    badge: 'À partir de'
  }
]

const faqItems: FaqItem[] = [
  {
    question: 'Quelle différence entre Aérobus A01 (Porte Maillot) et A04 (La Villette) ?',
    answer:
      'Le tarif aller-retour adulte en ligne est identique sur les deux lignes (29,90 €, et 19,90 € pour un enfant de 4 à 11 ans) pour un temps de trajet indicatif de 75 minutes. En aller simple, la ligne A04 (La Villette) est affichée à 15,90 € (100 % en ligne, avec 4 premiers sièges dès 9,90 €) contre 17,90 € sur la ligne A01 (Porte Maillot).'
  },
  {
    question: 'À partir de combien de personnes la voiture devient-elle moins chère que la navette ?',
    answer:
      'Pour 1 adulte (29,90 € A/R), l’Aérobus reste généralement moins cher que le stationnement. À 2 adultes (59,80 € A/R), le parking privé (~52 € estimés pour 7 jours) peut passer devant en stationnement seul, mais le carburant et les 12 € de péage A/R font souvent repasser l’Aérobus devant. À partir de 3 ou 4 voyageurs, la voiture + parking devient fréquemment la solution la plus économique.'
  },
  {
    question: 'Peut-on rejoindre l’aéroport de Beauvais en TER depuis Paris-Nord ?',
    answer:
      'Oui, le TER relie Paris-Nord à la gare SNCF de Beauvais, mais une correspondance locale (bus urbain ou taxi) est ensuite nécessaire jusqu’à l’aéroport. Les tarifs, temps de correspondance et horaires (notamment tôt le matin) doivent être vérifiés sur le site TER SNCF.'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Navette Paris – Aéroport de Beauvais ({{ EDITORIAL_YEAR }}) : Aérobus, Flibco, TER ou VTC ?
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        Comparatif chiffré des liaisons entre Paris et l’aéroport Paris-Beauvais (BVA) sur la base
        des tarifs vérifiés le {{ verifiedFr }}, avec lien direct vers le simulateur voiture vs bus.
      </p>
      <div class="mt-4 flex flex-wrap gap-3">
        <NuxtLink
          to="/paris-beauvais/parking#calculateur"
          class="inline-flex items-center rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cta-hover"
        >
          Comparer bus vs parking dans le calculateur
        </NuxtLink>
        <NuxtLink
          to="/paris-beauvais/vol-matinal"
          class="inline-flex items-center rounded-lg border border-primary bg-background px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary-50"
        >
          Vol tôt / arriver à 4h du matin →
        </NuxtLink>
      </div>
    </header>

    <div class="mt-6">
      <QuickVerdictBox
        :title="`En bref — Tarifs des bus Paris – Beauvais (${EDITORIAL_YEAR})`"
        :verified-at="verifiedFr"
        :points="verdictPoints"
        note="Les temps de trajet (~75 min) sont indicatifs hors bouchons en Île-de-France. Prévoyez toujours une marge confortable."
      />
    </div>

    <!-- Tableau comparatif complet des transports -->
    <section class="mt-10" aria-labelledby="shuttles-table-heading">
      <h2 id="shuttles-table-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Comparatif des bus, navettes et transferts Paris ↔ Beauvais
      </h2>

      <div class="mt-4 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-border bg-surface text-xs font-bold uppercase tracking-wider text-muted">
                <th scope="col" class="px-4 py-3.5">Opérateur / Mode</th>
                <th scope="col" class="px-3 py-3.5">Type de tarif</th>
                <th scope="col" class="px-3 py-3.5 text-right">Aller simple</th>
                <th scope="col" class="px-3 py-3.5 text-right">Aller-retour</th>
                <th scope="col" class="px-3 py-3.5 text-right">Durée ind.</th>
                <th scope="col" class="px-4 py-3.5 text-right">Réservation</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr>
                <td class="px-4 py-4 align-top">
                  <p class="font-bold text-foreground">{{ a01.name }}</p>
                  <p class="mt-1 text-xs text-muted">
                    Enfant (4–11 ans) : {{ formatEur(a01.childOneWay ?? 9.9) }} AS /
                    {{ formatEur(a01.childReturn ?? 19.9) }} A/R
                  </p>
                </td>
                <td class="px-3 py-4 align-top">
                  <span class="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    Tarif officiel en ligne
                  </span>
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top font-bold tabular-nums">
                  {{ formatEur(a01.adultOneWay ?? 17.9) }}
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top font-extrabold tabular-nums text-primary">
                  {{ formatEur(a01.adultReturn ?? 29.9) }}
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top tabular-nums text-muted">
                  ~{{ a01.durationMin }} min
                </td>
                <td class="whitespace-nowrap px-4 py-4 text-right align-top">
                  <AffiliateCTA
                    affiliate-key="aerobus_official"
                    label="Site officiel Aérobus"
                    placement="bva_navette_a01"
                    variant="outline"
                    size="sm"
                  />
                </td>
              </tr>

              <tr class="bg-savings-50/30">
                <td class="px-4 py-4 align-top">
                  <p class="font-bold text-foreground">{{ a04.name }}</p>
                  <p class="mt-1 text-xs text-muted">
                    {{ a04.notes }} Enfant (4–11 ans) : {{ formatEur(a04.childOneWay ?? 9.9) }} AS /
                    {{ formatEur(a04.childReturn ?? 19.9) }} A/R.
                  </p>
                </td>
                <td class="px-3 py-4 align-top">
                  <span class="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    Tarif officiel en ligne
                  </span>
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top font-bold tabular-nums text-savings-dark">
                  {{ formatEur(a04.adultOneWay ?? 15.9) }}
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top font-extrabold tabular-nums text-primary">
                  {{ formatEur(a04.adultReturn ?? 29.9) }}
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top tabular-nums text-muted">
                  ~{{ a04.durationMin }} min
                </td>
                <td class="whitespace-nowrap px-4 py-4 text-right align-top">
                  <AffiliateCTA
                    affiliate-key="aerobus_official"
                    label="Réserver A04 en ligne"
                    placement="bva_navette_a04"
                    variant="primary"
                    size="sm"
                  />
                </td>
              </tr>

              <tr>
                <td class="px-4 py-4 align-top">
                  <p class="font-bold text-foreground">{{ flibco.name }}</p>
                  <p class="mt-1 text-xs text-muted">
                    Alternative bus directe au départ de <strong>Saint-Denis Université</strong> ;
                    vérifier les horaires exacts selon votre date.
                  </p>
                </td>
                <td class="px-3 py-4 align-top">
                  <span class="rounded-full bg-cta-100 px-2.5 py-0.5 text-xs font-semibold text-cta-text">
                    Tarif d’appel (dès)
                  </span>
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top font-bold tabular-nums">
                  Dès {{ formatEur(flibco.adultOneWayMin ?? 16.9) }}
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top text-xs text-muted">
                  Selon dates (À vérifier)
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top tabular-nums text-muted">
                  ~{{ flibco.durationMin }} min
                </td>
                <td class="whitespace-nowrap px-4 py-4 text-right align-top">
                  <AffiliateCTA
                    affiliate-key="flibco-bva"
                    label="Voir Flibco"
                    placement="bva_navette_flibco"
                    variant="cta"
                    size="sm"
                  />
                </td>
              </tr>

              <tr>
                <td class="px-4 py-4 align-top">
                  <p class="font-bold text-foreground">TER SNCF (Paris-Nord → Gare de Beauvais)</p>
                  <p class="mt-1 text-xs text-muted">
                    Nécessite ensuite une correspondance locale (bus urbain ou taxi) jusqu’à l’aéroport.
                  </p>
                </td>
                <td class="px-3 py-4 align-top">
                  <span class="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-muted ring-1 ring-border">
                    À vérifier
                  </span>
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top text-xs text-muted">
                  À vérifier (TER + bus)
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top text-xs text-muted">
                  À vérifier
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top text-xs text-muted">
                  À vérifier
                </td>
                <td class="whitespace-nowrap px-4 py-4 text-right align-top">
                  <AffiliateCTA
                    affiliate-key="sncf_ter_beauvais"
                    label="Horaires TER SNCF"
                    placement="bva_navette_ter"
                    variant="outline"
                    size="sm"
                  />
                </td>
              </tr>

              <tr>
                <td class="px-4 py-4 align-top">
                  <p class="font-bold text-foreground">VTC / Transfert privé porte-à-porte</p>
                  <p class="mt-1 text-xs text-muted">
                    Pertinent surtout pour un groupe (3–4 passagers), un départ nocturne ou des bagages volumineux.
                  </p>
                </td>
                <td class="px-3 py-4 align-top">
                  <span class="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-muted ring-1 ring-border">
                    Sur devis (À vérifier)
                  </span>
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top text-xs text-muted">
                  Variable selon horaire
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top text-xs text-muted">
                  Variable
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-right align-top text-xs text-muted">
                  Variable selon trafic
                </td>
                <td class="whitespace-nowrap px-4 py-4 text-right align-top">
                  <a
                    href="#transfert-prive"
                    class="text-xs font-semibold text-primary underline hover:no-underline"
                  >
                    Comparer les 2 services ↓
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p class="mt-3 text-xs text-muted">
        Sources vérifiées le {{ verifiedFr }} :
        <a
          :href="a01.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-primary underline"
        >
          aerobus.fr/tarifs
        </a>,
        <a
          :href="a04.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-primary underline"
        >
          aerobus.fr (ligne A04)
        </a>
        et
        <a
          :href="flibco.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-primary underline"
        >
          flibco.com
        </a>.
      </p>
    </section>

    <section id="transfert-prive" class="mt-10 scroll-mt-24" aria-labelledby="private-transfer-heading">
      <h2 id="private-transfer-heading" class="text-xl font-bold text-foreground sm:text-2xl">
        Taxi, VTC ou transfert privé : deux services à comparer
      </h2>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        Un transfert privé se réserve à l’avance pour un trajet porte-à-porte. Comparez le montant
        total pour votre groupe : il peut dépasser nettement celui des navettes, surtout à une ou
        deux personnes.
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
            <p v-if="transfer.example" class="mt-3 text-sm font-bold text-foreground">
              Exemple : {{ transfer.example.isStartingPrice ? 'dès ' : '' }}{{ formatEur(transfer.example.price) }}
              pour {{ transfer.example.passengers }} passagers, soit
              {{ formatEur(transfer.example.price / transfer.example.passengers) }} par personne
            </p>
            <p v-if="transfer.example" class="mt-1 text-xs leading-relaxed text-muted">
              Sens aéroport Paris-Beauvais → Paris{{ transfer.example.conditions ? `, ${transfer.example.conditions}` : '' }}
              • ~{{ transfer.example.durationMin }} min annoncées • relevé le
              {{ formatDateFr(transfer.example.verifiedAt) }} sur
              <a
                :href="transfer.example.sourceUrl"
                target="_blank"
                rel="nofollow noopener noreferrer"
                class="font-medium text-primary underline"
              >le site de {{ transfer.name }}</a>.
              Prix indicatif, non actualisé en temps réel : il varie selon le trajet, la date, l’horaire
              et le véhicule.
            </p>
          </div>
          <div class="mt-4 border-t border-border pt-4">
            <AffiliateCTA
              :affiliate-key="transfer.id"
              label="Voir les tarifs"
              :aria-label="`Voir les tarifs ${transfer.name} (nouvel onglet)`"
              page-type="navette-paris"
              placement="bva_navette_transfert_prive"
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

    <!-- Maillage mutuel avec vol-matinal et retour pilier -->
    <section class="mt-10 grid gap-4 md:grid-cols-2">
      <div class="rounded-2xl border border-primary-200 bg-primary-50/50 p-5">
        <h2 class="text-base font-bold text-primary">Départ très tôt (vol vers 6h–7h) ?</h2>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Si vous devez être à l’aéroport autour de 4 h du matin, vérifiez impérativement le premier
          départ de bus correspondant à votre vol ou comparez avec un parking à pied / hôtel la veille.
        </p>
        <NuxtLink
          to="/paris-beauvais/vol-matinal"
          class="mt-3 inline-block text-sm font-semibold text-primary underline hover:no-underline"
        >
          Lire le guide : Aller à Beauvais à 4h du matin →
        </NuxtLink>
      </div>

      <div class="rounded-2xl border border-border bg-surface p-5">
        <h2 class="text-base font-bold text-foreground">Vous partez à 2, 3 ou 4 voyageurs ?</h2>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Multipliez le prix des billets A/R par le nombre de passagers et comparez immédiatement avec
          un parking privé ou officiel P4 dans notre simulateur.
        </p>
        <NuxtLink
          to="/paris-beauvais/parking"
          class="mt-3 inline-block text-sm font-semibold text-primary underline hover:no-underline"
        >
          Voir le comparatif Parkings + Calculateur BVA →
        </NuxtLink>
      </div>
    </section>

    <div class="mt-8">
      <AffiliateDisclosure />
    </div>

    <FaqAccordion :title="`Questions fréquentes — Navettes Paris – Beauvais (${EDITORIAL_YEAR})`" :items="faqItems" />

    <SiloNavCard current-path="/paris-beauvais/navette-paris" />
  </div>
</template>
