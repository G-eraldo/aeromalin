<script setup>
defineProps({ image: { type: String, required: true }, breadcrumbs: { type: Array, default: null }, compact: Boolean })
</script>

<template>
  <header class="access-hero bg-primary-50" :class="{ compact }" :style="{ '--scene': 'url(/images/' + image + ')' }">
    <div class="am-wrap">
      <AppBreadcrumb v-if="breadcrumbs" :items="breadcrumbs" />
      <p v-else class="mb-3 text-xs font-bold tracking-widest text-primary uppercase">Aéroport Paris-Beauvais · BVA</p>
      <h1 class="text-[2rem] leading-[1.06] font-extrabold tracking-[-.045em] sm:text-5xl lg:text-[3.4rem]"><slot /></h1>
      <p class="mt-4 max-w-md text-sm leading-relaxed text-slate-700 sm:text-lg"><slot name="description" /></p>
    </div>
  </header>
</template>

<style scoped>
.access-hero {
  padding: clamp(24px, 3vw, 46px) 0 90px;
  background-image: linear-gradient(90deg, #f0f7f9 32%, #f0f7f9fa 43%, transparent 76%), var(--scene);
  background-position: center, right 55%;
  background-size: cover, max(65%, 680px) auto;
  background-repeat: no-repeat;
}
.compact { padding: 26px 0 36px; }
@media (max-width: 860px) {
  .access-hero {
    background-image: linear-gradient(90deg,#f0f7f8 3%,#f0f7f8f5 56%,#f0f7f8ad), var(--scene);
    background-size: cover;
    background-position: center;
  }
}
</style>
