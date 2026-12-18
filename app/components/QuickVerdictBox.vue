<script setup lang="ts">
import { EDITORIAL_YEAR } from '~/config/site'

export interface VerdictPoint {
  label: string
  value: string
  detail?: string
  badge?: string
  highlight?: boolean
}

interface Props {
  title?: string
  verifiedAt: string
  points: VerdictPoint[]
  note?: string
}

withDefaults(defineProps<Props>(), {
  title: `En bref — Les repères clés ${EDITORIAL_YEAR}`,
  note: undefined
})
</script>

<template>
  <section
    aria-label="Verdict rapide"
    class="rounded-2xl border border-primary-200 bg-primary-50/70 p-5 sm:p-6"
  >
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-primary-200/80 pb-3">
      <div class="flex items-center gap-2">
        <span
          class="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary text-xs font-bold text-white"
          aria-hidden="true"
        >
          ✓
        </span>
        <h2 class="text-base font-bold text-primary sm:text-lg">
          {{ title }}
        </h2>
      </div>
      <span class="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-muted ring-1 ring-border">
        Données vérifiées le {{ verifiedAt }}
      </span>
    </div>

    <dl class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(point, idx) in points"
        :key="idx"
        class="rounded-xl border p-3.5"
        :class="
          point.highlight
            ? 'border-savings-200 bg-savings-50/70'
            : 'border-border bg-background'
        "
      >
        <dt class="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
          <span>{{ point.label }}</span>
          <span
            v-if="point.badge"
            class="rounded-full px-2 py-0.5 text-[11px] font-semibold normal-case"
            :class="
              point.highlight
                ? 'bg-savings-solid text-white'
                : 'bg-primary-50 text-primary'
            "
          >
            {{ point.badge }}
          </span>
        </dt>
        <dd class="mt-1.5 text-lg font-extrabold text-foreground">
          {{ point.value }}
        </dd>
        <p v-if="point.detail" class="mt-1 text-xs leading-relaxed text-muted">
          {{ point.detail }}
        </p>
      </div>
    </dl>

    <p v-if="note" class="mt-4 text-xs leading-relaxed text-muted">
      {{ note }}
    </p>
  </section>
</template>
