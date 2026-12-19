<script setup>
import { EDITORIAL_YEAR } from '~/config/site'

const route = useRoute()
const { bannerOpen, read } = useConsent()
const { trackAffiliateClick, trackCalculatorResult } = useTracking()
const { airport, trip, result, open } = useBeauvaisBudget()

function trackFooterAirHelp() {
  if (!airport.flightCompensationKey) return
  trackAffiliateClick({
    airport: airport.slug,
    merchant: airport.flightCompensationKey,
    pageType: route.path.split('/').filter(Boolean).pop() ?? 'accueil',
    placement: 'footer_airhelp'
  })
}
const dialog = ref(null)
const links = [
  ['Accueil', '/', 'M3 10 12 3 21 10V21H15V14H9V21H3Z'],
  ['Beauvais', '/paris-beauvais', 'M2 14l2-2 4 1 4-4-9-5 2-2 11 3 3-3q4-2 3 2l-4 4 3 11-2 2-5-9-4 4 1 4-2 2-3-5z'],
  ['Parkings', '/paris-beauvais/parking', 'M3 3H21V21H3ZM10 17V7h3a3 3 0 0 1 0 6h-3'],
  ['Navettes', '/paris-beauvais/navette-paris', 'M4 17V5Q4 2 12 2T20 5V17Q20 19 18 19H6Q4 19 4 17M4 7H20M4 13H20M7 16h1M16 16h1M6 19V22M18 19V22']
]
watch(() => route.fullPath, () => { open.value = false })
watch(open, visible => {
  if (visible) dialog.value.showModal()
  else dialog.value.close()
}, { flush: 'post' })

// Un seul événement pour les champs synchronisés, même lorsque le dialogue est ouvert.
// Observe la saisie, pas le résultat : changer de page peut changer le mode sans action du visiteur.
watch(trip, (_, __, onCleanup) => {
  if (!import.meta.client || !read()?.analytics) return
  if (!open.value && /^\/paris-beauvais\/hotels\/?$/.test(route.path)) return
  const { normalizedInput: { adults, children, days, carMode }, cheapest } = result.value
  const timer = setTimeout(() => trackCalculatorResult({
    airport: airport.slug, adults, children, days, carMode, cheapestOption: cheapest.id
  }), 600)
  onCleanup(() => clearTimeout(timer))
}, { deep: true })
</script>

<template>
  <div class="flex min-h-screen flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
    <header class="sticky top-0 z-40 border-b bg-white">
      <div class="am-wrap flex h-16 items-center justify-between md:h-[76px]">
        <AeroLogo />
        <nav aria-label="Navigation principale" class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-white px-1 pt-1 pb-[calc(.25rem+env(safe-area-inset-bottom))] md:static md:flex md:gap-4 md:border-0 md:p-0 lg:gap-8">
          <NuxtLink
v-for="[label, to, icon] in links" :key="to" :to="to"
            class="flex flex-col items-center gap-1 rounded-lg py-1 text-xs font-semibold hover:text-primary md:text-sm"
            :class="route.path === to ? 'bg-primary-50 text-primary md:bg-transparent md:underline md:underline-offset-8' : 'text-muted'">
            <svg class="size-5 md:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path :d="icon" /></svg>
            {{ label }}
          </NuxtLink>
        </nav>
        <button class="am-cta px-3 text-xs sm:text-sm" @click="open = true">Calculer mon budget <span class="hidden sm:inline">→</span></button>
      </div>
    </header>
    <main class="flex-1"><slot /></main>
    <footer class="mt-10 border-t bg-primary-50 py-7 text-sm">
      <div class="am-wrap">
        <div class="grid grid-cols-2 gap-6 lg:grid-cols-[1.2fr_1fr_1fr_1.3fr]">
          <div class="col-span-2 lg:col-span-1">
            <AeroLogo />
            <p class="mt-2 text-muted">Voyagez malin, dès le départ.</p>
          </div>
          <div class="flex flex-col items-start gap-2">
            <strong>Paris-Beauvais</strong>
            <NuxtLink v-for="[label,to] in links.slice(1)" :key="to" class="am-link" :to="to">{{ label === 'Beauvais' ? 'Guide de l’aéroport' : label }}</NuxtLink>
            <NuxtLink class="am-link" to="/paris-beauvais/parking-sans-cles">Garder ses clés</NuxtLink>
            <NuxtLink class="am-link" to="/paris-beauvais/avis-jt-parking">JT Parking Beauvais</NuxtLink>
            <NuxtLink class="am-link" to="/paris-beauvais/avis-air-parking">Air Parking BVA</NuxtLink>
            <NuxtLink class="am-link" to="/aeroports">Aéroports</NuxtLink>
          </div>
          <div class="flex flex-col items-start gap-2">
            <strong>Votre voyage</strong>
            <NuxtLink class="am-link" to="/outils">Calculateur complet</NuxtLink>
            <NuxtLink class="am-link" to="/paris-beauvais/vol-matinal">Vol tôt le matin</NuxtLink>
            <AffiliateLink v-if="airport.flightCompensationKey" :slug="airport.flightCompensationKey" placement="footer_airhelp" class="am-link" @click="trackFooterAirHelp" @auxclick.middle="trackFooterAirHelp">Vol retardé ou annulé ? Vérifier mon éligibilité à une indemnisation →</AffiliateLink>
          </div>
          <div class="col-span-2 flex flex-col items-start gap-2 lg:col-span-1">
            <strong>Informations</strong>
            <NuxtLink class="am-link" to="/a-propos">À propos et méthodologie →</NuxtLink>
            <NuxtLink class="am-link" to="/mentions-legales">Mentions légales et confidentialité →</NuxtLink>
            <button class="am-link" @click="bannerOpen = true">Gérer mes cookies</button>
          </div>
        </div>
        <div class="mt-6 flex flex-wrap justify-between gap-2 border-t pt-4 text-xs text-muted">
          <span>© {{ EDITORIAL_YEAR }} AeroMalin · Site éditorial indépendant, non affilié à la SAGEB ni à l’aéroport Paris-Beauvais.</span>
          <NuxtLink to="/a-propos" class="am-link">Certains liens sont affiliés sans surcoût pour vous. En savoir plus →</NuxtLink>
        </div>
      </div>
    </footer>
    <dialog
ref="dialog" class="m-auto max-h-[92dvh] w-[96%] max-w-5xl overscroll-contain rounded-2xl p-3 backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm sm:p-6"
      aria-labelledby="budget-title" @close="open = false">
      <div class="sticky -top-3 z-10 mb-3 flex items-center justify-between gap-2 bg-white py-2 sm:-top-6">
        <h2 id="budget-title" class="text-xl font-bold sm:text-2xl">{{ result.comparableWithShuttle ? 'Mon budget Paris ↔ Beauvais' : 'Mon parking à Beauvais' }}</h2>
        <button class="size-9 shrink-0 rounded-full bg-primary-50 text-xl" aria-label="Fermer" @click="open = false">×</button>
      </div>
      <LazyAirportCalculator v-if="open" :airport="airport" placement="budget_dialog" />
    </dialog>
    <ClientOnly><ConsentBanner v-if="bannerOpen" /></ClientOnly>
  </div>
</template>
