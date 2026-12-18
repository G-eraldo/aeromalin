<template>
  <aside
    aria-label="Transparence sur les liens affiliés"
    class="flex items-start gap-2.5 rounded-xl border border-border bg-surface/80 px-3.5 py-2.5 text-xs leading-relaxed text-muted"
  >
    <svg
      class="mt-0.5 h-4 w-4 shrink-0 text-primary"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-4M12 8h.01" />
    </svg>
    <p>
      <strong class="font-semibold text-foreground">Transparence :</strong>
      certains liens vers nos partenaires de réservation sont affiliés. Si vous réservez via ces
      liens, AeroMalin peut percevoir une commission,
      <strong class="font-semibold text-foreground">sans aucun surcoût pour vous</strong> et sans
      impact sur l’ordre de nos comparatifs.
      <NuxtLink to="/a-propos" class="font-semibold text-primary underline hover:no-underline">
        En savoir plus
      </NuxtLink>
    </p>
  </aside>
</template>
