<script setup>
import { hotels } from '~/data/airports/paris-beauvais.json'
import { formatEur, formatDateLongFr } from '~/utils/calculator'

const path = '/paris-beauvais/hotels'
const breadcrumbs = [{ label: 'Accueil', to: '/' }, { label: 'Paris-Beauvais', to: '/paris-beauvais' }, { label: 'Hôtels', to: path }]
useAeroSeo({
  title: 'Hôtels près de Beauvais-Tillé – accès à pied et parking',
  description: 'Où dormir avant un vol tôt à Beauvais ? Comparez deux hôtels, le trajet au terminal et le coût d’une nuit avec parking ou navette Aérobus.',
  path, schemaType: 'article', datePublished: '2026-12-18', dateModified: '2026-12-19'
})
const { trip, result, days } = useBeauvaisBudget()
const guests = computed(() => trip.value.adults + trip.value.children)
const minRooms = computed(() => Math.ceil(guests.value / 2))
const rooms = ref(minRooms.value)
watch(guests, () => { rooms.value = minRooms.value })
const parkingChoices = computed(() => result.value.choices.filter(item => !item.bus))
</script>

<template>
  <div class="am-wrap py-8">
    <AppBreadcrumb :items="breadcrumbs" />
    <header class="max-w-3xl">
      <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">Quel hôtel choisir près de l’aéroport de Beauvais ?</h1>
      <p class="my-4">Pour rejoindre le terminal à pied dès l’aube, privilégiez Tillé. Si vous venez en voiture, comparez le prix de la chambre et le coût du stationnement pendant votre absence.</p>
    </header>
    <div class="grid gap-4 md:grid-cols-2">
      <article v-for="hotel in hotels.items" :key="hotel.code" class="am-card flex flex-col p-5">
        <h2 class="text-xl font-bold text-primary">{{ hotel.name }}</h2>
        <p class="text-sm text-muted">{{ hotel.street }}</p>
        <p class="my-3 font-semibold">Chambre double dès {{ formatEur(hotel.price) }}</p>
        <p>{{ hotel.access }}</p>
        <p class="my-3">{{ hotel.parking }}</p>
        <div class="mt-auto">
          <AffiliateCTA affiliate-key="booking-bva" :placement="hotel.code === 'B632' ? 'bva_hotels_ibis_budget' : 'bva_hotels_ibis'" label="Voir cet hôtel sur Booking.com" full-width />
        </div>
      </article>
    </div>
    <section class="am-card my-6 p-5">
      <h2 class="am-title">Une nuit d’hôtel : avec parking ou avec navette Aérobus</h2>
      <p class="my-3">En voiture, vous conduisez au parking le matin du vol (accès à pied gratuit au P3 ou P4, ou navette incluse du privé, hors éventuels suppléments passagers). Sans voiture, comparez la nuit d’hôtel avec les billets Aérobus aller-retour du groupe.</p>
      <div class="grid grid-cols-2 gap-3 text-xs font-semibold text-muted sm:grid-cols-3">
        <label>Adultes
          <select v-model.number="trip.adults" class="am-input mt-2">
            <option v-for="n in 6" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <label>Enfants (4–11 ans)
          <select v-model.number="trip.children" class="am-input mt-2">
            <option v-for="n in 5" :key="n" :value="n - 1">{{ n - 1 }}</option>
          </select>
        </label>
        <label class="col-span-2 sm:col-span-1">Chambres doubles
          <select v-model.number="rooms" class="am-input mt-2">
            <option v-for="n in guests - minRooms + 1" :key="n" :value="minRooms + n - 1">{{ minRooms + n - 1 }}</option>
          </select>
        </label>
        <label class="col-span-2">Ligne Aérobus
          <select v-model="trip.shuttleId" class="am-input mt-2">
            <option v-for="line in result.shuttles" :key="line.id" :value="line.id">{{ line.name }} ({{ formatEur(line.adultReturn) }})</option>
          </select>
        </label>
        <label class="col-span-2 sm:col-span-1">Durée du parking<TripDays class="mt-2" /></label>
      </div>
      <div class="my-4 grid gap-4 md:grid-cols-3" aria-live="polite">
        <div v-for="lot in parkingChoices" :key="lot.id" class="rounded-xl bg-slate-50 p-4">
          <h3 class="font-bold">{{ lot.privateLot ? 'Privé avec navette' : 'P3 ou P4 à pied' }} · {{ formatEur(lot.basePrice) }}</h3>
          <p class="text-sm text-muted">{{ lot.estimate ? 'Parking estimé' : lot.privateLot ? 'Votre devis parking' : 'Tarif de référence' }} pour {{ days }} jour{{ days > 1 ? 's' : '' }}</p>
          <p v-for="hotel in hotels.items" :key="hotel.code" class="mt-3 flex flex-wrap justify-between gap-1">
            {{ hotel.name }} <strong class="text-primary">≈ {{ formatEur(hotel.price * rooms + lot.basePrice) }}</strong>
          </p>
        </div>
        <div class="rounded-xl bg-slate-50 p-4">
          <h3 class="font-bold">Sans voiture · Aérobus A/R · {{ formatEur(result.bus.totalPrice) }}</h3>
          <p class="text-sm text-muted">{{ result.group }} · {{ result.bus.detail }}</p>
          <p class="mt-2 text-sm">Transfert hors total. À pied pour l’ibis budget, ajoutez 4 € par voyageur en bus ou le prix du taxi pour l’ibis Beauvais.</p>
          <p v-for="hotel in hotels.items" :key="hotel.code" class="mt-3 flex flex-wrap justify-between gap-1">
            {{ hotel.name }} <strong class="text-primary">≈ {{ formatEur(hotel.price * rooms + result.bus.totalPrice) }}</strong>
          </p>
        </div>
      </div>
      <p class="mb-4 text-sm text-muted">Estimation pour {{ rooms }} chambre{{ rooms > 1 ? 's' : '' }} au tarif double de départ (deux personnes maximum par chambre, enfants compris, répartition à confirmer avec l’hôtel), hors taxe de séjour, repas et trajet jusqu’au parking ou à l’arrêt parisien. Sans voiture, l’ibis budget se rejoint à pied (0 €) ; pour l’ibis Beauvais à 4 km, ajoutez la Navette Express Corolis devant l’hôtel (Pass 48 h à 4 € / voyageur, 1er passage vers l’aéroport vers 04 h 37 – 04 h 38 du lundi au dimanche et jours fériés selon Corolis, vérifié le 19 décembre 2026 — vérifiez l’horaire à votre date, notamment le 1er mai) ou un taxi avant le premier passage. Tarifs hôteliers consultés le {{ formatDateLongFr(hotels.verifiedAt) }}.</p>
      <AffiliateCTA affiliate-key="booking-bva" placement="bva_hotels" label="Voir les hôtels sur Booking.com" />
      <div class="mt-4"><AffiliateDisclosure /></div>
    </section>
    <NuxtLink class="am-link" to="/paris-beauvais/vol-matinal">Préparer un départ à 4 h →</NuxtLink>
    <NuxtLink class="am-link mt-3 block" to="/paris-beauvais/parking#calculateur">Comparer les parkings avec votre devis →</NuxtLink>
    <p class="mt-6 text-sm text-muted">
      <strong>Sources</strong> · Accès et stationnement : Accor · Prix : office de tourisme de Beauvais
      <template v-for="hotel in hotels.items" :key="hotel.code">
        · <a class="am-link" :href="'https://www.visitbeauvais.fr/fiche/' + hotel.source + '/'">{{ hotel.name }}</a>
      </template>
      · Navette locale : <a class="am-link" href="https://www.corolis.fr/nos-services/se-rendre-a-laeroport/" target="_blank" rel="noopener noreferrer">Corolis</a>
    </p>
    <SiloNavCard :current-path="path" />
  </div>
</template>
