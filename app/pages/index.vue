<script setup>
import { AFFILIATES } from '#shared/data/affiliates'
import { calculateOfficialParkingPrice, calculatePrivateParkingEstimate, formatDuration, formatEur } from '~/utils/calculator'

const { airport, result } = useBeauvaisBudget()
const lot = id => airport.officialParkings.find(item => item.id === id)
const line = id => airport.shuttles.find(item => item.id === id)
const [a01, a04, flibco] = ['aerobus-a01', 'aerobus-a04', 'flibco-paris'].map(line)
const parkingPrices = [
  ['Parking privé avec navette', '≈ ' + formatEur(calculatePrivateParkingEstimate(airport.privateParkingEstimate, 7))],
  ['P4, en ligne', formatEur(calculateOfficialParkingPrice(lot('p4'), 7))],
  ['P3, en ligne', formatEur(calculateOfficialParkingPrice(lot('p3'), 7))],
  ['P1 / P2, en ligne', formatEur(calculateOfficialParkingPrice(lot('p1-p2'), 7))]
]
const shuttlePrices = [
  ['Aérobus A04, La Villette', formatEur(a04.adultReturn) + ' A/R'],
  ['Aérobus A01, Porte Maillot', formatEur(a01.adultReturn) + ' A/R'],
  ['Flibco, Saint-Denis Université', 'dès ' + formatEur(flibco.adultOneWayMin) + ' l’aller']
]
const partnerNote = AFFILIATES['looking4-bva'].status === 'active'
  ? 'Lien partenaire · Une commission est possible sans surcoût pour vous.'
  : 'Site de réservation externe · Aucune commission perçue à ce jour.'
const guides = [
  { path: 'parking', name: 'Parkings à Beauvais', text: 'Privés avec navette ou officiels à pied.', link: 'Comparer les parkings', image: 'card-parking', height: 560, alt: 'Parking de plein air face au terminal de l’aéroport' },
  { path: 'navette-paris', name: 'Navettes depuis Paris', text: 'Aérobus ou Flibco selon votre arrêt.', link: 'Comparer les navettes', image: 'card-navette', height: 472, alt: 'Autocar express devant le terminal de l’aéroport' }
]
useAeroSeo({
  title: 'AeroMalin : parking ou navette pour Paris-Beauvais ?',
  description: 'Estimez votre budget pour rejoindre Paris-Beauvais en voiture ou en navette selon la durée du séjour et le nombre de voyageurs.',
  path: '/',
  schemaType: 'home'
})
</script>

