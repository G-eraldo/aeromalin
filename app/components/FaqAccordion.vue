<script setup lang="ts">
import type { FaqItem } from '~/types/airport'

interface Props {
  title?: string
  items: FaqItem[]
}

withDefaults(defineProps<Props>(), {
  title: 'Questions fréquentes'
})

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section class="mt-12" aria-labelledby="faq-heading">
    <h2 id="faq-heading" class="text-xl font-bold text-foreground sm:text-2xl">
      {{ title }}
    </h2>

    <div class="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background">
      <div v-for="(item, index) in items" :key="item.question" class="p-0">
        <h3>
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:bg-surface sm:text-base"
            :aria-expanded="openIndex === index"
            :aria-controls="`faq-panel-${index}`"
            @click="toggle(index)"
          >
            <span>{{ item.question }}</span>
            <svg
              class="h-5 w-5 shrink-0 text-primary transition-transform duration-200"
              :class="openIndex === index ? 'rotate-180' : ''"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </h3>
        <div
          v-show="openIndex === index"
          :id="`faq-panel-${index}`"
          class="px-5 pb-4 text-sm leading-relaxed text-muted"
        >
          {{ item.answer }}
        </div>
      </div>
    </div>
  </section>
</template>
