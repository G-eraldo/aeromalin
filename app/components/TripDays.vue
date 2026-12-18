<script setup>
const { days } = useBeauvaisBudget()
</script>

<template>
  <select v-model.number="days" class="am-input" aria-label="Durée du stationnement">
    <option v-for="n in 30" :key="n" :value="n">{{ n }} jour{{ n > 1 ? 's' : '' }}</option>
  </select>
</template>
