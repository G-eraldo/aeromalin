<script setup>
import { EDITORIAL_YEAR } from '~/config/site'
import {
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  formatDateLongFr,
  formatDuration,
  formatEur
} from '~/utils/calculator'

const bva = useBeauvaisData()
const p1p2 = bva.officialParkings.find((p) => p.id === 'p1-p2')
const p3 = bva.officialParkings.find((p) => p.id === 'p3')
const p4 = bva.officialParkings.find((p) => p.id === 'p4')
const verifiedLongFr = formatDateLongFr(p4.verifiedAt)
const privateEstimate = (days) => formatEur(calculatePrivateParkingEstimate(bva.privateParkingEstimate, days))
const officialPrice = (lot, days) => calculateOfficialParkingPrice(lot, days)
const longStayRows = [7, 8, 10, 14, 21, 30].map((days) => ({
  days,
  private: privateEstimate(days),
  p3p4: formatEur(officialPrice(p4, days)),
  p1p2: formatEur(officialPrice(p1p2, days)),
  gap: formatEur(officialPrice(p1p2, days) - officialPrice(p4, days))
}))
const day8Jump = formatEur(officialPrice(p4, 8) - officialPrice(p4, 7))
const longStayGap = formatEur(officialPrice(p1p2, 8) - officialPrice(p4, 8))
const weekQuotes = bva.officialQuotes.quotes.filter((quote) => quote.days === 7)
const cheapestWeek = weekQuotes.reduce((best, quote) => (quote.p4 < best.p4 ? quote : best))
const aerobus = bva.shuttles.find((s) => s.id === 'aerobus-a04')

