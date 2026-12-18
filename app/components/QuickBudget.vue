<script setup>
const { trip, open, result } = useBeauvaisBudget()
</script>

<template>
  <form class="am-card relative -mt-12 grid grid-cols-2 items-center gap-3 p-4 shadow-lg shadow-primary/5 sm:p-6 lg:gap-5" :class="result.comparableWithShuttle ? 'lg:grid-cols-[1.2fr_1fr_1fr_auto]' : 'lg:grid-cols-[1.2fr_2fr_auto]'" @submit.prevent="open = true">
    <BudgetMode class="col-span-full sm:max-w-md" />
    <div class="col-span-2 lg:col-span-1">
      <h2 class="text-lg font-bold tracking-tight sm:text-xl">Estimer mon budget</h2>
      <p class="text-sm text-muted">{{ result.comparableWithShuttle ? 'Paris ↔ Beauvais · Aller-retour' : 'Parking privé ou officiel à Beauvais' }}</p>
    </div>
    <select v-if="result.comparableWithShuttle" v-model.number="trip.adults" class="am-input h-12" aria-label="Nombre d’adultes">
      <option v-for="n in 6" :key="n" :value="n">{{ n }} adulte{{ n > 1 ? 's' : '' }}</option>
    </select>
    <TripDays class="h-12" :class="{ 'col-span-2 lg:col-span-1': !result.comparableWithShuttle }" />
    <button class="am-cta col-span-2 h-12 lg:col-span-1">Affiner mon calcul →</button>
  </form>
</template>
