<script setup>
import { calculateOfficialParkingPrice, calculatePrivateParkingEstimate, formatDateFr, formatEur } from '~/utils/calculator'

const { result, airport, days } = useBeauvaisBudget()
const walking = ref(false)
const official = ['p4', 'p3', 'p1-p2'].map(id => airport.officialParkings.find(p => p.id === id))
const names = { p4: 'P4 · Longue durée', p3: 'P3', 'p1-p2': 'P1 / P2' }
const durations = [1, 3, 7, 14]
const grid = [
  {
    label: 'Privé',
    note: 'Estimation',
    prices: durations.map(n => '≈ ' + formatEur(calculatePrivateParkingEstimate(airport.privateParkingEstimate, n)))
  },
  ...official.map(lot => ({
    label: names[lot.id].split(' · ')[0],
    note: 'En ligne',
    prices: durations.map(n => formatEur(calculateOfficialParkingPrice(lot, n)))
  }))
]
</script>

<template>
  <section>
    <div class="my-5 flex flex-wrap items-center justify-between gap-3">
      <h2 class="am-title">Prix des parkings à l’aéroport de Beauvais</h2>
      <TripDays class="sm:max-w-44" />
    </div>
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div class="am-tabs">
        <button :aria-pressed="!walking" @click="walking = false">Tous les parkings</button>
        <button :aria-pressed="walking" @click="walking = true">À pied uniquement</button>
      </div>
      <p class="text-sm text-muted">Par voiture, hors trajet · Tarifs officiels du {{ formatDateFr(official[0].verifiedAt) }}</p>
    </div>
    <div class="am-card">
      <table class="am-table" aria-label="Comparatif des parkings">
        <thead><tr><th scope="col">Parking</th><th scope="col">Accès au terminal</th><th scope="col">Pour {{ days }} jour{{ days > 1 ? 's' : '' }}</th><th scope="col">Disponibilités</th></tr></thead>
        <tbody>
          <tr v-if="!walking">
            <td><b>Parking privé</b><small>{{ result.normalizedInput.isCustomPrivatePrice ? 'Votre devis' : 'Estimation hors pics saisonniers' }}</small></td>
            <td>Navette incluse · Les conditions (horaires, remise des clés, sécurité, annulation, modification et retard) varient selon l’opérateur et doivent être vérifiées avant paiement.</td>
            <td class="whitespace-nowrap text-lg font-bold text-primary">{{ result.normalizedInput.isCustomPrivatePrice ? '' : '≈ ' }}{{ formatEur(result.normalizedInput.privateParkingBasePrice) }}</td>
            <td>
              <div class="grid gap-2">
                <AffiliateCTA :affiliate-key="airport.privateParkingEstimate.affiliateKey" variant="primary" placement="bva_parking_pillar_table_private" full-width />
                <AffiliateCTA affiliate-key="parkmundo-bva" label="ParkMundo" variant="outline" placement="bva_parking_pillar_table_private" full-width />
              </div>
            </td>
          </tr>
          <tr v-for="lot in official" :key="lot.id">
            <td><b>{{ names[lot.id] }}</b><small>Prix de base en ligne</small></td>
            <td>{{ lot.access }}</td>
            <td class="whitespace-nowrap text-lg font-bold text-primary">{{ formatEur(calculateOfficialParkingPrice(lot, days)) }}</td>
            <td><AffiliateCTA affiliate-key="official_bva_parking" label="Site officiel" variant="outline" :placement="'bva_parking_pillar_table_' + lot.id" full-width /></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="my-3 text-sm text-muted">Parkings officiels : prix de base de la réservation en ligne, relevés le {{ formatDateFr(official[0].verifiedAt) }} et variables selon les dates (barrières d’accès, éclairage et vidéosurveillance documentés par l’aéroport ; annulation jusqu’à 24 h avant l’entrée, sans modification directe). Le P4 se réserve uniquement en ligne.</p>
    <AffiliateDisclosure />
    <h3 class="mt-7 mb-3 text-lg font-bold">Tarif des parkings de Beauvais pour 1, 3, 7 et 14 jours</h3>
    <div class="am-card overflow-x-auto">
      <table class="w-full text-right text-xs sm:text-sm">
        <caption class="sr-only">Tarifs de référence par voiture hors trajet et hors devis personnalisé</caption>
        <thead class="bg-primary-50">
          <tr>
            <th scope="col" class="p-2 text-left sm:p-4">Parking</th>
            <th v-for="n in durations" :key="n" scope="col" class="px-1 sm:px-4">{{ n }} j</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in grid" :key="row.label" class="border-t">
            <th scope="row" class="p-2 text-left sm:p-4">{{ row.label }}<span class="block font-normal text-muted">{{ row.note }}</span></th>
            <td v-for="(price, i) in row.prices" :key="durations[i]" class="px-1 tabular-nums sm:px-4">{{ price }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="mt-2 text-xs text-muted">Pour trouver un parking pas cher, comparez le tarif proposé à la réservation avec ces repères, hors trajet. Pour garder ses clés, vérifiez les conditions du parking privé.</p>
  </section>
</template>
