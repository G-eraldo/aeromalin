<script setup lang="ts">
import type { AirportData } from '~/types/airport'
import {
  calculatePrivateParkingEstimate,
  compareAirportOptions,
  formatEur,
  type CarMode
} from '~/utils/calculator'

interface Props {
  airport: AirportData
  placement?: string
  compactHeader?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placement: 'calculator',
  compactHeader: false
})

const { trackCalculatorResult } = useTracking()

const adults = ref(2)
const children = ref(0)
const days = ref(7)
// Mode thermique par défaut pour comparer un périmètre homogène (trajet + parking vs Aérobus A/R)
const carMode = ref<CarMode>('thermal')
const distanceKm = ref(props.airport.carCost.defaultDistanceKm)
const customPrivatePrice = ref<number | null>(null)

const dayPresets = [3, 5, 7, 10, 14]

const defaultPrivateForDays = computed(() =>
  calculatePrivateParkingEstimate(props.airport.privateParkingEstimate, days.value)
)

const displayedPrivateInput = computed<number>({
  get: () => customPrivatePrice.value ?? defaultPrivateForDays.value,
  set: (val: number) => {
    if (!Number.isFinite(val)) {
      customPrivatePrice.value = null
      return
    }
    customPrivatePrice.value = Math.max(0, Math.min(2000, Math.round(val)))
  }
})

const shuttleShortName = computed(() => props.airport.shuttleShortName ?? 'Aérobus')

const tollHelperText = computed(() =>
  props.airport.carCost.tollReturn > 0
    ? ` + ${props.airport.carCost.tollReturn} € péage A/R`
    : ' (sans péage)'
)

const carModes = computed<{ value: CarMode; label: string; helper: string }[]>(() => [
  {
    value: 'thermal',
    label: 'Véhicule thermique (recommandé)',
    helper: `${props.airport.carCost.thermalCostPerKm.toFixed(2).replace('.', ',')} €/km A/R${tollHelperText.value}`
  },
  {
    value: 'electric',
    label: 'Véhicule électrique',
    helper: `${props.airport.carCost.electricCostPerKm.toFixed(2).replace('.', ',')} €/km A/R${tollHelperText.value}`
  },
  {
    value: 'parking_only',
    label: 'Stationnement seul (trajet exclu)',
    helper: `Compare les parkings entre eux ; ${shuttleShortName.value} affiché hors classement`
  }
])

const comparison = computed(() =>
  compareAirportOptions(props.airport, {
    adults: adults.value,
    children: children.value,
    days: days.value,
    carMode: carMode.value,
    distanceKm: distanceKm.value,
    customPrivatePrice: customPrivatePrice.value
  })
)

function stepAdults(delta: number) {
  adults.value = Math.min(6, Math.max(1, adults.value + delta))
}

function stepChildren(delta: number) {
  children.value = Math.min(4, Math.max(0, children.value + delta))
}

function stepDays(delta: number) {
  days.value = Math.min(30, Math.max(1, days.value + delta))
}

function resetPrivatePrice() {
  customPrivatePrice.value = null
}

let trackingTimer: ReturnType<typeof setTimeout> | null = null

watch(
  [adults, children, days, carMode, distanceKm, customPrivatePrice],
  () => {
    if (!import.meta.client) {
      return
    }
    if (trackingTimer) {
      clearTimeout(trackingTimer)
    }
    trackingTimer = setTimeout(() => {
      trackCalculatorResult({
        airport: props.airport.slug,
        adults: comparison.value.normalizedInput.adults,
        children: comparison.value.normalizedInput.children,
        days: comparison.value.normalizedInput.days,
        carMode: comparison.value.normalizedInput.carMode,
        cheapestOption: comparison.value.cheapest.id
      })
    }, 600)
  }
)

onBeforeUnmount(() => {
  if (trackingTimer) {
    clearTimeout(trackingTimer)
  }
})
</script>

