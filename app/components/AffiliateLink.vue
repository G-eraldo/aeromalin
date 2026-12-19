<script setup>
import { AFFILIATES, isAffiliateSlug } from '#shared/data/affiliates'
import { affiliateRoute } from '#shared/utils/affiliateRoutes.js'
import { AFFILIATE_REL } from '~/config/affiliates'

defineOptions({
  inheritAttrs: true
})

const props = defineProps({
  slug: { type: String, required: true, validator: isAffiliateSlug },
  placement: { type: String, default: '' },
  label: { type: String, default: undefined }
})

const href = computed(() => `/go/${affiliateRoute(props.slug, props.placement)}`)
const defaultText = computed(() => props.label ?? AFFILIATES[props.slug].name)
</script>

<template>
  <a
    v-if="isPartnerVisible(slug)"
    :href="href"
    target="_blank"
    :rel="AFFILIATE_REL"
  >
    <slot>{{ defaultText }}</slot>
  </a>
</template>
