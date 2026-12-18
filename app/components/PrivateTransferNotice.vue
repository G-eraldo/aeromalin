<script setup lang="ts">
import type { AirportData } from '~/types/airport'
import { formatDateFr } from '~/utils/calculator'

interface Props {
  airport: AirportData
  placement: string
}

defineProps<Props>()
</script>

<template>
  <section
    v-for="transfer in airport.privateTransfers"
    :key="transfer.id"
    class="mt-10 rounded-2xl border border-border bg-background p-6"
    :aria-labelledby="`${transfer.id}-title`"
  >
    <h2 :id="`${transfer.id}-title`" class="text-xl font-bold text-foreground">
      Sans voiture ni navette : le transfert privé {{ transfer.name }}
    </h2>
    <p class="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{{ transfer.description }}</p>
    <p class="mt-2 max-w-3xl text-xs leading-relaxed text-muted">
      <strong class="text-foreground">Tarif sur devis en ligne</strong>, hors classement de notre
      simulateur.
      <template v-if="!transfer.toAirportSourceUrl">
        Seul le départ de l’aéroport est confirmé ; vérifiez que le trajet vers l’aéroport et votre
        horaire sont proposés.
      </template>
      <template v-if="transfer.sourceUrl && transfer.verifiedAt">
        Couverture relevée le {{ formatDateFr(transfer.verifiedAt) }} sur
        <a
          :href="transfer.sourceUrl"
          target="_blank"
          rel="nofollow noopener noreferrer"
          class="font-medium text-primary underline"
        >le site de {{ transfer.name }}</a>.
      </template>
    </p>
    <div class="mt-4 flex flex-wrap items-center gap-3">
      <AffiliateCTA
        :affiliate-key="transfer.id"
        label="Vérifier le tarif et la disponibilité"
        :aria-label="`Vérifier le tarif et la disponibilité ${transfer.name} (nouvel onglet)`"
        :airport="airport.slug"
        :placement="placement"
        variant="outline"
        size="sm"
      />
      <span class="text-xs text-muted">Lien affilié</span>
    </div>
  </section>
</template>
