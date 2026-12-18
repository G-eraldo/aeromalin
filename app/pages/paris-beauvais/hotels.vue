<script setup>
import { hotels } from '~/data/airports/paris-beauvais.json'
import { formatEur, formatDateLongFr } from '~/utils/calculator'

const path = '/paris-beauvais/hotels'
const breadcrumbs = [{ label: 'Accueil', to: '/' }, { label: 'Paris-Beauvais', to: '/paris-beauvais' }, { label: 'Hôtels', to: path }]
useAeroSeo({
  title: 'Hôtels près de Beauvais-Tillé – accès à pied et parking',
  description: 'Où dormir avant un vol tôt à Beauvais ? Comparez deux hôtels, le trajet au terminal et le coût d’une nuit avec parking pour votre durée de voyage.',
  path, schemaType: 'article', datePublished: '2026-12-18', dateModified: '2026-12-18'
})
const { result, days } = useBeauvaisBudget()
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
      <h2 class="am-title">Une nuit et le parking pendant le voyage</h2>
      <p class="my-3">Le matin du vol, vous conduisez au parking. Le transfert au terminal coûte alors 0 € à pied depuis le P3 ou P4, ou avec la navette incluse du privé. Vérifiez ses horaires et les éventuels suppléments par passager.</p>
      <div class="max-w-xs"><label>Durée du parking après la nuit<TripDays /></label></div>
      <div class="my-4 grid gap-4 md:grid-cols-2" aria-live="polite">
        <div v-for="lot in result.choices.filter(item => !item.bus)" :key="lot.id" class="rounded-xl bg-slate-50 p-4">
          <h3 class="font-bold">{{ lot.privateLot ? 'Privé avec navette' : 'P3 ou P4 à pied' }} · {{ formatEur(lot.basePrice) }}</h3>
          <p class="text-sm text-muted">{{ lot.estimate ? 'Parking estimé' : lot.privateLot ? 'Votre devis parking' : 'Tarif de référence' }} pour {{ days }} jour{{ days > 1 ? 's' : '' }}</p>
          <p v-for="hotel in hotels.items" :key="hotel.code" class="mt-3 flex flex-wrap justify-between gap-1">
            {{ hotel.name }} <strong class="text-primary">≈ {{ formatEur(hotel.price + lot.basePrice) }}</strong>
          </p>
        </div>
      </div>
      <p class="mb-4 text-sm text-muted">Exemples pour une chambre double au tarif de départ, hors taxe de séjour, repas et trajet en voiture. Tarifs hôteliers consultés le {{ formatDateLongFr(hotels.verifiedAt) }}. Vérifiez le tarif de votre nuit et l’heure d’arrivée possible avant de réserver.</p>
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
    </p>
    <SiloNavCard :current-path="path" />
  </div>
</template>
