<script setup lang="ts">
interface Props {
  currentPath: string
}

defineProps<Props>()

const siloPages = [
  {
    to: '/paris-beauvais/hotels',
    title: 'Dormir près de Beauvais-Tillé',
    tag: 'Hôtels',
    description: 'Prix de la nuit, accès à pied et budget avec parking.'
  },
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
    description: 'Prix en ligne, 10 min à pied sans navette, réservation en ligne obligatoire.'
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
</script>

<template>
  <section class="mt-12 rounded-2xl border border-border bg-warm p-5 sm:p-6" aria-labelledby="silo-links-title">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 id="silo-links-title" class="text-lg font-bold text-foreground">
          Tout le guide Paris-Beauvais (BVA)
        </h2>
        <p class="mt-0.5 text-xs text-muted">
          Accédez directement aux comparatifs, fiches parkings et solutions de transport.
        </p>
      </div>
      <NuxtLink
        to="/paris-beauvais"
        class="text-xs font-semibold text-primary underline hover:no-underline"
      >
        Voir le hub Paris-Beauvais →
      </NuxtLink>
    </div>

    <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink
        v-for="page in siloPages"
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
