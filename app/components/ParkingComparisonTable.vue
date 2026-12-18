<script setup lang="ts">
import type { AffiliateKey, AirportData } from '~/types/airport'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateFr,
  formatEur
} from '~/utils/calculator'

interface Props {
  airport: AirportData
  placement?: string
  showPrivateRow?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placement: 'comparison_table',
  showPrivateRow: true
})

interface TableRow {
  id: string
  name: string
  access: string
  priceTypeLabel: string
  isEstimated: boolean
  badges: string[]
  price1d: string
  price3d: string
  price7d: string
  price14d: string
  notes?: string
  affiliateKey: AffiliateKey
  ctaLabel: string
  sourceUrl?: string
}

const rows = computed<TableRow[]>(() => {
  const result: TableRow[] = []

  if (props.showPrivateRow) {
    const priv = props.airport.privateParkingEstimate
    result.push({
      id: 'private',
      name: priv.name,
      access: 'Autour de l’aéroport avec navette incluse (durée et distance variables selon le prestataire)',
      priceTypeLabel: 'Estimation moyenne',
      isEstimated: true,
      badges: ['Navette incluse', 'Réservation en ligne', 'Garder ses clés (selon parking)'],
      price1d: formatEur(calculatePrivateParkingEstimate(priv, 1)),
      price3d: formatEur(calculatePrivateParkingEstimate(priv, 3)),
      price7d: formatEur(calculatePrivateParkingEstimate(priv, 7)),
      price14d: formatEur(calculatePrivateParkingEstimate(priv, 14)),
      notes: priv.notes,
      affiliateKey: priv.affiliateKey,
      ctaLabel: 'Comparer les privés'
    })
  }

  const officialKey: AffiliateKey = props.airport.officialParkingLinkKey ?? 'official_bva_parking'
  const variableId = props.airport.variableOfficialParkingId ?? 'p4'

  for (const parking of props.airport.officialParkings) {
    const isVariable = parking.id === variableId || parking.priceType === 'published_reference_grid'
    const isP3 = parking.id === 'p3'
    const badges: string[] = ['Officiel aéroport', 'Garder ses clés']
    if (isVariable) {
      badges.push('Réservation en ligne obligatoire')
    } else {
      badges.unshift('À pied')
    }

    const formatCell = (days: number): string => {
      if (parking.minDays && days < parking.minDays) {
        return `— (${parking.minDays} j min.)`
      }
      if (parking.variableDisplayLabel) {
        return parking.variableDisplayLabel
      }
      return formatEur(calculateOfficialParkingPrice(parking, days))
    }

    result.push({
      id: parking.id,
      name: parking.name,
      access: parking.access,
      priceTypeLabel:
        parking.variableDisplayLabel
          ? 'Tarif variable en ligne'
          : parking.priceType === 'published_reference_grid'
            ? 'Barème officiel de référence'
            : 'Tarif officiel publié',
      isEstimated: false,
      badges,
      price1d: formatCell(1),
      price3d: formatCell(3),
      price7d: formatCell(7),
      price14d: formatCell(14),
      notes: parking.notes,
      affiliateKey: officialKey,
      ctaLabel: isVariable
        ? `Voir ${parking.id.toUpperCase()} officiel`
        : isP3
          ? 'Voir le P3 officiel'
          : `Site officiel ${props.airport.iata}`,
      sourceUrl: parking.sourceUrl
    })
  }

  return result
})

const verifiedDateFr = computed(() => formatDateFr(props.airport.lastVerified))
const officialSourceUrl = computed(
  () =>
    props.airport.officialParkingSourceUrl ??
    props.airport.officialParkings[0]?.sourceUrl ??
    'https://www.aeroportparisbeauvais.com/acces-et-parking/parkings'
)
const officialSourceDomain = computed(
  () => props.airport.officialParkingSourceDomain ?? 'aeroportparisbeauvais.com'
)
</script>

