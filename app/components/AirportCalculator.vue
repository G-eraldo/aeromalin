<script setup>
import { commitField } from '~/utils/beauvaisBudget'
import { calculatePrivateParkingEstimate, formatEur } from '~/utils/calculator'

const props = defineProps({ airport: { type: Object, required: true }, placement: { type: String, required: true } })
const { trip, carMode, days, result, reset, open } = useBeauvaisBudget()
const modes = [['thermal', 'Thermique'], ['electric', 'Électrique']]
const cost = props.airport.carCost
const returnTickets = useState('beauvais-return-tickets', () => false)
function selectResult(option) {
  if (option.bus) returnTickets.value = true
  open.value = false
}
const estimate = computed(() => calculatePrivateParkingEstimate(props.airport.privateParkingEstimate, days.value))
const pricePerKm = computed(() => carMode.value === 'electric' ? cost.electricCostPerKm : cost.thermalCostPerKm)

function normalize(event, field) {
  commitField(trip.value, field, event.target, cost.defaultDistanceKm)
}
</script>

<template>
  <div :id="placement === 'budget_dialog' ? undefined : 'calculateur'" class="am-card grid scroll-mt-24 lg:grid-cols-[1fr_1.06fr]">
    <div class="min-w-0 p-4 sm:p-6">
      <BudgetMode class="mb-4" />
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-bold">Votre séjour</h3>
        <button class="am-link text-sm" @click="reset">Réinitialiser</button>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3 text-xs font-semibold text-muted sm:grid-cols-3">
        <label v-if="result.comparableWithShuttle">Adultes
          <select v-model.number="trip.adults" class="am-input mt-2">
            <option v-for="n in 6" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <label v-if="result.comparableWithShuttle">Enfants (4–11 ans)
          <select v-model.number="trip.children" class="am-input mt-2">
            <option v-for="n in 5" :key="n" :value="n-1">{{ n-1 }}</option>
          </select>
        </label>
        <label class="col-span-2 sm:col-span-1">Durée<TripDays class="mt-2" /></label>
      </div>
      <label v-if="result.comparableWithShuttle" class="mt-3 block text-xs font-semibold text-muted">Ligne Aérobus (0–3 ans gratuit)
        <select v-model="trip.shuttleId" class="am-input mt-2">
          <option v-for="line in result.shuttles" :key="line.id" :value="line.id">{{ line.id === 'aerobus-a01' ? 'A01 · Porte Maillot' : 'A04 · La Villette' }} ({{ formatEur(line.adultReturn) }} A/R)</option>
        </select>
      </label>
      <h3 v-if="result.comparableWithShuttle" class="mt-5 text-lg font-bold">Frais de route</h3>
      <div v-if="result.comparableWithShuttle" class="am-tabs mt-2 w-full text-xs sm:text-sm">
        <button v-for="[mode,label] in modes" :key="mode" class="!px-1" :aria-pressed="carMode === mode" @click="carMode = mode">{{ label }}</button>
      </div>
      <div v-if="result.comparableWithShuttle" class="mt-4 grid grid-cols-2 items-end gap-3 text-xs text-muted">
        <label class="font-semibold">Distance aller (km)
          <input type="number" class="am-input mt-2" min="0" max="1000" :value="trip.distanceKm" @change="normalize($event, 'distanceKm')">
        </label>
        <p>{{ formatEur(pricePerKm) }}/km et {{ formatEur(cost.tollReturn) }} de péage A/R<br><b>{{ formatEur(result.carTripCost) }} de trajet A/R</b></p>
      </div>
      <div class="mt-5 flex flex-wrap justify-between gap-1">
        <h3 class="text-lg font-bold">Parking privé</h3>
        <button v-if="result.normalizedInput.isCustomPrivatePrice" class="am-link text-sm" @click="trip.customPrivatePrice = null">Rétablir l’estimation</button>
      </div>
      <label class="mt-2 block text-xs font-semibold text-muted">Votre devis pour le séjour (€)
        <input type="number" class="am-input mt-2" min="0" max="2000" step="0.01" :placeholder="String(estimate)" :value="trip.customPrivatePrice" @change="normalize($event, 'customPrivatePrice')">
      </label>
      <p class="mt-2 text-xs text-muted">Estimation de {{ formatEur(estimate) }} avec navette. Changer la durée efface le devis.</p>
    </div>
    <div class="min-w-0 bg-primary-50 p-4 sm:p-6">
      <h3 class="text-lg font-bold">{{ result.comparableWithShuttle ? 'Budget du groupe' : 'Prix du parking' }}</h3>
      <p class="text-sm text-muted">{{ result.comparableWithShuttle ? result.group + ' · ' : '' }}{{ result.duration }}</p>
      <p aria-live="polite" class="mt-3 rounded-xl bg-white p-3 font-bold text-primary">{{ result.verdict }}</p>
      <p class="mt-2 text-sm leading-relaxed" aria-live="polite">{{ result.tip }}{{ result.comparableWithShuttle ? ' ' + result.parkingTip : '' }}</p>
      <div v-for="option in result.choices" :key="option.id" class="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        <div>
          <b class="text-sm text-primary">{{ option.label }}</b>
          <p class="text-xs text-muted">{{ option.detail }}</p>
        </div>
        <NuxtLink v-if="placement === 'budget_dialog'" class="am-link whitespace-nowrap" :to="option.bus ? '/paris-beauvais/navette-paris' : '/paris-beauvais/parking'" @click="selectResult(option)">{{ option.total }} →</NuxtLink>
        <div v-else class="flex items-center gap-3">
          <strong class="whitespace-nowrap text-primary">{{ option.total }}</strong>
          <AffiliateCTA :affiliate-key="option.affiliateKey" :label="option.bus ? 'Aérobus' : option.privateLot ? 'Voir les prix' : 'Site officiel'" :placement="placement + '_' + option.id" variant="outline" size="sm" />
        </div>
      </div>
      <p class="my-3 text-xs text-muted">{{ result.comparableWithShuttle ? result.shuttleScopeNote + ' Une voiture pour le groupe.' : 'Prix par voiture, hors trajet.' }} Écarts estimés avant arrondi.</p>
      <p v-if="placement !== 'budget_dialog'" class="mb-3 text-xs text-muted">Certains liens sont affiliés, sans surcoût pour vous. <NuxtLink class="am-link" to="/a-propos">En savoir plus →</NuxtLink></p>
      <div class="rounded-xl bg-white p-3 text-sm">
        <strong>P3 et P4 · Prix selon vos dates</strong>
        <p class="my-2 text-xs text-muted">Ils ont le même prix de base en ligne, mais l’un peut être moins cher que l’autre à vos dates.</p>
        <AffiliateCTA affiliate-key="official_bva_parking" label="Vérifier les tarifs P3 et P4" :placement="placement + '_official_p4'" variant="outline" size="sm" />
      </div>
    </div>
  </div>
</template>
