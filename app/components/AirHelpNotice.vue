<script setup lang="ts">
import type { AirportData } from '~/types/airport'

interface Props {
  airport: AirportData
  placement: string
}

defineProps<Props>()
</script>

<template>
  <aside
    v-if="airport.flightCompensationKey && isPartnerVisible(airport.flightCompensationKey)"
    aria-labelledby="airhelp-notice-title"
    class="mt-6 rounded-2xl border border-border bg-surface p-5"
  >
    <h2 id="airhelp-notice-title" class="scroll-mt-24 text-base font-bold text-foreground">
      Vol retardé ou annulé ?
    </h2>
    <p class="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
      Selon les circonstances de votre vol, vous pourriez être éligible à une indemnisation. AirHelp
      propose un service d’accompagnement pour vérifier votre éligibilité et effectuer les démarches.
      Des frais peuvent s’appliquer selon les conditions du service. Cette démarche concerne le vol,
      pas les frais de stationnement supplémentaires.
    </p>
    <div class="mt-4 flex flex-wrap items-center gap-3">
      <AffiliateCTA
        :affiliate-key="airport.flightCompensationKey"
        label="Vérifier mon éligibilité"
        aria-label="Vérifier mon éligibilité avec AirHelp (nouvel onglet)"
        :airport="airport.slug"
        :placement="placement"
        variant="outline"
        size="sm"
      />
      <span class="text-xs text-muted">Lien affilié</span>
    </div>
  </aside>
</template>
