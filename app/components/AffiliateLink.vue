<script setup lang="ts">
import { AFFILIATES, type AffiliateSlug } from '#shared/data/affiliates'
import { AFFILIATE_REL } from '~/config/affiliates'

defineOptions({
  inheritAttrs: true
})

interface Props {
  slug: AffiliateSlug
  label?: string
}

const props = defineProps<Props>()

const href = computed(() => `/go/${props.slug}`)
const defaultText = computed(() => props.label ?? AFFILIATES[props.slug].name)
</script>

<template>
  <a
    :href="href"
    target="_blank"
    :rel="AFFILIATE_REL"
  >
    <slot>{{ defaultText }}</slot>
  </a>
</template>
