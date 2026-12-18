<script setup>
const { trip, open } = useBeauvaisBudget()
</script>

<template>
  <form class="am-card relative -mt-12 grid grid-cols-2 items-center gap-3 p-4 shadow-lg shadow-primary/5 sm:p-6 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:gap-5" @submit.prevent="open = true">
    <div class="col-span-2 lg:col-span-1">
      <h2 class="text-lg font-bold tracking-tight sm:text-xl">Estimer mon budget</h2>
      <p class="text-sm text-muted">Paris ↔ Beauvais · Aller-retour</p>
    </div>
    <select v-model.number="trip.adults" class="am-input h-12" aria-label="Nombre d’adultes">
      <option v-for="n in 6" :key="n" :value="n">{{ n }} adulte{{ n > 1 ? 's' : '' }}</option>
    </select>
    <TripDays class="h-12" />
    <button class="am-cta col-span-2 h-12 lg:col-span-1">Affiner mon calcul →</button>
  </form>
</template>
