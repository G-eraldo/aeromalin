<script setup lang="ts">
import { SITE_URL } from '~/config/site'
import type { BreadcrumbItem } from '~/types/airport'

interface Props {
  items: BreadcrumbItem[]
}

const props = defineProps<Props>()
const route = useRoute()

function toAbsoluteUrl(path?: string): string {
  const target = path || route.path || '/'
  if (target === '/') {
    return `${SITE_URL}/`
  }
  const clean = target.startsWith('/') ? target.replace(/\/+$/, '') : `/${target.replace(/\/+$/, '')}`
  return `${SITE_URL}${clean}`
}

const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: props.items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.label,
    item: toAbsoluteUrl(item.to)
  }))
}))

useHead(() => ({
  script: [
    {
      key: 'breadcrumb-jsonld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd.value)
    }
  ]
}))
</script>

<template>
  <nav aria-label="Fil d'Ariane" class="mb-4 text-xs text-muted">
    <ol class="flex flex-wrap items-center gap-1.5">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="flex items-center gap-1.5"
      >
        <span v-if="index > 0" class="text-muted-light" aria-hidden="true">/</span>
        <NuxtLink
          v-if="item.to && index < items.length - 1"
          :to="item.to"
          class="transition hover:text-primary hover:underline"
        >
          {{ item.label }}
        </NuxtLink>
        <span
          v-else
          class="font-medium text-foreground"
          aria-current="page"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
