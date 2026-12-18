<script setup lang="ts">
interface Props {
  currentPath: string
  airport?: 'paris-beauvais' | 'marseille-provence'
}

const props = withDefaults(defineProps<Props>(), {
  airport: 'paris-beauvais'
})

interface SiloLinkItem {
  to: string
  title: string
  tag: string
  description: string
}

interface SiloConfig {
  heading: string
  hubTo: string
  hubLabel: string
  pages: SiloLinkItem[]
}

const SILO_CONFIGS: Record<'paris-beauvais' | 'marseille-provence', SiloConfig> = {
  'paris-beauvais': {
    heading: 'Tout le guide Paris-Beauvais (BVA)',
    hubTo: '/paris-beauvais',
    hubLabel: 'Voir le hub Paris-Beauvais →',
    pages: [
      {
        to: '/paris-beauvais/parking',
        title: 'Comparatif Parkings Paris-Beauvais',
        tag: 'Comparatif + Simulateur',
        description: 'Officiels P1–P4 vs privés avec navette, grilles vérifiées et simulateur.'
      },
      {
        to: '/paris-beauvais/parking-p4',
        title: 'Guide Parking officiel P4',
        tag: 'Longue durée à pied',
        description: 'Barème de référence, 10 min à pied sans navette, réservation en ligne obligatoire.'
      },
      {
        to: '/paris-beauvais/parking-sans-cles',
        title: 'Parkings sans laisser ses clés',
        tag: 'Sécurité & Particuliers',
        description: 'Options officielles, parkings privés gardant les clés et points de vigilance.'
      },
      {
        to: '/paris-beauvais/navette-paris',
        title: 'Navette Paris – Beauvais',
        tag: 'Aérobus • Flibco • TER',
        description: 'Aérobus A01 Porte Maillot, A04 La Villette, Flibco, TER et VTC comparés.'
      },
      {
        to: '/paris-beauvais/vol-matinal',
        title: 'Vol tôt / arriver à 4h du matin',
        tag: 'Guide pratique',
        description: 'Horaires matinaux, navettes, parkings 24/24 et hôtels proches des terminaux.'
      },
      {
        to: '/paris-beauvais/avis-jt-parking',
        title: 'Fiche JT Parking Beauvais',
        tag: 'Analyse factuelle',
        description: 'Fonctionnement, critères à vérifier avant réservation et alternatives.'
      },
      {
        to: '/paris-beauvais/avis-air-parking',
        title: 'Fiche Air Parking BVA',
        tag: 'Analyse factuelle',
        description: 'Fonctionnement, points de vigilance et comparaison avec P4 et Aérobus.'
      }
    ]
  },
  'marseille-provence': {
    heading: 'Tout le guide Marseille-Provence (MRS)',
    hubTo: '/marseille-provence',
    hubLabel: 'Voir le hub Marseille-Provence →',
    pages: [
      {
        to: '/marseille-provence/parking',
        title: 'Comparatif Parkings Marseille-Provence',
        tag: 'Comparatif + Simulateur',
        description: 'Officiels P1, P3, P4, Éco et Super Éco vs privés avec navette, plan et simulateur.'
      },
      {
        to: '/marseille-provence/parking-eco-super-eco',
        title: 'Parkings Éco (P5/P7/P8), Super Éco & P4',
        tag: 'Longue durée',
        description: 'Comparatif des offres longue durée officielles (8–13 min à pied) face aux privés.'
      },
      {
        to: '/marseille-provence/parking-p1',
        title: 'Guide Parking officiel P1',
        tag: 'Proximité couverte',
        description: 'Barème 22 €/24h, accès direct à pied aux terminaux et alternatives moins chères.'
      },
      {
        to: '/marseille-provence/code-promo-cheque-parking',
        title: 'Code promo & Chèque Parking',
        tag: 'Bons plans Super Éco',
        description: 'Tout sur le passage au Super Éco, la tolérance ±4 h, l’annulation 24 h et les remises.'
      },
      {
        to: '/marseille-provence/parking-sans-cles',
        title: 'Parkings sans laisser ses clés',
        tag: 'Sécurité véhicule',
        description: 'Officiels 100 % clés en poche, privés avec option clés et différence avec les voituriers.'
      }
    ]
  }
}

const config = computed(() => SILO_CONFIGS[props.airport])
</script>

<template>
  <section class="mt-12 rounded-2xl border border-border bg-warm p-5 sm:p-6" aria-labelledby="silo-links-title">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 id="silo-links-title" class="text-lg font-bold text-foreground">
          {{ config.heading }}
        </h2>
        <p class="mt-0.5 text-xs text-muted">
          Accédez directement aux comparatifs, fiches parkings et solutions de transport.
        </p>
      </div>
      <NuxtLink
        :to="config.hubTo"
        class="text-xs font-semibold text-primary underline hover:no-underline"
      >
        {{ config.hubLabel }}
      </NuxtLink>
    </div>

    <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink
        v-for="page in config.pages"
        :key="page.to"
        :to="page.to"
        class="group rounded-xl border p-3.5 transition"
        :class="
          currentPath === page.to
            ? 'border-primary bg-primary-50/70'
            : 'border-border bg-background hover:border-primary-200 hover:shadow-sm'
        "
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wide text-primary">
            {{ page.tag }}
          </span>
          <span v-if="currentPath === page.to" class="text-[11px] font-bold text-savings-dark">
            Page actuelle
          </span>
        </div>
        <h3 class="mt-1 text-sm font-bold text-foreground group-hover:text-primary">
          {{ page.title }}
        </h3>
        <p class="mt-1 text-xs leading-relaxed text-muted">
          {{ page.description }}
        </p>
      </NuxtLink>
    </div>
  </section>
</template>
