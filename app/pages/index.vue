<script setup>
const { airport, result } = useBeauvaisBudget()
const guides = [
  { path: 'parking', name: 'Parkings à Beauvais', text: 'Privés avec navette ou officiels à pied.', link: 'Comparer les parkings', image: 'card-parking' },
  { path: 'navette-paris', name: 'Navettes depuis Paris', text: 'Aérobus ou Flibco selon votre arrêt.', link: 'Comparer les navettes', image: 'card-navette' }
]
useAeroSeo({
  title: 'AeroMalin : parking ou navette pour Paris-Beauvais ?',
  description: 'Estimez votre budget pour rejoindre Paris-Beauvais en voiture ou en navette selon la durée du séjour et le nombre de voyageurs.',
  path: '/',
  schemaType: 'home'
})
</script>

<template>
  <div>
    <AccessHero :width="1440" :height="810" alt="Voyageurs face aux avions dans le terminal" image="hero-depart.webp">
      Comment rejoindre <br><span class="text-primary">Paris-Beauvais ?</span>
      <template #description>Estimez le coût du trajet depuis Paris pour tout votre groupe, en voiture ou en navette.</template>
    </AccessHero>
    <div class="am-wrap">
      <QuickBudget />
      <div class="mt-5 grid grid-cols-2 items-center gap-2 text-sm text-primary sm:mx-5 sm:grid-cols-[1fr_1fr_auto]" aria-live="polite">
        <p v-for="option in [result.car, result.bus]" :key="option.id">
          {{ option.label }} <b class="block text-lg text-foreground lg:ml-2 lg:inline">{{ option.total }}</b>
        </p>
        <NuxtLink class="am-link col-span-2 sm:col-span-1" to="/paris-beauvais">Voir le comparatif →</NuxtLink>
        <p class="col-span-full text-xs text-muted">
          {{ result.group }} · {{ result.scope }} · {{ result.car.estimate ? 'Parking privé estimé.' : result.car.privateLot ? 'Devis personnalisé.' : 'Tarif P3 sur place.' }}
          {{ result.shuttleScopeNote }}
        </p>
      </div>
      <NuxtLink class="am-card group mt-6 grid sm:grid-cols-[42%_1fr]" to="/paris-beauvais">
        <div class="min-h-32 bg-cover bg-center" style="background-image:url(/images/paris.svg)" />
        <div class="p-5 sm:p-7">
          <p class="text-sm font-semibold text-primary">À environ {{ airport.shuttles[0].durationMin }} min de Paris en navette</p>
          <h2 class="am-title mt-2">Aéroport Paris-Beauvais</h2>
          <p class="mt-2 text-muted">Choisissez votre trajet et préparez votre arrivée au terminal, même pour un vol tôt le matin.</p>
          <span class="am-link mt-4 block group-hover:underline">Découvrir le guide de Beauvais →</span>
        </div>
      </NuxtLink>
      <div class="mt-5 grid gap-5 md:grid-cols-2">
        <NuxtLink v-for="guide in guides" :key="guide.path" :to="'/paris-beauvais/' + guide.path" class="am-card am-photo group p-5 sm:p-6" :style="{ '--photo': 'url(/images/' + guide.image + '.webp)' }">
          <h2 class="text-lg font-bold text-primary sm:text-xl">{{ guide.name }}</h2>
          <p class="my-2 max-w-[65%] text-sm text-muted">{{ guide.text }}</p>
          <span class="am-link text-sm group-hover:underline">{{ guide.link }} →</span>
        </NuxtLink>
      </div>
      <div class="am-strip">
        <div>
          <b>Vous partez en voiture ?</b>
          <p class="text-xs text-muted">Lien partenaire · Une commission est possible sans surcoût pour vous.</p>
        </div>
        <AffiliateCTA affiliate-key="parkmundo-bva" label="Comparer les parkings sur ParkMundo" placement="home_parking_partner" variant="outline" />
      </div>
      <div class="am-strip">
        <div><b>Votre vol décolle tôt ?</b><p class="text-muted">Les options pour arriver à Beauvais dès 4 h du matin.</p></div>
        <NuxtLink class="am-link" to="/paris-beauvais/vol-matinal">Lire le guide →</NuxtLink>
      </div>
      <section class="mt-7 text-sm leading-relaxed text-muted">
        <h2 class="mb-1 text-lg font-bold text-foreground">Comment estimons-nous votre budget ?</h2>
        <p>Nous comparons les billets Aérobus aller-retour du groupe au coût du stationnement et du trajet en voiture, énergie et péage compris.
          Le <NuxtLink class="am-link" to="/paris-beauvais/parking-p4">parking P4</NuxtLink> reste hors classement car son prix varie selon les dates.</p>
        <p class="mt-1">Tarifs vérifiés le {{ result.lastVerifiedFr }} · <NuxtLink class="am-link" to="/a-propos">Découvrir notre méthode →</NuxtLink></p>
      </section>
    </div>
  </div>
</template>
