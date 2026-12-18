<script setup>
const { carMode } = useBeauvaisBudget()
const driving = computed(() => carMode.value !== 'parking_only')
</script>

<template>
  <div role="group" aria-label="Votre besoin" class="am-tabs w-full text-xs sm:text-sm">
    <button type="button" class="!px-1" :aria-pressed="!driving" @click="carMode = 'parking_only'">Je cherche un parking</button>
    <button type="button" class="!px-1" :aria-pressed="driving" @click="driving || (carMode = 'thermal')">Je pars de Paris</button>
  </div>
</template>
