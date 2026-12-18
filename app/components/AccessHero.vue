<script setup>
defineProps({
  image: { type: String, required: true },
  alt: { type: String, required: true },
  width: { type: Number, required: true },
  height: { type: Number, required: true },
  breadcrumbs: { type: Array, default: null },
  compact: Boolean
})
</script>

<template>
  <header class="access-hero relative isolate overflow-hidden bg-primary-50" :class="{ compact }">
    <picture class="absolute inset-0 -z-10">
      <source v-if="image === 'hero-depart.webp'" media="(max-width: 860px)" srcset="/images/hero-depart-mobile.webp 768w" sizes="100vw" width="768" height="432">
      <img
        :src="'/images/' + image"
        :srcset="'/images/' + image + ' ' + width + 'w'"
        sizes="(max-width: 860px) 100vw, max(65vw, 680px)"
        :width="width"
        :height="height"
        :alt="alt"
        fetchpriority="high"
      >
    </picture>
    <div class="am-wrap">
      <AppBreadcrumb v-if="breadcrumbs" :items="breadcrumbs" />
      <p v-else class="mb-3 text-xs font-bold tracking-widest text-primary uppercase">Aéroport Paris-Beauvais · BVA</p>
      <h1 class="text-[2rem] leading-[1.06] font-extrabold tracking-[-.045em] sm:text-5xl lg:text-[3.4rem]"><slot /></h1>
      <p class="mt-4 max-w-md text-sm leading-relaxed text-slate-700 sm:text-lg"><slot name="description" /></p>
    </div>
  </header>
</template>

<style scoped>
/* CSS dédié : cadrage responsive et dégradé ::after, peu lisibles en classes Tailwind. */
.access-hero {
  padding: clamp(24px, 3vw, 46px) 0 90px;
}
.access-hero img {
  position: absolute;
  right: 0;
  top: 55%;
  transform: translateY(-55%);
  max-width: none;
  width: max(65%, 680px);
}
.access-hero picture::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #f0f7f9 32%, #f0f7f9fa 43%, transparent 76%);
}
.compact { padding: 26px 0 36px; }
@media (max-width: 860px) {
  .access-hero img {
    top: 0;
    transform: none;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .access-hero picture::after {
    background: linear-gradient(90deg,#f0f7f8 3%,#f0f7f8f5 54%,#f0f7f8ad);
  }
}
</style>