<template>
  <section class="space-y-4" aria-label="Tableau comparatif des parkings">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="text-xl font-bold text-foreground sm:text-2xl">
          Comparatif chiffré des parkings {{ airport.name }} ({{ airport.iata }})
        </h2>
        <p class="mt-1 text-sm text-muted">
          Distinction claire entre grilles officielles publiées et estimation moyenne des parkings privés.
        </p>
      </div>
      <span class="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border">
        <span class="h-2 w-2 rounded-full bg-savings" aria-hidden="true" />
        Grilles vérifiées le {{ verifiedDateFr }}
      </span>
    </div>

    <!-- Vue Desktop : Tableau comparatif -->
    <div class="hidden overflow-hidden rounded-2xl border border-border bg-background shadow-sm md:block">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-surface text-xs font-bold uppercase tracking-wider text-muted">
              <th scope="col" class="px-4 py-3.5">Option de stationnement</th>
              <th scope="col" class="px-3 py-3.5 text-right">1 jour</th>
              <th scope="col" class="px-3 py-3.5 text-right">3 jours</th>
              <th scope="col" class="px-3 py-3.5 text-right">7 jours</th>
              <th scope="col" class="px-3 py-3.5 text-right">14 jours</th>
              <th scope="col" class="px-4 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr
              v-for="row in rows"
              :key="row.id"
              class="transition hover:bg-surface/60"
              :class="row.isEstimated ? 'bg-savings-50/30' : ''"
            >
              <td class="px-4 py-4 align-top">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-bold text-foreground">{{ row.name }}</span>
                  <span
                    class="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                    :class="
                      row.isEstimated
                        ? 'bg-cta-100 text-cta-text'
                        : 'bg-primary-100 text-primary'
                    "
                  >
                    {{ row.priceTypeLabel }}
                  </span>
                </div>
                <p class="mt-1 text-xs text-muted">{{ row.access }}</p>
                <div class="mt-2 flex flex-wrap gap-1.5">
                  <span
                    v-for="badge in row.badges"
                    :key="badge"
                    class="rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium text-foreground ring-1 ring-border"
                  >
                    {{ badge }}
                  </span>
                </div>
                <p v-if="row.notes" class="mt-1.5 text-[11px] text-muted">
                  {{ row.notes }}
                </p>
              </td>
              <td class="whitespace-nowrap px-3 py-4 text-right align-top font-semibold tabular-nums text-foreground">
                {{ row.price1d }}
              </td>
              <td class="whitespace-nowrap px-3 py-4 text-right align-top font-semibold tabular-nums text-foreground">
                {{ row.price3d }}
              </td>
              <td class="whitespace-nowrap px-3 py-4 text-right align-top text-base font-extrabold tabular-nums text-primary">
                {{ row.price7d }}
              </td>
              <td class="whitespace-nowrap px-3 py-4 text-right align-top font-semibold tabular-nums text-foreground">
                {{ row.price14d }}
              </td>
              <td class="whitespace-nowrap px-4 py-4 text-right align-top">
                <AffiliateCTA
                  :affiliate-key="row.affiliateKey"
                  :label="row.ctaLabel"
                  :airport="airport.slug"
                  :placement="`${placement}_${row.id}`"
                  :variant="row.isEstimated ? 'cta' : 'outline'"
                  size="sm"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Vue Mobile : Cartes -->
    <div class="grid gap-4 md:hidden">
      <article
        v-for="row in rows"
        :key="`mobile-${row.id}`"
        class="rounded-2xl border border-border bg-background p-4 shadow-sm"
        :class="row.isEstimated ? 'ring-1 ring-savings-200' : ''"
      >
        <div class="flex flex-wrap items-start justify-between gap-2">
          <h3 class="text-base font-bold text-foreground">{{ row.name }}</h3>
          <span
            class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            :class="
              row.isEstimated
                ? 'bg-cta-100 text-cta-text'
                : 'bg-primary-100 text-primary'
            "
          >
            {{ row.priceTypeLabel }}
          </span>
        </div>

        <p class="mt-1.5 text-xs text-muted">{{ row.access }}</p>

        <div class="mt-2.5 flex flex-wrap gap-1.5">
          <span
            v-for="badge in row.badges"
            :key="badge"
            class="rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium text-foreground ring-1 ring-border"
          >
            {{ badge }}
          </span>
        </div>

        <dl class="mt-4 grid grid-cols-4 gap-2 rounded-xl bg-surface p-2.5 text-center">
          <div>
            <dt class="text-[11px] text-muted">1 jour</dt>
            <dd class="mt-0.5 text-xs font-bold tabular-nums text-foreground">{{ row.price1d }}</dd>
          </div>
          <div>
            <dt class="text-[11px] text-muted">3 jours</dt>
            <dd class="mt-0.5 text-xs font-bold tabular-nums text-foreground">{{ row.price3d }}</dd>
          </div>
          <div class="rounded-lg bg-primary-50 py-0.5">
            <dt class="text-[11px] font-semibold text-primary">7 jours</dt>
            <dd class="mt-0.5 text-sm font-extrabold tabular-nums text-primary">{{ row.price7d }}</dd>
          </div>
          <div>
            <dt class="text-[11px] text-muted">14 jours</dt>
            <dd class="mt-0.5 text-xs font-bold tabular-nums text-foreground">{{ row.price14d }}</dd>
          </div>
        </dl>

        <p v-if="row.notes" class="mt-2.5 text-[11px] text-muted">
          {{ row.notes }}
        </p>

        <div class="mt-4">
          <AffiliateCTA
            :affiliate-key="row.affiliateKey"
            :label="row.ctaLabel"
            :airport="airport.slug"
            :placement="`${placement}_mobile_${row.id}`"
            :variant="row.isEstimated ? 'cta' : 'outline'"
            size="sm"
            full-width
          />
        </div>
      </article>
    </div>

    <p class="text-xs leading-relaxed text-muted">
      Source des grilles officielles :
      <a
        :href="officialSourceUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="font-medium text-primary underline hover:no-underline"
      >
        {{ officialSourceDomain }}
      </a>
      (vérifié le {{ verifiedDateFr }}). Les tarifs en ligne des offres longue durée et des parkings
      privés évoluent selon les dates et le taux de remplissage : vérifiez toujours le prix final
      avant de réserver.
    </p>
  </section>
</template>
