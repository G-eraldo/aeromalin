<script setup>
import { AFFILIATES } from '#shared/data/affiliates'
import { OFFICIAL_REL } from '~/config/affiliates'
import { EDITORIAL_YEAR } from '~/config/site'
import { calculateOfficialParkingPrice, calculatePrivateParkingEstimate, formatDuration, formatEur } from '~/utils/calculator'

const flibcoActive = AFFILIATES['flibco-bva'].status === 'active'

const { result, airport, open } = useBeauvaisBudget()
const transfer = airport.privateTransfers.find(item => item.id === 'welcome_pickups_bva')
const [a01, a04, flibco] = ['aerobus-a01', 'aerobus-a04', 'flibco-paris'].map(id => airport.shuttles.find(line => line.id === id))
const weekPrice = id => formatEur(calculateOfficialParkingPrice(airport.officialParkings.find(lot => lot.id === id), 7))
const photo = option => option.bus ? { file: 'card-navette', height: 472, alt: 'Autocar express devant le terminal de l’aéroport' }
  : option.privateLot ? { file: 'card-parking', height: 560, alt: 'Parking de plein air face au terminal de l’aéroport' }
    : { file: 'card-p4-acces', height: 472, alt: 'Accès à pied entre le parking et le terminal' }
const breadcrumbs = [{ label: 'Accueil', to: '/' }, { label: 'Paris-Beauvais (BVA)', to: '/paris-beauvais' }]
const guides = [
  ['hotels', 'Hôtels près de Beauvais-Tillé', 'Comparer la nuit, le parking et le transfert au terminal.'],
  ['parking-p4', 'Parking P4 · Accès à pied et tarifs', 'Prix en ligne relevés, 10 min de marche sans navette et réservation en ligne obligatoire.'],
  ['parking-sans-cles', 'Où stationner en gardant ses clés ?', 'Parkings officiels, options privées et précautions chez un particulier.'],
  ['avis-jt-parking', 'JT Parking Beauvais', 'Clés, navette, horaires, annulation et alternatives chiffrées.'],
  ['avis-air-parking', 'Air Parking BVA', 'Navette, clés, prix et comparaison avec le P4, le P3 et l’Aérobus.']
]
useAeroSeo({
  title: `Accès Aéroport Paris-Beauvais (${EDITORIAL_YEAR}) : Guide & Transports`,
  description: 'Préparez votre départ de Beauvais-Tillé. Comparez les parkings privés et officiels, les navettes depuis Paris et les transferts pour les vols matinaux.',
  path: '/paris-beauvais',
  schemaType: 'webpage',
  dateModified: airport.lastVerified
})
</script>