<template>
  <div>
    <AccessHero :width="1440" :height="810" alt="Voyageurs face aux avions dans le terminal" image="hero-depart.webp">
      Comment rejoindre <br><span class="text-primary">Paris-Beauvais ?</span>
      <template #description>Trouvez le parking le moins cher pour votre séjour, ou comparez la voiture et la navette depuis Paris.</template>
    </AccessHero>
    <div class="am-wrap">
      <QuickBudget />
      <div class="mt-5 grid grid-cols-2 items-center gap-2 text-sm text-primary sm:mx-5 sm:grid-cols-[1fr_1fr_auto]" aria-live="polite">
        <p v-for="option in result.pair" :key="option.id">
          {{ option.label }} <b class="block text-lg text-foreground lg:ml-2 lg:inline">{{ option.total }}</b>
        </p>
        <NuxtLink class="am-link col-span-2 sm:col-span-1" to="/paris-beauvais">Voir le comparatif →</NuxtLink>
        <p class="col-span-full text-xs text-muted">
          {{ result.comparableWithShuttle ? result.group : result.duration }} · {{ result.scope }} · {{ result.pair.some(option => option.estimate) ? 'Parking privé estimé.' : result.pair.some(option => option.privateLot) ? 'Devis personnalisé.' : 'Tarif officiel des P3 et P4.' }}
          {{ result.comparableWithShuttle ? result.shuttleScopeNote : 'Prix de base en ligne pour les P3 et P4.' }}
        </p>
      </div>
      <NuxtLink class="am-card group mt-6 grid sm:grid-cols-[42%_1fr]" to="/paris-beauvais">
        <img src="/images/paris.svg" alt="Illustration de Paris et de la tour Eiffel au bord de la Seine" width="560" height="164" loading="lazy" class="h-full min-h-32 w-full object-cover">
        <div class="p-5 sm:p-7">
          <p class="text-sm font-semibold text-primary">À environ {{ formatDuration(a01.durationMin) }} de Paris en navette</p>
          <h2 class="am-title mt-2">Aéroport Paris-Beauvais</h2>
          <p class="mt-2 text-muted">Choisissez votre trajet et préparez votre arrivée au terminal, même pour un vol tôt le matin.</p>
          <span class="am-link mt-4 block group-hover:underline">Découvrir le guide de Beauvais →</span>
        </div>
      </NuxtLink>
      <div class="mt-5 grid gap-5 md:grid-cols-2">
        <NuxtLink v-for="guide in guides" :key="guide.path" :to="'/paris-beauvais/' + guide.path" class="am-card am-photo group p-5 sm:p-6">
          <img :src="'/images/' + guide.image + '.webp'" :alt="guide.alt" width="840" :height="guide.height" loading="lazy">
          <h2 class="text-lg font-bold text-primary sm:text-xl">{{ guide.name }}</h2>
          <p class="my-2 max-w-[65%] text-sm text-muted">{{ guide.text }}</p>
          <span class="am-link text-sm group-hover:underline">{{ guide.link }} →</span>
        </NuxtLink>
      </div>
      <div class="am-strip">
        <div>
          <b>Vous partez en voiture ?</b>
          <p class="text-xs text-muted">{{ partnerNote }}</p>
        </div>
        <AffiliateCTA affiliate-key="looking4-bva" placement="home_parking_partner" variant="outline" />
      </div>
      <div class="am-strip">
        <div><b>Votre vol décolle tôt ?</b><p class="text-muted">Les options pour arriver à Beauvais dès 4 h du matin.</p></div>
        <NuxtLink class="am-link" to="/paris-beauvais/vol-matinal">Lire le guide →</NuxtLink>
      </div>
      <section class="mt-9">
        <h2 class="am-title">Combien coûte l’accès à l’aéroport de Beauvais ?</h2>
        <div class="mt-4 grid gap-5 text-sm leading-relaxed md:grid-cols-2">
          <article class="am-card p-5 sm:p-6">
            <h3 class="text-lg font-bold text-primary">Prix du parking pour 7 jours</h3>
            <dl class="my-3 divide-y">
              <div v-for="[name, price] in parkingPrices" :key="name" class="flex justify-between gap-3 py-2"><dt>{{ name }}</dt><dd class="font-bold whitespace-nowrap text-primary">{{ price }}</dd></div>
            </dl>
            <p class="text-muted">
              Le <NuxtLink class="am-link" to="/paris-beauvais/parking">parking privé</NuxtLink> est souvent le moins cher pour une semaine, avec une navette et une réservation à l’avance.
              Le <NuxtLink class="am-link" to="/paris-beauvais/parking-p4">parking officiel P4</NuxtLink> se trouve à 10 minutes à pied du terminal 2 ; son prix en ligne dépend de vos dates.
              Sur les parkings officiels, vous pouvez <NuxtLink class="am-link" to="/paris-beauvais/parking-sans-cles">garder vos clés</NuxtLink>.
            </p>
          </article>
          <article class="am-card p-5 sm:p-6">
            <h3 class="text-lg font-bold text-primary">Tarif des navettes par adulte</h3>
            <dl class="my-3 divide-y">
              <div v-for="[name, price] in shuttlePrices" :key="name" class="flex justify-between gap-3 py-2"><dt>{{ name }}</dt><dd class="font-bold whitespace-nowrap text-primary">{{ price }}</dd></div>
            </dl>
            <p class="text-muted">
              Comptez environ {{ formatDuration(a01.durationMin) }} depuis Porte Maillot et {{ formatDuration(a04.durationMin) }} depuis La Villette, hors bouchons.
              Les <NuxtLink class="am-link" to="/paris-beauvais/navette-paris">bus Paris – Beauvais</NuxtLink> se réservent en ligne.
              Le TER dessert la gare de Beauvais, pas l’aéroport. Un <NuxtLink class="am-link" to="/paris-beauvais/navette-paris#transfert-prive">taxi ou un transfert privé</NuxtLink> évite toute correspondance, à un prix plus élevé.
            </p>
          </article>
        </div>
        <p class="mt-4 text-sm leading-relaxed text-muted">
          Pour une semaine, la navette revient généralement moins cher que la voiture jusqu’à trois adultes. À partir de cinq, partager une voiture et un parking devient souvent plus avantageux.
          À quatre, l’écart se joue à quelques euros : <NuxtLink class="am-link" to="/outils">faites le calcul avec vos dates →</NuxtLink>
        </p>
      </section>
      <section class="mt-7 text-sm leading-relaxed text-muted">
        <h2 class="mb-1 text-lg font-bold text-foreground">Comment estimons-nous votre budget ?</h2>
        <p>Nous comparons les billets Aérobus aller-retour du groupe au coût du stationnement et du trajet en voiture, énergie et péage compris.
          Les parkings officiels P3 et <NuxtLink class="am-link" to="/paris-beauvais/parking-p4">P4</NuxtLink> ont le même prix de base, variable selon les dates.</p>
        <p class="mt-1">Tarifs vérifiés le {{ result.lastVerifiedFr }} · <NuxtLink class="am-link" to="/a-propos">Découvrir notre méthode →</NuxtLink></p>
      </section>
    </div>
  </div>
</template>
