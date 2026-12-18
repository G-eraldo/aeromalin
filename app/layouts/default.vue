<script setup lang="ts">
import { airportLinks } from '~/config/airportLinks.js'
import { EDITORIAL_YEAR } from '~/config/site'

const route = useRoute()
const mobileMenuOpen = ref(false)

const navLinks = [...airportLinks, { name: 'Aéroports', to: '/aeroports' }]
const currentAirport = computed(() => airportLinks.find((airport) => isActive(airport.to)))
const simulatorLink = computed(() =>
  currentAirport.value ? `${currentAirport.value.to}/parking#calculateur` : '/outils#choisir-aeroport'
)

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  }
)

function isActive(to: string): boolean {
  if (to === '/') {
    return route.path === '/'
  }
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-background text-foreground">
    <header class="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <NuxtLink
          to="/"
          class="flex items-center gap-2.5 text-primary transition hover:opacity-90"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white shadow-sm"
            aria-hidden="true"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
              />
            </svg>
          </span>
          <span class="flex flex-col leading-none">
            <span class="text-lg font-extrabold tracking-tight text-primary">
              Aero<span class="text-cta-accent">Malin</span>
            </span>
            <span class="text-[11px] font-medium text-muted">
              Voyagez malin, dès le départ.
            </span>
          </span>
        </NuxtLink>

        <nav class="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="rounded-lg px-3.5 py-2 text-sm font-semibold transition"
            :class="
              isActive(link.to)
                ? 'bg-primary-50 text-primary'
                : 'text-foreground hover:bg-surface hover:text-primary'
            "
          >
            {{ link.name }}
          </NuxtLink>
        </nav>

        <div class="hidden items-center lg:flex">
          <NuxtLink
            :to="simulatorLink"
            class="inline-flex items-center gap-1.5 rounded-lg bg-cta px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-cta-hover"
          >
            {{ currentAirport ? `Simuler mon accès ${currentAirport.iata}` : 'Choisir mon simulateur' }}
          </NuxtLink>
        </div>

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg border border-border p-2 text-foreground transition hover:bg-surface lg:hidden"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-navigation"
          :aria-label="mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg
            v-if="!mobileMenuOpen"
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            v-else
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav
        v-if="mobileMenuOpen"
        id="mobile-navigation"
        class="border-t border-border bg-background px-4 py-3 lg:hidden"
        aria-label="Navigation mobile"
      >
        <div class="flex flex-col gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="rounded-lg px-3 py-2.5 text-sm font-semibold transition"
            :class="
              isActive(link.to)
                ? 'bg-primary-50 text-primary'
                : 'text-foreground hover:bg-surface'
            "
            @click="mobileMenuOpen = false"
          >
            {{ link.name }}
          </NuxtLink>
          <NuxtLink
            :to="simulatorLink"
            class="mt-2 inline-flex items-center justify-center rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cta-hover"
            @click="mobileMenuOpen = false"
          >
            {{ currentAirport ? `Simuler mon accès ${currentAirport.iata}` : 'Choisir mon simulateur' }}
          </NuxtLink>
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="mt-16 border-t border-border bg-surface text-sm text-muted">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div class="grid gap-8 md:grid-cols-4">
          <div class="md:col-span-1">
            <NuxtLink to="/" class="text-lg font-extrabold tracking-tight text-primary">
              Aero<span class="text-cta-accent">Malin</span>
            </NuxtLink>
            <p class="mt-2 text-xs font-medium text-foreground">
              Voyagez malin, dès le départ.
            </p>
            <p class="mt-3 text-xs leading-relaxed text-muted">
              Comparateur éditorial indépendant pour choisir l’accès le plus économique vers votre
              aéroport : parkings officiels, parkings privés, navettes et vols matinaux.
            </p>
          </div>

          <div v-for="airport in airportLinks" :key="airport.iata">
            <h2 class="text-xs font-bold uppercase tracking-wider text-foreground">
              <NuxtLink :to="airport.to" class="hover:text-primary">
                Guides {{ airport.name }} ({{ airport.iata }})
              </NuxtLink>
            </h2>
            <ul class="mt-3 space-y-2 text-xs">
              <li>
                <NuxtLink :to="`${airport.to}/parking`" class="transition hover:text-primary">
                  Comparatif des parkings {{ airport.iata }}
                </NuxtLink>
              </li>
              <li v-for="guide in airport.guides" :key="guide.slug">
                <NuxtLink :to="`${airport.to}/${guide.slug}`" class="transition hover:text-primary">
                  {{ guide.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 class="text-xs font-bold uppercase tracking-wider text-foreground">
              AeroMalin &amp; Transparence
            </h2>
            <ul class="mt-3 space-y-2 text-xs">
              <li>
                <NuxtLink to="/outils" class="transition hover:text-primary">
                  Calculateur d’accès aéroport
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/aeroports" class="transition hover:text-primary">
                  Tous les aéroports
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/a-propos" class="transition hover:text-primary">
                  Méthodologie &amp; affiliation
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/mentions-legales" class="transition hover:text-primary">
                  Mentions légales &amp; confidentialité
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-10 border-t border-border pt-6 text-xs text-muted">
          <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>
              © 2026–{{ EDITORIAL_YEAR }} AeroMalin.fr — Site éditorial indépendant, sans affiliation avec les aéroports de Paris-Beauvais et Marseille-Provence.
            </p>
            <p>
              Certains liens sortants sont affiliés sans surcoût pour vous.
              <NuxtLink to="/a-propos" class="font-medium text-primary underline hover:no-underline">
                En savoir plus
              </NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
