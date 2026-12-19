<script setup>
import { AFFILIATES } from '#shared/data/affiliates'
import { OFFICIAL_REL } from '~/config/affiliates'
import { EDITORIAL_YEAR } from '~/config/site'
import { calculateAerobusReturnPrice, calculatePrivateParkingEstimate, formatDateFr, formatDuration, formatEur } from '~/utils/calculator'

const bva = useBeauvaisData()
const flibcoActive = AFFILIATES['flibco-bva'].status === 'active'
const verifiedFr = formatDateFr(bva.lastVerified)
const a01 = bva.shuttles.find((s) => s.id === 'aerobus-a01')
const a04 = bva.shuttles.find((s) => s.id === 'aerobus-a04')
const flibco = bva.shuttles.find((s) => s.id === 'flibco-paris')

useAeroSeo({
  title: `Navette Paris – Beauvais (${EDITORIAL_YEAR}) : Aérobus, Flibco, TER`,
  description:
    'Navettes Paris – Beauvais : Aérobus A04 La Villette (26,70 € A/R), A01 Porte Maillot (29,90 € A/R), Flibco dès 16,90 € (Saint-Denis), TER et VTC.',
  path: '/paris-beauvais/navette-paris',
  image: '/images/og-navette.jpg',
  imageAlt: 'Car navette express Paris – Aéroport de Beauvais devant le terminal',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Navette Paris – Beauvais', to: '/paris-beauvais/navette-paris' }
]

const faqItems = [
  {
    question: 'Quelle différence entre Aérobus A01 (Porte Maillot) et A04 (La Villette) ?',
    answer:
      'Depuis La Villette (A04), l’aller-retour en ligne coûte 26,70 € par adulte et 16,60 € par enfant de 4 à 11 ans, pour environ 1 h 30 de trajet. Depuis Porte Maillot (A01), il coûte 29,90 € et 19,90 €, pour environ 1 h 15 selon la billetterie. Prévoyez une marge : Aérobus annonce « à partir de 1 h 30 » selon la circulation. En aller simple, la ligne A04 (La Villette) est affichée à 15,90 € (100 % en ligne, avec 4 premiers sièges dès 9,90 €) contre 17,90 € sur la ligne A01 (Porte Maillot).'
  },
  {
    question: 'À partir de combien de personnes la voiture devient-elle moins chère que la navette ?',
    answer:
      `Pour une semaine, l’Aérobus reste généralement moins cher jusqu’à 3 adultes (dès 80,10 € A/R à trois), face à un parking privé (~${formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7))} estimés pour 7 jours) auquel s’ajoutent le carburant et les 12 € de péage A/R. À 4 adultes, l’écart se joue à quelques euros selon la ligne choisie. À partir de 5 voyageurs, ou à 4 pour un séjour court, la voiture + parking devient fréquemment la solution la plus économique.`
  },
  {
    question: 'Quelles sont les conditions de validité des billets Aérobus et Flibco ?',
    answer:
      'Chez Aérobus, les billets achetés en ligne sont nominatifs, non modifiables et non remboursables (hors option d’annulation éventuellement souscrite lors de l’achat). Sur la ligne A01 (Porte Maillot), le billet en ligne est ouvert et valable 12 mois à compter de la date d’achat dans les deux sens (l’horaire saisi est indicatif ; Aérobus recommande un départ 3 h à 3 h 30 avant le vol et une présentation 15 min avant). Sur la ligne A04 (La Villette, réservation 100 % en ligne), le billet vaut uniquement pour la date et le créneau horaire précis inscrits dessus. Chez Flibco (Saint-Denis Université), le billet est émis pour la date et l’horaire réservés ; en cas de retard, il n’est pas remboursable mais Flibco tolère l’embarquement gratuit dans le car suivant sous réserve de places libres (annulation en ligne possible jusqu’à 24 h avant selon le tarif, généralement remboursée en bon d’achat valable 12 mois, hors tarifs promotionnels — vérifié le 19/12/2026).'
  },
  {
    question: 'Que faire en cas de bus complet, retardé ou annulé entre Paris et Beauvais ?',
    answer:
      'Si un bus est complet : sur la ligne A01 (Porte Maillot), attendez la rotation suivante ; si votre créneau A04 (La Villette) ou Flibco (Saint-Denis Université) affiche complet en ligne, reportez-vous sur un autre point de départ parisien (Porte Maillot M1/RER C, La Villette M7 ou Saint-Denis M13). Si un départ est annulé ou fortement retardé du fait du transporteur : vous pouvez demander le réacheminement sans surcoût sur un départ suivant ou le remboursement du billet (prévu notamment au-delà de 120 min de retard au départ chez Flibco selon ses conditions). En solution de repli immédiate pour respecter la fin d’enregistrement : prenez le TER à Paris-Nord jusqu’à la gare de Beauvais puis un taxi ou la Navette Express Corolis (4 €) jusqu’au terminal, ou partagez un taxi / VTC (vérifié le 19/12/2026).'
  },
  {
    question: 'Peut-on rejoindre l’aéroport de Beauvais en TER depuis Paris-Nord ?',
    answer:
      'Oui, le TER relie Paris-Nord à la gare SNCF de Beauvais, mais une correspondance locale (bus urbain ou taxi) est ensuite nécessaire jusqu’à l’aéroport. Les tarifs, temps de correspondance et horaires (notamment tôt le matin) doivent être vérifiés sur le site TER SNCF.'
  }
]
const { result, open } = useBeauvaisBudget()
const roundTrip = useState('beauvais-return-tickets', () => false)
const stops = [
  { origin: 'Paris · La Villette', line: a04, name: 'Aérobus A04', placement: 'bva_navette_a04' },
  { origin: 'Paris · Porte Maillot', line: a01, name: 'Aérobus A01', placement: 'bva_navette_a01' },
  { origin: 'Saint-Denis Université', line: flibco, name: 'Flibco', placement: 'bva_navette_flibco' }
]
function groupFare(line) {
  const { adults, children } = result.value.normalizedInput
  return formatEur(roundTrip.value
    ? calculateAerobusReturnPrice(line, adults, children)
    : adults * line.adultOneWay + children * line.childOneWay)
}
</script>

<template>
  <div>
    <AccessHero :width="840" :height="472" alt="Autocar devant le terminal de l’aéroport" image="card-navette.webp" :breadcrumbs="breadcrumbs" compact>
      Navettes Paris – <br><span class="text-primary">Aéroport de Beauvais</span>
      <template #description>Choisissez votre arrêt à Paris ou à Saint-Denis. Comptez environ {{ formatDuration(a01.durationMin) }} à {{ formatDuration(a04.durationMin) }} de trajet hors bouchons.</template>
    </AccessHero>
    <div class="am-wrap">
      <div class="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 class="am-title">Prix et durée des navettes Paris – Beauvais</h2>
        <div class="am-tabs">
          <button :aria-pressed="!roundTrip" @click="roundTrip = false">Aller simple</button>
          <button :aria-pressed="roundTrip" @click="roundTrip = true">Aller-retour</button>
        </div>
      </div>
      <div class="am-card">
        <table class="am-table" aria-label="Tarifs des navettes">
          <thead><tr><th scope="col">Départ</th><th scope="col">Ligne</th><th scope="col">{{ roundTrip ? 'Aller-retour' : 'Aller simple' }} par adulte</th><th scope="col">Durée indicative</th><th scope="col">Billets</th></tr></thead>
          <tbody>
            <tr v-for="stop in stops" :key="stop.line.id">
              <td><b>{{ stop.origin }}</b><small>{{ stop.line.id === flibco.id ? 'Selon les dates' : 'Tarif en ligne' }}</small></td>
              <td>{{ stop.name }}</td>
              <td class="font-bold text-primary">
                <template v-if="stop.line.id === flibco.id">{{ roundTrip ? 'Selon les dates' : 'Dès ' + formatEur(flibco.adultOneWayMin) }}</template>
                <template v-else>{{ formatEur(roundTrip ? stop.line.adultReturn : stop.line.adultOneWay) }}</template>
                <small class="font-normal md:hidden">Par adulte</small>
                <small v-if="!roundTrip && stop.line.id === a04.id" class="font-normal">{{ a04.notes }}</small>
              </td>
              <td class="whitespace-nowrap text-muted">
                ≈ {{ formatDuration(stop.line.durationMin) }}
              </td>
              <td class="col-span-2 md:col-auto">
                <a v-if="stop.line.id === flibco.id && !flibcoActive" :href="flibco.sourceUrl" target="_blank" :rel="OFFICIAL_REL" class="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface">
                  <span>{{ stop.name }}</span>
                  <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" /></svg>
                </a>
                <AffiliateCTA v-else :affiliate-key="stop.line.affiliateKey" :label="stop.name" :placement="stop.placement" full-width variant="outline" />
              </td>
            </tr>
            <tr v-if="bva.privateTransfers.length">
              <td><b>VTC / transfert privé</b><small>Trajet porte-à-porte</small></td>
              <td>{{ bva.privateTransfers.map(item => item.name).join(' ou ') }}</td>
              <td>Sur devis par véhicule</td>
              <td class="text-muted">Selon le trafic</td>
              <td class="col-span-2 md:col-auto"><a class="am-link" href="#transfert-prive">Comparer les transferts ↓</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="am-strip">
        <p aria-live="polite">
          <b>Aérobus pour {{ result.group }} · </b>
          {{ groupFare(a04) }} depuis La Villette ou {{ groupFare(a01) }} depuis Porte Maillot {{ roundTrip ? 'aller-retour' : 'à l’aller' }}.
          <br>Hors trajet jusqu’à l’arrêt. Enfant de 4 à 11 ans · {{ formatEur(a01.childOneWay) }} l’aller, {{ formatEur(a04.childReturn) }} (A04) ou {{ formatEur(a01.childReturn) }} (A01) l’aller-retour.
        </p>
        <button class="am-link" @click="open = true">Modifier le groupe →</button>
      </div>
      <p class="mt-3 text-xs text-muted">
        Tarifs du {{ verifiedFr }} ·
        <a v-for="stop in stops" :key="stop.name" :href="stop.line.sourceUrl" class="am-link mr-2" target="_blank" rel="noopener noreferrer">{{ stop.name }} ↗</a>
      </p>
      <AffiliateDisclosure class="mt-4" />
      <div class="mt-6 flex flex-wrap justify-between gap-3 text-sm">
        <NuxtLink class="am-link" to="/paris-beauvais/parking#calculateur">Comparer avec la voiture et le parking →</NuxtLink>
      </div>
      <section v-if="bva.privateTransfers.length" id="transfert-prive" class="mt-10 scroll-mt-24" aria-labelledby="private-transfer-heading">
        <h2 id="private-transfer-heading" class="text-xl font-bold text-foreground sm:text-2xl">
          Taxi, VTC ou transfert privé
        </h2>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Un transfert privé se réserve à l’avance pour un trajet porte-à-porte. Comparez le montant
          total pour votre groupe : il peut dépasser nettement celui des navettes, surtout à une ou
          deux personnes.
        </p>

        <div class="mt-4 grid gap-4 md:grid-cols-2">
          <article
            v-for="transfer in bva.privateTransfers"
            :key="transfer.id"
            class="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 shadow-sm"
          >
            <div>
              <h3 class="text-lg font-bold text-foreground">{{ transfer.name }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-muted">{{ transfer.description }}</p>
              <p class="mt-3 text-sm font-bold text-foreground">
                Exemple : {{ transfer.example.isStartingPrice ? 'dès ' : '' }}{{ formatEur(transfer.example.price) }}
                pour {{ transfer.example.passengers }} passagers, soit
                {{ formatEur(transfer.example.price / transfer.example.passengers) }} par personne
              </p>
              <p class="mt-1 text-xs leading-relaxed text-muted">
                Sens aéroport Paris-Beauvais → Paris{{ transfer.example.conditions ? `, ${transfer.example.conditions}` : '' }}
                • ~{{ transfer.example.durationMin }} min annoncées • relevé le
                {{ formatDateFr(transfer.example.verifiedAt) }} sur
                <a
                  :href="transfer.example.sourceUrl"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  class="font-medium text-primary underline"
                >le site de {{ transfer.name }}</a>.
                Prix indicatif, non actualisé en temps réel : il varie selon le trajet, la date, l’horaire
                et le véhicule.
              </p>
            </div>
            <div class="mt-4 border-t border-border pt-4">
              <AffiliateCTA
                :affiliate-key="transfer.id"
                label="Voir les tarifs"
                :aria-label="`Voir les tarifs ${transfer.name} (nouvel onglet)`"
                placement="bva_navette_transfert_prive"
                variant="primary"
                full-width
              />
            </div>
          </article>
        </div>
        <p class="mt-3 text-xs text-muted">
          Liens affiliés. L’ordre de présentation ne constitue pas un classement.
        </p>
      </section>

      <section class="am-strip">
        <div><h2 class="font-bold">TER depuis Paris-Nord</h2>
        <p>En gare de Beauvais, prévoyez un bus local ou un taxi pour rejoindre le terminal.</p></div>
        <AffiliateCTA affiliate-key="sncf_ter_beauvais" label="Horaires TER" placement="bva_navette_ter" variant="outline" />
      </section>
      <!-- Maillage mutuel avec vol-matinal et retour pilier -->
      <section class="mt-10 grid gap-4 md:grid-cols-2">
        <div class="rounded-2xl border border-primary-200 bg-primary-50/50 p-5">
          <h2 class="text-base font-bold text-primary">Départ très tôt (vol vers 6h–7h) ?</h2>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Si vous devez être à l’aéroport autour de 4 h du matin, vérifiez impérativement le premier
            départ de bus correspondant à votre vol ou comparez avec un parking à pied / hôtel la veille.
          </p>
          <NuxtLink
            to="/paris-beauvais/vol-matinal"
            class="mt-3 inline-block text-sm font-semibold text-primary underline hover:no-underline"
          >
            Lire le guide : Aller à Beauvais à 4h du matin →
          </NuxtLink>
        </div>

        <div class="rounded-2xl border border-border bg-surface p-5">
          <h2 class="text-base font-bold text-foreground">Vous partez à plusieurs ?</h2>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Multipliez le prix des billets A/R par le nombre de passagers et comparez immédiatement avec
            un parking privé ou officiel P4 dans notre simulateur.
          </p>
          <NuxtLink
            to="/paris-beauvais/parking"
            class="mt-3 inline-block text-sm font-semibold text-primary underline hover:no-underline"
          >
            Voir le comparatif Parkings + Calculateur BVA →
          </NuxtLink>
        </div>
      </section>

      <FaqAccordion :title="`Questions fréquentes — Navettes Paris – Beauvais (${EDITORIAL_YEAR})`" :items="faqItems" />

      <SiloNavCard current-path="/paris-beauvais/navette-paris" />
    </div>
  </div>
</template>