useAeroSeo({
  title: `Parking aéroport Beauvais (${EDITORIAL_YEAR}) : prix et accès`,
  description:
    `Comparez les parkings pas chers à l’aéroport Paris-Beauvais : officiels P1–P4, privés avec navette et Aérobus. Tarifs relevés le ${verifiedLongFr}.`,
  path: '/paris-beauvais/parking',
  image: '/images/og-parking.jpg',
  imageAlt: 'Parking longue durée à l’aéroport Paris-Beauvais',
  schemaType: 'article',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Paris-Beauvais', to: '/paris-beauvais' },
  { label: 'Comparatif Parkings', to: '/paris-beauvais/parking' }
]

const faqItems = [
  {
    question: 'Pourquoi le parking officiel coûte-t-il beaucoup plus cher au 8e jour ?',
    answer:
      `Sur la grille relevée pour juillet 2027, le P3 et le P4 passent de ${formatEur(officialPrice(p4, 7))} pour 7 jours à ${formatEur(officialPrice(p4, 8))} pour 8 jours, soit ${day8Jump} de plus. L’aéroport n’en donne pas la raison sur la page de réservation. Au-delà, comptez ${formatEur(p4.extraDayAfter8)} par jour.`
  },
  {
    question: `Quel est le parking le moins cher à l’aéroport de Paris-Beauvais en ${EDITORIAL_YEAR} ?`,
    answer:
      `Pour un séjour d’une semaine (7 jours), les parkings privés avec navette ressortent généralement autour de ${privateEstimate(7)} (estimation hors pics saisonniers), contre ${formatEur(officialPrice(p4, 7))} en ligne pour les parkings officiels P3 et P4, et ${formatEur(officialPrice(p1p2, 7))} pour les P1 et P2. Pour un très court séjour de 1 à 2 jours, le P3 et le P4 officiels (${formatEur(p4.day1)} pour 1 jour, ${formatEur(p4.days2)} pour 2 jours en ligne) évitent l’attente d’une navette sans coûter plus cher que notre estimation d’un parking privé.`
  },
  {
    question: 'Le parking officiel P4 dispose-t-il d’une navette jusqu’aux terminaux ?',
    answer:
      'Non. Le parking officiel P4 est accessible uniquement à pied (environ 10 minutes de marche jusqu’au terminal T2), n’est pas couvert et fonctionne sur réservation en ligne obligatoire.'
  },
  {
    question: 'Vaut-il mieux prendre sa voiture ou l’Aérobus depuis Paris ?',
    answer:
      `Pour 1 voyageur seul sur 7 jours, l’Aérobus A/R en ligne coûte 26,70 € depuis La Villette et 29,90 € depuis Porte Maillot, soit nettement moins cher qu’un parking. Il reste généralement devant jusqu’à 3 adultes (80,10 € depuis La Villette), car le parking privé (~${privateEstimate(7)} estimés) s’ajoute au trajet en voiture (carburant ou électricité + 12 € de péage A/R). À 4 adultes, l’écart se joue à quelques euros. Utilisez notre simulateur ci-dessus pour estimer votre cas.`
  },
  {
    question: 'Peut-on garder ses clés dans tous les parkings autour de Beauvais ?',
    answer:
      'Vous gardez systématiquement vos clés sur les parkings officiels (P1, P2, P3, P4). Sur les parkings privés avec navette, la règle dépend de chaque opérateur : vérifiez toujours cette condition avant de réserver.'
  },
  {
    question: 'Quelles sont les conditions d’annulation, de modification et de dépassement en cas de vol retour retardé ?',
    answer:
      'Sur les parkings officiels (P1, P2, P3, P4), l’annulation est possible jusqu’à 24 h avant la date et l’heure d’entrée réservées (depuis le compte client en ligne ou via service.clients@aeroportbeauvais.com, hors réservations non annulables passées via certains partenaires tiers). Aucune modification directe de dates ou d’horaires n’est acceptée : il faut annuler à plus de 24 h de l’entrée puis effectuer une nouvelle réservation (un changement de plaque ne bloque pas l’accès). En cas de retard du vol retour entraînant un dépassement de l’horaire de sortie réservé, le temps supplémentaire de stationnement est facturé selon la grille en vigueur du parking, payable par carte bancaire à la borne de sortie (ticket « Resaplace ») ou au bureau des parkings en gare routière (vérifié le 19/12/2026). Sur les parkings privés, les règles d’annulation, de modification et de supplément en cas de retard varient selon l’opérateur et le canal de réservation : elles doivent être vérifiées avant paiement (voir nos fiches JT Parking et Air Parking BVA).'
  },
  {
    question: 'Quelle est la fréquence des navettes privées, la marge d’arrivée recommandée et la sécurité des parkings ?',
    answer:
      'Navettes privées et marge d’arrivée : elles sont variables selon l’opérateur. Les rotations s’organisent généralement selon le numéro de vol communiqué à la réservation ou à la demande (exemples documentés : 5 à 10 min de trajet chez JT Parking ; environ 5 min de trajet et 10 à 15 min d’attente annoncées après appel au retour chez Air Parking BVA, dont la fiche TravelCar recommande d’arriver au parking au moins 2 h avant la fin de l’enregistrement). Sur les parkings officiels, comptez uniquement la marche jusqu’au terminal (moins de 4 min au P3, 10 min au P4). Sécurité : l’aéroport documente pour les parkings officiels P1 à P4 (extérieurs, clés conservées) un accès par barrières, un éclairage et une vidéosurveillance (présence humaine 24/24 par parc : À vérifier). Pour les parkings privés, la clôture, la vidéosurveillance, la présence 24/24 et les garanties sont variables selon l’opérateur : vérifiez les conditions générales avant paiement, certains exploitants (comme JT Parking dans ses CGV) déclinant toute responsabilité en cas de vol ou de dégradation (vérifié le 19/12/2026).'
  },
  {
    question: 'Existe-t-il un parking gratuit à l’aéroport de Beauvais ?',
    answer:
      'Non, il n’existe pas de parking longue durée gratuit sur l’enceinte de l’aéroport Paris-Beauvais. Des zones de dépose-minute existent uniquement pour déposer ou récupérer un passager sur une durée très courte (conditions et durée exactes à vérifier sur le site officiel de l’aéroport). Le stationnement dans les rues résidentielles de Tillé est fortement déconseillé en raison des restrictions locales et risques d’amende ou de mise en fourrière.'
  }
]
</script>

<template>
  <div>
    <AccessHero :width="840" :height="560" alt="Parking extérieur devant le terminal" image="card-parking.webp" :breadcrumbs="breadcrumbs" compact>
      Parking aéroport Beauvais : <br><span class="text-primary">prix et comparatif</span>
      <template #description>Comparez les prix des parkings accessibles à pied et des offres privées avec navette pour la durée de votre séjour.</template>
    </AccessHero>
    <div class="am-wrap">
      <ParkingComparisonTable />
      <h2 class="am-title mt-9 mb-4">Parking ou navette pour votre groupe ?</h2>
      <LazyAirportCalculator :airport="bva" placement="bva_parking_pillar" />
      <!-- Arbitrage factuel par scénario -->
      <section class="mt-12 grid gap-5 md:grid-cols-2" aria-labelledby="arbitrage-heading">
        <div class="md:col-span-2">
          <h2 id="arbitrage-heading" class="text-xl font-bold text-foreground sm:text-2xl">
            Quel parking pas cher réserver selon votre profil de voyage ?
          </h2>
        </div>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Séjour court (1 à 2 jours)</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Sur 1 ou 2 jours, le
            <NuxtLink to="/paris-beauvais/parking-p4" class="font-semibold text-primary underline hover:no-underline">
              parking officiel P4
            </NuxtLink>
            ({{ formatEur(p4.day1) }} pour 1 j / {{ formatEur(p4.days2) }} pour 2 j en ligne, comme le P3)
            ne coûte pas plus cher que l’estimation d’un parking privé ({{ privateEstimate(3) }} jusqu’à 3 j),
            et évite l’attente d’une navette. Pour un accès immédiat face aux terminaux, P1/P2
            coûtent {{ formatEur(p1p2.day1) }} (1 j) et {{ formatEur(p1p2.days2) }} (2 j).
          </p>
        </article>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Semaine complète (7 à 14 jours)</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            À partir d’une semaine, comparez les parkings privés avec navette (~{{ privateEstimate(7) }}
            estimés pour 7 j, ~{{ privateEstimate(14) }} pour 14 j), le P4 officiel ({{ formatEur(calculateOfficialParkingPrice(p4, 7)) }}
            en général pour 7 j en ligne) et le P3 ({{ formatEur(calculateOfficialParkingPrice(p3, 7)) }} pour 7 j en ligne).
          </p>
          <div class="mt-4">
            <AffiliateCTA
              :affiliate-key="bva.privateParkingEstimate.affiliateKey"
              placement="bva_pillar_week_card"
              size="sm"
            />
          </div>
        </article>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Garder ses clés ou vol très tôt (4h)</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Si vous ne souhaitez pas confier vos clés, consultez notre guide dédié
            <NuxtLink to="/paris-beauvais/parking-sans-cles" class="font-semibold text-primary underline hover:no-underline">
              parkings sans laisser ses clés
            </NuxtLink>.
            Pour un départ au petit matin, vérifiez l’organisation sur
            <NuxtLink to="/paris-beauvais/vol-matinal" class="font-semibold text-primary underline hover:no-underline">
              arriver à Beauvais à 4h du matin
            </NuxtLink>.
          </p>
        </article>

        <article class="rounded-2xl border border-border bg-background p-5">
          <h3 class="text-base font-bold text-primary">Voiture vs Navette depuis Paris</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            Depuis Paris, l’Aérobus A/R revient à {{ formatEur(aerobus.adultReturn) }} par adulte
            en ligne depuis La Villette, pour environ {{ formatDuration(aerobus.durationMin) }} de trajet. Retrouvez le match
            complet Aérobus A01, A04, Flibco, TER et VTC dans notre guide
            <NuxtLink to="/paris-beauvais/navette-paris" class="font-semibold text-primary underline hover:no-underline">
              Navette Paris – Beauvais
            </NuxtLink>.
          </p>
        </article>
      </section>

      <section class="mt-10" aria-labelledby="long-stay-heading">
        <h2 id="long-stay-heading" class="text-xl font-bold text-foreground sm:text-2xl">
          Parking longue durée à Beauvais : attention au 8e jour
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Au P3 et au P4, passer de 7 à 8 jours coûte <strong>{{ day8Jump }} de plus</strong>, puis
          {{ formatEur(p4.extraDayAfter8) }} par jour. À partir de 8 jours, les P1 et P2, face aux terminaux, ne coûtent
          que <strong>{{ longStayGap }} de plus</strong> que le P3 et le P4.
        </p>
        <div class="mt-4 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-border bg-surface text-xs font-bold text-muted">
                <th scope="col" class="px-2 py-3 sm:px-4">Durée</th>
                <th scope="col" class="px-2 py-3 text-right sm:px-4">Privé estimé</th>
                <th scope="col" class="px-2 py-3 text-right sm:px-4">P3 / P4</th>
                <th scope="col" class="px-2 py-3 text-right sm:px-4">P1 / P2</th>
                <th scope="col" class="hidden px-4 py-3 text-right sm:table-cell">Écart P1-P2 / P3-P4</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="row in longStayRows" :key="row.days">
                <th scope="row" class="px-2 py-3 font-semibold whitespace-nowrap text-foreground sm:px-4">{{ row.days }} jours</th>
                <td class="px-2 py-3 text-right font-semibold whitespace-nowrap tabular-nums text-savings-dark sm:px-4">~{{ row.private }}</td>
                <td class="px-2 py-3 text-right font-bold whitespace-nowrap tabular-nums text-primary sm:px-4">{{ row.p3p4 }}</td>
                <td class="px-2 py-3 text-right whitespace-nowrap tabular-nums sm:px-4">{{ row.p1p2 }}</td>
                <td class="hidden px-4 py-3 text-right whitespace-nowrap tabular-nums text-muted sm:table-cell">+{{ row.gap }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-3 text-xs text-muted">
          Prix de base officiels relevés le {{ verifiedLongFr }} pour juillet 2027, de midi à midi. Ils peuvent
          varier selon les dates et les disponibilités. Les parkings privés sont une estimation hors pics saisonniers.
        </p>
      </section>

      <section class="mt-10" aria-labelledby="save-heading">
        <h2 id="save-heading" class="text-xl font-bold text-foreground sm:text-2xl">
          Comment payer moins cher son parking à Beauvais ?
        </h2>
        <ul class="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
          <li>
            <strong>1 ou 2 jours :</strong> regardez d’abord le P3 et le P4. Au même prix de base, le P3 est plus proche du terminal 2.
          </li>
          <li>
            <strong>Dès 3 jours :</strong> comparez avec un parking privé, estimé à {{ privateEstimate(3) }} pour 3 jours
            contre {{ formatEur(officialPrice(p4, 3)) }} au P3 ou au P4. Ajoutez les éventuels suppléments de navette par passager.
          </li>
          <li>
            <strong>Autour d’une semaine :</strong> si vos dates sont souples, comparez 7 et 8 jours au parking officiel.
            L’écart relevé est de {{ day8Jump }} au P3 et au P4.
          </li>
          <li>
            <strong>8 jours ou plus au parking officiel :</strong> vérifiez aussi les P1 et P2, à {{ longStayGap }} près du P3 et du P4.
          </li>
          <li>
            <strong>Testez vos dates exactes :</strong> pour 7 jours, le P4 était affiché à {{ formatEur(cheapestWeek.p4) }}
            du {{ cheapestWeek.period }}, contre {{ formatEur(officialPrice(p4, 7)) }} en général.
          </li>
          <li>
            <strong>Seul ou à deux :</strong> comparez aussi avec
            <NuxtLink to="/paris-beauvais/navette-paris" class="font-semibold text-primary underline hover:no-underline">la navette depuis Paris</NuxtLink>,
            souvent moins chère que la voiture et le parking pour une semaine.
          </li>
          <li>
            <strong>Vérifier les conditions d’un parking privé :</strong> horaires de navette, suppléments, remise des clés, sécurité, annulation et retard changent selon l’exploitant. Consultez à titre d’exemples documentés nos fiches
            <NuxtLink to="/paris-beauvais/avis-jt-parking" class="font-semibold text-primary underline hover:no-underline">JT Parking Beauvais</NuxtLink>
            et
            <NuxtLink to="/paris-beauvais/avis-air-parking" class="font-semibold text-primary underline hover:no-underline">Air Parking BVA</NuxtLink>.
          </li>
        </ul>
      </section>

      <FaqAccordion :title="`Questions fréquentes — Parkings Paris-Beauvais (${EDITORIAL_YEAR})`" :items="faqItems" />

      <SiloNavCard current-path="/paris-beauvais/parking" />
    </div>
  </div>
</template>
