<script setup lang="ts">
import { isAffiliateSlug, type AffiliateSlug } from '#shared/data/affiliates'
import { OFFICIAL_REL, getAffiliateEntry } from '~/config/affiliates'
import type { AffiliateKey } from '~/types/airport'

interface Props {
  affiliateKey: AffiliateKey
  label?: string
  airport?: string
  placement: string
  variant?: 'cta' | 'primary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  label: undefined,
  airport: 'paris-beauvais',
  variant: 'cta',
  size: 'md',
  fullWidth: false
})

const route = useRoute()
const { trackAffiliateClick } = useTracking()

const affiliateSlug = computed<AffiliateSlug | null>(() =>
  isAffiliateSlug(props.affiliateKey) ? props.affiliateKey : null
)
const entry = computed(() => getAffiliateEntry(props.affiliateKey))
const buttonLabel = computed(() => props.label || entry.value.defaultLabel)

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-primary text-white hover:bg-primary-dark border border-transparent'
    case 'outline':
      return 'bg-background text-primary border border-primary hover:bg-primary-50'
    case 'cta':
    default:
      return 'bg-cta text-white hover:bg-cta-hover border border-transparent shadow-sm'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-1.5 text-xs'
    case 'lg':
      return 'px-5 py-3 text-base'
    case 'md':
    default:
      return 'px-4 py-2.5 text-sm'
  }
})

const computedClasses = computed(() => [
  baseClasses,
  variantClasses.value,
  sizeClasses.value,
  props.fullWidth ? 'w-full' : ''
])

// Un clic avant l'hydratation échappe à Vue : l'attribut inline le note, onMounted le transmet.
const earlyClickAttrs = {
  onclick: 'this.dataset.earlyClick=1',
  onauxclick: 'if(event.button===1)this.dataset.earlyClick=1'
}
const instance = getCurrentInstance()

function takeEarlyClick(): boolean {
  const link = instance?.proxy?.$el as HTMLElement | undefined
  const clicked = Boolean(link?.dataset?.earlyClick)
  if (clicked) delete link!.dataset.earlyClick
  return clicked
}

onMounted(() => {
  if (takeEarlyClick()) handleClick()
})

function handleClick() {
  takeEarlyClick()
  trackAffiliateClick({
    airport: props.airport,
    merchant: props.affiliateKey,
    pageType: route.path.split('/').filter(Boolean).pop() ?? 'accueil',
    placement: props.placement
  })
}
</script>

<template>
  <AffiliateLink
    v-if="affiliateSlug"
    :slug="affiliateSlug"
    :placement="placement"
    v-bind="earlyClickAttrs"
    :class="computedClasses"
    @click="handleClick"
    @auxclick.middle="handleClick"
  >
    <span class="min-w-0 wrap-anywhere">{{ buttonLabel }}</span>
    <svg
      class="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"
      />
    </svg>
  </AffiliateLink>

  <a
    v-else
    :href="entry.url"
    target="_blank"
    :rel="OFFICIAL_REL"
    :class="computedClasses"
  >
    <span>{{ buttonLabel }}</span>
    <svg
      class="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"
      />
    </svg>
  </a>
</template>