<template>
  <div>
    <AccessHero :width="560" :height="164" alt="Paris et la tour Eiffel vus depuis la Seine" image="paris.svg" :breadcrumbs="breadcrumbs">
      Accès à l’aéroport <br><span class="text-primary">Paris-Beauvais (BVA)</span>
      <template #description>Navettes, parkings et transferts : à partir d’environ {{ formatDuration(a01.durationMin) }} de Paris, hors bouchons.</template>
    </AccessHero>
    <div class="am-wrap">
      <QuickBudget />
      <div class="mt-8 mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="am-title">{{ result.comparableWithShuttle ? 'Budget pour ' + result.group : 'Parking pour ' + result.duration }}</h2>
          <p class="mt-1 text-sm text-muted">{{ result.comparableWithShuttle ? result.duration + ' · ' : '' }}{{ result.scope }}</p>
        </div>
        <p class="text-xs text-muted">Tarifs de référence du {{ result.lastVerifiedFr }}</p>
      </div>
      <div class="grid gap-5 md:grid-cols-2">
        <article v-for="option in result.pair" :key="option.id" class="am-card flex flex-col" :class="{ 'border-savings': option.isCheapest }">
          <div
            class="am-photo grow p-5 sm:p-6" :class="{ best: option.isCheapest }">
            <img :src="'/images/' + photo(option).file + '.webp'" :alt="photo(option).alt" width="840" :height="photo(option).height" loading="lazy">
            <h3 class="text-lg font-bold text-primary">{{ option.label }}</h3>
            <strong class="my-1 block text-3xl tracking-tight">{{ option.total }}</strong>
            <p class="max-w-[72%] text-sm text-muted">{{ option.detail }}</p>
            <p v-if="result.comparableWithShuttle" class="mt-1 text-sm font-semibold text-primary">{{ option.each }} par personne</p>
          </div>
          <div class="p-4 sm:p-5">
            <div v-if="option.bus" class="flex flex-wrap gap-2">
              <AffiliateCTA affiliate-key="aerobus_official" placement="hub_aerobus" variant="outline" label="Aérobus" class="grow" />
              <AffiliateCTA v-if="flibcoActive" affiliate-key="flibco-bva" placement="hub_flibco" variant="outline" :label="'Flibco, dès ' + formatEur(flibco.adultOneWayMin) + ' l’aller'" class="grow" />
              <a v-else :href="flibco.sourceUrl" target="_blank" :rel="OFFICIAL_REL" class="inline-flex grow items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface">
                <span>Flibco, dès {{ formatEur(flibco.adultOneWayMin) }} l’aller</span>
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" /></svg>
              </a>
            </div>
            <AffiliateCTA v-else :affiliate-key="option.affiliateKey" placement="hub_parking" variant="outline" full-width :label="option.privateLot ? undefined : 'Voir les parkings P3 et P4'" />
            <NuxtLink class="am-link mt-4 block text-sm" :to="'/paris-beauvais/' + (option.bus ? 'navette-paris' : option.privateLot ? 'parking' : 'parking-p4')">
              {{ option.bus ? 'Comparer les navettes et les arrêts' : option.privateLot ? 'Comparer les parkings privés et officiels' : 'Accès et tarifs du P4' }} →
            </NuxtLink>
          </div>
        </article>
      </div>
      <div class="am-strip">
        <div>
          <div aria-live="polite">
            <p class="font-bold text-primary">{{ result.verdict }}</p>
            <p v-if="result.tip" class="mt-1">{{ result.tip }}</p>
          </div>
          <p class="mt-1 text-xs text-muted">{{ result.comparableWithShuttle ? 'Une voiture pour le groupe. Écart estimé avant arrondi. ' + result.shuttleScopeNote : 'Prix par voiture, hors trajet.' }}</p>
        </div>
        <button class="am-link" @click="open = true">Détail du calcul →</button>
      </div>
      <AffiliateDisclosure class="mt-3" />
      <div v-if="transfer" class="am-strip">
        <div>
          <b>Besoin d’un transfert porte-à-porte ?</b>
          <p class="mt-1 text-muted">Aéroport de Beauvais → Paris · Exemple à {{ formatEur(transfer.example.price) }} pour {{ transfer.example.passengers }} passagers, en journée.</p>
          <NuxtLink class="am-link" to="/paris-beauvais/navette-paris#transfert-prive">Comparer les transferts →</NuxtLink>
        </div>
        <div>
          <AffiliateCTA :affiliate-key="transfer.id" label="Devis Welcome Pickups" placement="hub_private_transfer" variant="outline" />
          <p class="mt-1 text-xs text-muted">Lien affilié, sans surcoût pour vous.</p>
        </div>
      </div>
      <section class="mt-9">
        <h2 class="am-title">Comment se rendre à l’aéroport de Beauvais ?</h2>
        <div class="mt-4 grid gap-5 text-sm leading-relaxed text-muted md:grid-cols-3">
          <div>
            <h3 class="mb-1 text-base font-bold text-primary">En navette depuis Paris</h3>
            <p>L’Aérobus part de Porte Maillot (A01, {{ formatEur(a01.adultReturn) }} A/R) et de La Villette (A04, {{ formatEur(a04.adultReturn) }} A/R). Flibco dessert Saint-Denis Université dès {{ formatEur(flibco.adultOneWayMin) }} l’aller. <NuxtLink class="am-link" to="/paris-beauvais/navette-paris">Prix et durée des navettes →</NuxtLink></p>
          </div>
          <div>
            <h3 class="mb-1 text-base font-bold text-primary">En voiture</h3>
            <p>Pour 7 jours, comptez environ {{ formatEur(calculatePrivateParkingEstimate(airport.privateParkingEstimate, 7)) }} en parking privé avec navette et {{ weekPrice('p3') }} en ligne au P3 comme au P4, ou {{ weekPrice('p1-p2') }} aux P1 et P2. <NuxtLink class="am-link" to="/paris-beauvais/parking">Comparer les parkings →</NuxtLink></p>
          </div>
          <div>
            <h3 class="mb-1 text-base font-bold text-primary">En TER, taxi ou VTC</h3>
            <p>Le TER relie Paris-Nord à la gare de Beauvais ; il faut ensuite un bus local ou un taxi jusqu’au terminal. Un VTC évite les correspondances, surtout la nuit ou avec des bagages. <NuxtLink class="am-link" to="/paris-beauvais/navette-paris#transfert-prive">Voir les transferts privés →</NuxtLink></p>
          </div>
        </div>
      </section>
      <h2 class="am-title mt-9 mb-4">Préparer son départ</h2>
      <div class="grid gap-5 md:grid-cols-2">
        <NuxtLink to="/paris-beauvais/vol-matinal" class="relative isolate flex min-h-44 flex-col justify-center overflow-hidden rounded-2xl bg-slate-900 p-6 text-white hover:underline">
          <img src="/images/card-vol-matinal.webp" alt="Avion sur le tarmac au lever du jour" width="840" height="472" loading="lazy" class="absolute inset-0 -z-10 size-full object-cover">
          <span class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#061c30ef,transparent)]" aria-hidden="true" />
          <strong class="text-xl">Arriver à Beauvais à 4 h</strong>
          <span>Préparer mon départ matinal →</span>
        </NuxtLink>
        <div class="divide-y">
          <NuxtLink v-for="[slug, label, text] in guides" :key="slug" :to="'/paris-beauvais/' + slug" class="group flex items-center justify-between gap-3 py-3 text-sm">
            <span><b class="am-link group-hover:underline">{{ label }}</b><span class="block text-xs text-muted">{{ text }}</span></span> <span class="text-primary" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