<template>
  <section
    id="calculateur"
    aria-labelledby="calculator-title"
    class="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-background shadow-md"
  >
    <div class="bg-gradient-to-r from-primary-dark via-primary to-primary-light px-5 py-4 text-white sm:px-6 sm:py-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-primary-100">
            Simulateur de trajet • {{ airport.name }} ({{ airport.iata }})
          </p>
          <h2
            id="calculator-title"
            :class="compactHeader ? 'mt-0.5 text-lg font-extrabold sm:text-xl' : 'mt-1 text-xl font-extrabold sm:text-2xl'"
          >
            Parking ou {{ shuttleShortName }} : quelle option revient le moins cher ?
          </h2>
        </div>
        <span class="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          Relevé du {{ comparison.lastVerifiedFr }}
        </span>
      </div>
    </div>

    <!-- Résumé mobile compact visible avant les réglages (390 px) -->
    <div class="border-b border-savings-200 bg-savings-50 px-5 py-3.5 lg:hidden">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[11px] font-semibold text-primary">
            {{ comparison.scopeSummary }}
          </p>
          <p class="mt-0.5 text-sm font-bold text-foreground">
            <span class="text-savings-dark">{{ comparison.cheapest.label }}</span> :
            <span class="text-base font-extrabold tabular-nums text-savings-dark">
              {{ formatEur(comparison.cheapest.totalPrice) }}
            </span>
          </p>
          <p
            v-if="comparison.comparableWithShuttle && comparison.savingsVsSecondBest > 0 && comparison.secondBest"
            class="mt-0.5 text-[11px] text-muted"
          >
            −{{ formatEur(comparison.savingsVsSecondBest) }} vs {{ comparison.secondBest.label }}
          </p>
        </div>
        <a
          href="#calculateur-resultats"
          class="shrink-0 rounded-lg border border-primary bg-background px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary-50"
        >
          Voir le détail ↓
        </a>
      </div>
    </div>

    <div class="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
      <!-- Panneau des entrées -->
      <div class="space-y-4 lg:col-span-5">
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-border bg-surface p-3.5">
            <label for="calc-adults" class="block text-xs font-semibold text-muted">
              Adultes (1–6)
            </label>
            <div class="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-base font-bold text-foreground transition hover:bg-primary-50 disabled:opacity-40"
                :disabled="adults <= 1"
                aria-label="Réduire le nombre d'adultes"
                @click="stepAdults(-1)"
              >
                −
              </button>
              <output id="calc-adults" class="text-lg font-extrabold tabular-nums text-foreground">
                {{ adults }}
              </output>
              <button
                type="button"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-base font-bold text-foreground transition hover:bg-primary-50 disabled:opacity-40"
                :disabled="adults >= 6"
                aria-label="Augmenter le nombre d'adultes"
                @click="stepAdults(1)"
              >
                +
              </button>
            </div>
          </div>

          <div class="rounded-xl border border-border bg-surface p-3.5">
            <label for="calc-children" class="block text-xs font-semibold text-muted">
              Enfants 4–11 ans (0–4)
            </label>
            <div class="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-base font-bold text-foreground transition hover:bg-primary-50 disabled:opacity-40"
                :disabled="children <= 0"
                aria-label="Réduire le nombre d'enfants"
                @click="stepChildren(-1)"
              >
                −
              </button>
              <output id="calc-children" class="text-lg font-extrabold tabular-nums text-foreground">
                {{ children }}
              </output>
              <button
                type="button"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-base font-bold text-foreground transition hover:bg-primary-50 disabled:opacity-40"
                :disabled="children >= 4"
                aria-label="Augmenter le nombre d'enfants"
                @click="stepChildren(1)"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-border bg-surface p-4">
          <div class="flex items-center justify-between">
            <label for="calc-days" class="text-xs font-semibold text-muted">
              Durée du séjour (1–30 jours)
            </label>
            <div class="flex items-center gap-1.5">
              <button
                type="button"
                class="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-sm font-bold text-foreground hover:bg-primary-50 disabled:opacity-40"
                :disabled="days <= 1"
                aria-label="Retirer un jour"
                @click="stepDays(-1)"
              >
                −
              </button>
              <span class="min-w-[4.2rem] text-center text-base font-extrabold tabular-nums text-primary">
                {{ days }} jour{{ days > 1 ? 's' : '' }}
              </span>
              <button
                type="button"
                class="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-sm font-bold text-foreground hover:bg-primary-50 disabled:opacity-40"
                :disabled="days >= 30"
                aria-label="Ajouter un jour"
                @click="stepDays(1)"
              >
                +
              </button>
            </div>
          </div>

          <input
            id="calc-days"
            v-model.number="days"
            type="range"
            min="1"
            max="30"
            class="mt-3 h-2 w-full cursor-pointer accent-primary"
          />

          <div class="mt-2.5 flex flex-wrap gap-1.5">
            <button
              v-for="preset in dayPresets"
              :key="preset"
              type="button"
              class="rounded-md px-2.5 py-1 text-xs font-semibold transition"
              :class="
                days === preset
                  ? 'bg-primary text-white'
                  : 'bg-background text-muted ring-1 ring-border hover:text-primary'
              "
              @click="days = preset"
            >
              {{ preset }} j
            </button>
          </div>
        </div>

        <fieldset class="rounded-xl border border-border bg-surface p-4">
          <legend class="px-1 text-xs font-semibold text-muted">
            Périmètre du trajet voiture
          </legend>

          <div class="mt-2 grid gap-2">
            <button
              v-for="mode in carModes"
              :key="mode.value"
              type="button"
              class="flex flex-col items-start rounded-lg border px-3 py-2 text-left transition"
              :class="
                carMode === mode.value
                  ? 'border-primary bg-primary-50 text-primary'
                  : 'border-border bg-background text-foreground hover:border-primary-200'
              "
              :aria-pressed="carMode === mode.value"
              @click="carMode = mode.value"
            >
              <span class="text-xs font-bold">{{ mode.label }}</span>
              <span class="text-[11px] text-muted">{{ mode.helper }}</span>
            </button>
          </div>

          <div v-if="carMode !== 'parking_only'" class="mt-3 border-t border-border pt-3">
            <div class="flex items-center justify-between gap-3">
              <label for="calc-distance" class="text-xs font-semibold text-foreground">
                Distance aller simple (km)
              </label>
              <div class="flex items-center gap-1.5">
                <input
                  id="calc-distance"
                  v-model.number="distanceKm"
                  type="number"
                  min="0"
                  max="1000"
                  step="5"
                  class="w-20 rounded-lg border border-border bg-background px-2.5 py-1 text-right text-sm font-bold tabular-nums text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <span class="text-xs font-medium text-muted">km</span>
              </div>
            </div>
            <p class="mt-1.5 text-xs text-muted">
              Coût trajet A/R intégré aux parkings :
              <strong class="font-bold text-foreground">{{ formatEur(comparison.carTripCost) }}</strong>
              <template v-if="airport.carCost.tollReturn > 0">
                (dont {{ formatEur(airport.carCost.tollReturn) }} de péage A/R).
              </template>
              <template v-else>
                (sans péage).
              </template>
            </p>
          </div>
        </fieldset>

        <!-- Hypothèse modifiable pour le parking privé -->
        <div class="rounded-xl border border-border bg-surface p-3.5">
          <div class="flex items-center justify-between gap-2">
            <label for="calc-private-quote" class="text-xs font-semibold text-foreground">
              Hypothèse parking privé ({{ days }} j)
            </label>
            <div class="flex items-center gap-1.5">
              <input
                id="calc-private-quote"
                v-model.number="displayedPrivateInput"
                type="number"
                min="0"
                max="2000"
                step="1"
                class="w-20 rounded-lg border border-border bg-background px-2.5 py-1 text-right text-sm font-bold tabular-nums text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <span class="text-xs font-medium text-muted">€</span>
            </div>
          </div>
          <div class="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
            <span>Remplacez par le devis constaté pour vos dates.</span>
            <button
              v-if="comparison.normalizedInput.isCustomPrivatePrice"
              type="button"
              class="font-semibold text-primary underline hover:no-underline"
              @click="resetPrivatePrice"
            >
              Réinitialiser ({{ formatEur(defaultPrivateForDays) }})
            </button>
          </div>
        </div>
      </div>

      <!-- Panneau des résultats -->
      <div id="calculateur-resultats" class="flex flex-col justify-between space-y-4 lg:col-span-7">
        <!-- Bandeau de périmètre toujours visible juste au-dessus du verdict -->
        <div class="rounded-xl border border-primary-200 bg-primary-50/70 px-4 py-2.5 text-xs text-primary">
          <p class="font-bold">
            Périmètre actif : {{ comparison.scopeSummary }}
          </p>
          <p class="mt-0.5 text-[11px] text-muted">
            {{ comparison.shuttleScopeNote }}
          </p>
        </div>

        <!-- Verdict dynamique honnête -->
        <div
          v-if="comparison.comparableWithShuttle"
          class="rounded-xl border border-savings-200 bg-savings-50 p-4"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-savings-solid px-2.5 py-0.5 text-xs font-bold text-white">
              Le moins cher selon nos estimations
            </span>
            <span
              v-if="comparison.savingsVsSecondBest > 0"
              class="text-xs font-bold text-savings-dark"
            >
              −{{ formatEur(comparison.savingsVsSecondBest) }} vs 2e option
            </span>
          </div>
          <p class="mt-2 text-base font-bold text-foreground sm:text-lg">
            {{ comparison.cheapest.label }} :
            <span class="text-savings-dark">{{ formatEur(comparison.cheapest.totalPrice) }}</span>
          </p>
          <p class="mt-1 text-xs leading-relaxed text-muted">
            Pour {{ comparison.normalizedInput.adults }} adulte{{ comparison.normalizedInput.adults > 1 ? 's' : '' }}{{
              comparison.normalizedInput.children > 0
                ? ` et ${comparison.normalizedInput.children} enfant${comparison.normalizedInput.children > 1 ? 's' : ''}`
                : ''
            }} sur {{ comparison.normalizedInput.days }} jour{{ comparison.normalizedInput.days > 1 ? 's' : '' }}
            (trajet voiture A/R estimé à {{ formatEur(comparison.carTripCost) }} inclus sur les parkings),
            <template v-if="comparison.savingsVsSecondBest > 0 && comparison.secondBest">
              cela représente environ
              <strong class="text-foreground">{{ formatEur(comparison.savingsVsSecondBest) }} d’économie estimée</strong>
              par rapport à la deuxième option la moins chère ({{ comparison.secondBest.label }} :
              <strong class="text-foreground">{{ formatEur(comparison.secondBest.totalPrice) }}</strong>).
            </template>
            <template v-else-if="comparison.secondBest">
              le montant estimé est équivalent à la deuxième option ({{ comparison.secondBest.label }}).
            </template>
          </p>
        </div>

        <!-- Verdict en mode Stationnement seul : ne compare PAS de fausse économie face à l'Aérobus -->
        <div
          v-else
          class="rounded-xl border border-border bg-warm p-4"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-white">
              Comparaison stationnement seul
            </span>
            <button
              type="button"
              class="text-xs font-semibold text-primary underline hover:no-underline"
              @click="carMode = 'thermal'"
            >
              Inclure le trajet voiture pour comparer à {{ shuttleShortName }} →
            </button>
          </div>
          <p class="mt-2 text-sm font-bold text-foreground sm:text-base">
            Option de stationnement la plus basse : {{ comparison.cheapest.label }}
            ({{ formatEur(comparison.cheapest.totalPrice) }})
          </p>
          <p class="mt-1 text-xs leading-relaxed text-muted">
            Le trajet voiture étant exclu dans ce mode, {{ shuttleShortName }} A/R est affiché à titre de repère
            hors classement : activez le mode thermique ou électrique pour comparer équitablement
            voiture et navette.
          </p>
        </div>

        <!-- Cartes des options comparables -->
        <div class="space-y-2.5">
          <div
            v-for="option in comparison.options"
            :key="option.id"
            class="grid gap-3 rounded-xl border p-4 transition sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4"
            :class="
              option.isCheapest
                ? 'border-savings bg-savings-50/40 ring-1 ring-savings/30'
                : option.excludedFromRanking
                  ? 'border-dashed border-border bg-surface/60'
                  : 'border-border bg-background'
            "
          >
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-sm font-bold text-foreground sm:text-base">
                  {{ option.label }}
                </h3>
                <span
                  v-if="option.isCheapest"
                  class="rounded-full bg-savings-solid px-2.5 py-0.5 text-[11px] font-bold text-white"
                >
                  Meilleur prix
                </span>
              </div>
              <p class="mt-0.5 text-xs font-medium text-muted-light">
                {{ option.excludedFromRanking ? `${option.badgeLabel} • Hors classement (trajet voiture exclu)` : option.badgeLabel }}
              </p>
              <p class="mt-0.5 text-xs text-muted">
                {{ option.subtitle }}
              </p>
              <p v-if="option.carTripCost > 0" class="mt-1 text-[11px] text-muted">
                Dont {{ formatEur(option.basePrice) }} de parking + {{ formatEur(option.carTripCost) }} de trajet A/R
              </p>
            </div>

            <div class="flex items-center justify-between gap-4 border-t border-border/60 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
              <div class="text-left sm:w-28 sm:text-right">
                <p class="text-2xl font-bold leading-tight tabular-nums text-foreground">
                  {{ formatEur(option.totalPrice) }}
                </p>
                <p
                  v-if="!option.isCheapest && option.diffFromCheapest !== null && option.diffFromCheapest > 0"
                  class="mt-0.5 text-xs font-medium tabular-nums text-muted"
                >
                  +{{ formatEur(option.diffFromCheapest) }}
                </p>
              </div>
              <div class="w-44 shrink-0 sm:w-48">
                <AffiliateCTA
                  :affiliate-key="option.affiliateKey"
                  :label="option.ctaLabel"
                  :airport="airport.slug"
                  :placement="`${placement}_${option.id}`"
                  :variant="option.isCheapest ? 'cta' : 'outline'"
                  size="sm"
                  full-width
                />
              </div>
            </div>
          </div>

          <!-- Carte séparée offre longue durée variable (P4 BVA / Super Éco MRS) : exclue du classement -->
          <div class="grid gap-3 rounded-xl border border-dashed border-primary-200 bg-surface/80 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4">
            <div class="min-w-0">
              <h3 class="text-sm font-bold text-foreground sm:text-base">
                {{ comparison.p4Reference.label }}
              </h3>
              <p class="mt-0.5 text-xs font-medium text-muted-light">
                Tarif variable en ligne • Exclu du classement
              </p>
              <p class="mt-0.5 text-xs text-muted">
                {{ comparison.p4Reference.subtitle }}
              </p>
              <p
                v-if="comparison.p4Reference.minDays && comparison.normalizedInput.days < comparison.p4Reference.minDays"
                class="mt-1 text-[11px] font-medium text-muted"
              >
                Offre non disponible pour {{ comparison.normalizedInput.days }} jour{{ comparison.normalizedInput.days > 1 ? 's' : '' }}
                (durée minimale requise : {{ comparison.p4Reference.minDays }} jours).
              </p>
              <p
                v-else-if="comparison.p4Reference.variablePriceHint"
                class="mt-1 text-[11px] text-muted"
              >
                {{ comparison.p4Reference.notes }}
              </p>
              <p v-else class="mt-1 text-[11px] text-muted">
                Barème public de dépassement ({{ comparison.normalizedInput.days }} j) :
                {{ formatEur(comparison.p4Reference.overstayReferencePrice) }} (non réservable ; prix en ligne selon vos dates).
              </p>
            </div>

            <div class="flex items-center justify-between gap-4 border-t border-border/60 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
              <div class="text-left sm:w-28 sm:text-right">
                <p
                  v-if="comparison.p4Reference.minDays && comparison.normalizedInput.days < comparison.p4Reference.minDays"
                  class="text-xs font-bold leading-snug text-muted"
                >
                  {{ comparison.p4Reference.minDays }} j minimum
                </p>
                <p v-else class="text-sm font-bold leading-snug text-primary">
                  Prix selon vos dates
                </p>
              </div>
              <div class="w-44 shrink-0 sm:w-48">
                <AffiliateCTA
                  :affiliate-key="comparison.p4Reference.affiliateKey"
                  :label="comparison.p4Reference.ctaLabel"
                  :airport="airport.slug"
                  :placement="`${placement}_official_p4`"
                  variant="outline"
                  size="sm"
                  full-width
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Mention obligatoire sous le résultat -->
        <p class="rounded-lg bg-warm px-3.5 py-2.5 text-xs leading-relaxed text-muted">
          Relevé des grilles officielles et {{ shuttleShortName }} vérifié le {{ comparison.lastVerifiedFr }}.
          L’hypothèse parking privé est modifiable selon votre devis et {{ comparison.p4Reference.label }} varie selon les dates.
          Classement établi uniquement d’après le montant total estimé, indépendamment de nos
          partenariats.
        </p>
      </div>
    </div>
  </section>
</template>
