<script setup lang="ts">
import { formatDateLongFr } from '~/utils/calculator'

const bva = useBeauvaisData()
const lastVerifiedLongFr = formatDateLongFr(bva.lastVerified)

useAeroSeo({
  title: 'Mentions légales, Confidentialité & Contact | AeroMalin',
  description:
    'Mentions légales d’AeroMalin.fr (La Fabrique du Code — Gérald François), hébergement IONOS, cookies, confidentialité et contact.',
  path: '/mentions-legales',
  schemaType: 'webpage',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'Mentions légales & Confidentialité', to: '/mentions-legales' }
]

const { analyticsOffered, bannerOpen } = useConsent()
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header>
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Mentions légales, Confidentialité &amp; Contact
      </h1>
      <p class="mt-2 text-sm text-muted">
        Les personnes et services responsables d’AeroMalin.fr — Données vérifiées le {{ lastVerifiedLongFr }}.
      </p>
    </header>

    <div class="mt-8 space-y-6 text-sm leading-relaxed text-muted">
      <section class="rounded-2xl border border-border bg-background p-6">
        <h2 class="text-lg font-bold text-foreground">1. Éditeur et publication</h2>
        <p class="mt-2">
          Le site <strong>aeromalin.fr</strong> est édité par
          <strong>La Fabrique du Code — Gérald François</strong>, entrepreneur individuel.
        </p>
        <ul class="mt-3 space-y-1.5 text-xs sm:text-sm">
          <li><strong>Immatriculation au R.C.S. d’Amiens :</strong> 994 074 458</li>
          <li><strong>SIRET :</strong> 994 074 458 00021</li>
          <li><strong>Adresse :</strong> 11 rue de la Gare, 80360 Guillemont, France</li>
          <li>
            <strong>E-mail :</strong>
            <a
              href="mailto:contact@lafabriqueducode.fr"
              class="ml-1 font-medium text-primary underline hover:no-underline"
            >
              contact@lafabriqueducode.fr
            </a>
          </li>
          <li>
            <strong>Téléphone :</strong>
            <a
              href="tel:+33767265366"
              class="ml-1 font-medium text-primary underline hover:no-underline"
            >
              07 67 26 53 66
            </a>
          </li>
          <li><strong>Responsable de la publication :</strong> Gérald François</li>
        </ul>
      </section>

      <section class="rounded-2xl border border-border bg-background p-6">
        <h2 class="text-lg font-bold text-foreground">2. Hébergement</h2>
        <p class="mt-2">
          Le site <strong>aeromalin.fr</strong> est hébergé sur un serveur privé virtuel
          <strong>IONOS</strong> :
        </p>
        <ul class="mt-3 space-y-1.5 text-xs sm:text-sm">
          <li><strong>Hébergeur :</strong> IONOS SARL</li>
          <li><strong>Adresse :</strong> 7 place de la Gare, BP 70109, 57200 Sarreguemines Cedex, France</li>
          <li><strong>Téléphone :</strong> 09 70 80 89 11</li>
          <li>
            <strong>Site web :</strong>
            <a
              href="https://www.ionos.fr"
              target="_blank"
              rel="noopener noreferrer"
              class="ml-1 font-medium text-primary underline hover:no-underline"
            >
              https://www.ionos.fr
            </a>
          </li>
        </ul>
      </section>

      <section class="rounded-2xl border border-border bg-background p-6">
        <h2 class="text-lg font-bold text-foreground">3. Contenus, indépendance et liens externes</h2>
        <p class="mt-2">
          Les textes, la présentation, les tableaux structurés, les outils de calcul et les éléments
          graphiques d’AeroMalin sont protégés selon les règles applicables en matière de propriété
          intellectuelle. Les marques citées appartiennent à leurs titulaires respectifs.
        </p>
        <p class="mt-2">
          AeroMalin.fr est un site éditorial indépendant et n’est affilié ni à la SAGEB, ni à
          l’Aéroport Paris-Beauvais, ni à Aérobus, ni à la SNCF. Les liens externes mènent vers des
          sites sous la responsabilité de leurs éditeurs.
        </p>
        <p class="mt-2">
          Les tarifs affichés résultent des grilles publiques vérifiées à la date indiquée sur chaque
          page. Les prix finaux des parkings officiels en ligne (notamment P4), des parkings privés,
          des navettes et des hôtels peuvent évoluer selon la saisonnalité et le remplissage : vérifiez
          toujours le tarif et les conditions sur le site du prestataire avant tout paiement.
        </p>
        <p class="mt-2">
          Les liens commerciaux éventuels et notre méthodologie de comparaison sont détaillés sur la
          page
          <NuxtLink to="/a-propos" class="font-semibold text-primary underline hover:no-underline">
            À propos, Méthodologie &amp; Affiliation
          </NuxtLink>.
        </p>
      </section>

      <section id="cookies" class="scroll-mt-24 rounded-2xl border border-border bg-background p-6">
        <h2 class="text-lg font-bold text-foreground">4. Données personnelles &amp; Cookies</h2>
        <p class="mt-2">
          AeroMalin.fr ne collecte aucune donnée via formulaire ou compte utilisateur. Les services
          ci-dessous ne sont chargés <strong>qu’avec votre accord</strong>, donné séparément pour chacun :
        </p>
        <ul class="mt-2 list-disc space-y-2 pl-5">
          <li v-if="analyticsOffered">
            <strong>Mesure d’audience — Google Analytics 4 (Google) :</strong> pages vues, clics vers les
            partenaires et utilisation du calculateur, sans signaux publicitaires. Cookies
            <code>_ga</code>, conservés 13 mois au maximum. Des données peuvent être traitées hors de
            l’Union européenne.
          </li>
          <li>
            <strong>Affiliation — Travelpayouts :</strong> script de suivi des liens partenaires, servi par
            le domaine emrldtp.com, qui reçoit des données de navigation sur le site. Cookie de session
            <code>am_user_session</code>, d’une durée d’environ 30 minutes.
          </li>
        </ul>
        <p class="mt-2">
          Votre choix est conservé six mois dans votre navigateur. Vous pouvez le modifier ou retirer
          votre accord à tout moment :
          <button
            type="button"
            class="font-medium text-primary underline hover:no-underline"
            @click="bannerOpen = true"
          >
            gérer mes cookies
          </button>.
        </p>
        <p class="mt-2">
          Lorsque vous cliquez sur un lien sortant vers un partenaire, la politique de confidentialité et
          les cookies de ce site tiers s’appliquent dès votre arrivée sur son domaine.
        </p>
        <p class="mt-2">
          Pour toute question, demande de rectification tarifaire ou droit de réponse, vous pouvez nous
          contacter à l’adresse
          <a
            href="mailto:contact@lafabriqueducode.fr"
            class="font-medium text-primary underline hover:no-underline"
          >
            contact@lafabriqueducode.fr
          </a>.
        </p>
      </section>
    </div>
  </div>
</template>
