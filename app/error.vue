<script setup>
const props = defineProps({ error: { type: Object, required: true } })
const missing = computed(() => (props.error.status ?? props.error.statusCode) === 404)
const links = [
  ['/paris-beauvais/parking', 'Parkings à Beauvais', 'Parking privé ou officiel : comparez les prix.'],
  ['/paris-beauvais/navette-paris', 'Navettes depuis Paris', 'Aérobus, Flibco et TER : prix et arrêts.'],
  ['/paris-beauvais/hotels', 'Hôtels près de l’aéroport', 'Dormir sur place avant un vol matinal.']
]
useHead({
  title: () => (missing.value ? 'Page introuvable' : 'Erreur') + ' | AeroMalin',
  meta: [{ name: 'robots', content: 'noindex' }]
})
</script>

<template>
  <NuxtLayout>
    <AccessHero :width="1440" :height="810" alt="" image="hero-depart.webp">
      {{ missing ? 'Cette page a' : 'Petit retard' }} <br><span class="text-primary">{{ missing ? 'raté son vol' : 'technique' }}</span>
      <template #description>
        {{ missing ? 'Erreur 404 : l’adresse est incorrecte ou la page n’existe plus.' : 'Une erreur est survenue. Rechargez la page ou revenez à l’accueil.' }}
      </template>
    </AccessHero>
    <div class="am-wrap">
      <section class="am-card relative -mt-12 p-5 shadow-lg shadow-primary/5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-lg font-bold tracking-tight sm:text-xl">Où souhaitez-vous aller ?</h2>
          <NuxtLink class="am-cta" to="/">Retour à l’accueil →</NuxtLink>
        </div>
        <div class="mt-5 grid gap-3 md:grid-cols-3">
          <NuxtLink v-for="[to, label, text] in links" :key="to" :to="to" class="group rounded-xl border p-4 text-sm hover:bg-primary-50">
            <b class="am-link group-hover:underline">{{ label }} →</b>
            <span class="mt-1 block text-muted">{{ text }}</span>
          </NuxtLink>
        </div>
      </section>
    </div>
  </NuxtLayout>
</template>
