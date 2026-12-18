<script setup>
import { formatEur } from '~/utils/calculator'

const { result, airport, days, open } = useBeauvaisBudget()
const transfer = airport.privateTransfers.find(item => item.id === 'welcome_pickups_bva')
const flibco = airport.shuttles.find(line => line.id === 'flibco-paris')
const breadcrumbs = [{ label: 'Accueil', to: '/' }, { label: 'Paris-Beauvais (BVA)', to: '/paris-beauvais' }]
const guides = [
  ['parking-p4', 'Parking P4 · Accès à pied et tarifs'],
  ['parking-sans-cles', 'Où stationner en gardant ses clés ?'],
  ['avis-jt-parking', 'JT Parking Beauvais'],
  ['avis-air-parking', 'Air Parking BVA']
]
useAeroSeo({
  title: 'Aéroport Paris-Beauvais (BVA) – Parkings, navettes et transferts',
  description: 'Préparez votre départ de Beauvais-Tillé. Comparez les parkings privés et officiels, les navettes depuis Paris et les transferts pour les vols matinaux.',
  path: '/paris-beauvais',
  schemaType: 'webpage',
  dateModified: airport.lastVerified
})
</script>

<template>
  <div>
    <AccessHero :width="560" :height="164" alt="Paris et la tour Eiffel vus depuis la Seine" image="paris.svg" :breadcrumbs="breadcrumbs">
      Aéroport Paris-Beauvais <br><span class="text-primary">Parking ou navette ?</span>
      <template #description>À environ {{ airport.shuttles[0].durationMin }} min de Paris en navette, hors bouchons.</template>
    </AccessHero>
    <div class="am-wrap">
      <QuickBudget />
      <div class="mt-8 mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="am-title">Budget pour {{ result.group }}</h2>
          <p class="mt-1 text-sm text-muted">{{ days }} jour{{ days > 1 ? 's' : '' }} · {{ result.scope }}</p>
        </div>
        <p class="text-xs text-muted">Tarifs de référence du {{ result.lastVerifiedFr }}</p>
      </div>
      <div class="grid gap-5 md:grid-cols-2">
        <article v-for="option in [result.car, result.bus]" :key="option.id" class="am-card flex flex-col" :class="{ 'border-savings': result.comparableWithShuttle && option.isCheapest }">
          <div
            class="am-photo grow p-5 sm:p-6" :class="{ best: result.comparableWithShuttle && option.isCheapest }"
            :style="{ '--photo': option.bus ? 'url(/images/card-navette.webp)' : 'url(/images/card-parking.webp)' }">
            <h3 class="text-lg font-bold text-primary">{{ option.label }}</h3>
            <strong class="my-1 block text-3xl tracking-tight">{{ option.total }}</strong>
            <p class="max-w-[72%] text-sm text-muted">{{ option.detail }}</p>
            <p class="mt-1 text-sm font-semibold text-primary">{{ option.each }} par personne</p>
          </div>
          <div class="p-4 sm:p-5">
            <div v-if="option.bus" class="flex flex-wrap gap-2">
              <AffiliateCTA affiliate-key="aerobus_official" placement="hub_aerobus" variant="outline" label="Aérobus" class="grow" />
              <AffiliateCTA affiliate-key="flibco-bva" placement="hub_flibco" variant="outline" :label="'Flibco, dès ' + formatEur(flibco.adultOneWayMin) + ' l’aller'" class="grow" />
            </div>
            <AffiliateCTA v-else :affiliate-key="option.affiliateKey" placement="hub_parking" variant="outline" full-width :label="option.privateLot ? 'Voir les offres ParkMundo' : 'Voir le parking P3'" />
            <NuxtLink class="am-link mt-4 block text-sm" :to="option.bus ? '/paris-beauvais/navette-paris' : '/paris-beauvais/parking'">
              {{ option.bus ? 'Comparer les navettes et les arrêts' : 'Comparer les parkings privés et officiels' }} →
            </NuxtLink>
          </div>
        </article>
      </div>
      <div class="am-strip" :class="{ 'bg-savings-50': result.comparableWithShuttle }">
        <div>
          <p class="font-bold" :class="result.comparableWithShuttle ? 'text-savings-dark' : 'text-primary'" aria-live="polite">{{ result.verdict }}</p>
          <p class="mt-1 text-xs text-muted">Une voiture pour le groupe. <span v-if="result.comparableWithShuttle">Écart estimé avant arrondi.</span> P4 hors classement. {{ result.shuttleScopeNote }}</p>
        </div>
        <button class="am-link" @click="open = true">Détail du calcul →</button>
      </div>
      <AffiliateDisclosure class="mt-3" />
      <div class="am-strip">
        <div>
          <b>Besoin d’un transfert porte-à-porte ?</b>
          <p class="mt-1 text-muted">Aéroport de Beauvais → Paris · Exemple pour {{ transfer.example.passengers }} passagers, en journée.</p>
          <NuxtLink class="am-link" to="/paris-beauvais/navette-paris#transfert-prive">Comparer les transferts →</NuxtLink>
        </div>
        <div>
          <AffiliateCTA :affiliate-key="transfer.id" label="Devis Welcome Pickups" placement="hub_private_transfer" variant="outline" />
          <p class="mt-1 text-xs text-muted">Lien affilié, sans surcoût pour vous.</p>
        </div>
      </div>
      <h2 class="am-title mt-9 mb-4">Préparer son départ</h2>
      <div class="grid gap-5 md:grid-cols-2">
        <NuxtLink to="/paris-beauvais/vol-matinal" class="flex min-h-44 flex-col justify-center rounded-2xl bg-cover bg-center p-6 text-white hover:underline" style="background-image:linear-gradient(90deg,#061c30ef,transparent),url(/images/card-vol-matinal.webp)">
          <strong class="text-xl">Arriver à Beauvais à 4 h</strong>
          <span>Préparer mon départ matinal →</span>
        </NuxtLink>
        <div class="divide-y">
          <NuxtLink v-for="[slug,label] in guides" :key="slug" :to="'/paris-beauvais/' + slug" class="am-link flex justify-between py-3 text-sm">{{ label }} <span>→</span></NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
