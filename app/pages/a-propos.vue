<script setup lang="ts">
import { formatDateFr } from '~/utils/calculator'

const bva = useBeauvaisData()
const verifiedFr = formatDateFr(bva.lastVerified)

useAeroSeo({
  title: 'À propos d’AeroMalin : Méthodologie & Transparence',
  description:
    'Découvrez qui édite AeroMalin.fr, notre méthodologie de vérification des tarifs aéroportuaires et notre politique transparente d’affiliation.',
  path: '/a-propos',
  schemaType: 'webpage',
  dateModified: bva.lastVerified
})

const breadcrumbs = [
  { label: 'Accueil', to: '/' },
  { label: 'À propos & Méthodologie', to: '/a-propos' }
]
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
    <AppBreadcrumb :items="breadcrumbs" />

    <header>
      <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        À propos d’AeroMalin — Méthodologie &amp; Transparence
      </h1>
      <p class="mt-3 text-base leading-relaxed text-muted">
        AeroMalin.fr est un comparateur éditorial indépendant conçu pour aider les voyageurs
        francophones à arbitrer factuellement entre parking officiel, parking privé avec navette,
        bus aéroport, train et hôtel.
      </p>
    </header>

    <div class="mt-8 space-y-6">
      <section class="rounded-2xl border border-border bg-background p-6">
        <h2 class="text-xl font-bold text-primary">1. Ligne éditoriale et auteur</h2>
        <p class="mt-3 text-sm leading-relaxed text-muted">
          Le projet AeroMalin est édité de manière indépendante en France, sans aucun lien capitalistique
          ou commercial avec la SAGEB (gestionnaire de l’aéroport Paris-Beauvais) ni avec aucun
          exploitant de parking privé. Nos fiches privilégient les tableaux chiffrés, les simulateurs
          interactifs et les contraintes pratiques concrètes (horaires de nuit, conservation des clés,
          distance réelle à pied).
        </p>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Nous ne publions jamais de faux retours d’expérience personnels : lorsqu’un prestataire privé
          n’a pas fait l’objet d’un test terrain vérifié ou qu’une information (tarif exact, nombre de
          places, note client) varie selon les dates, nous l’indiquons explicitement avec un statut
          « À vérifier ».
        </p>
      </section>

      <section class="rounded-2xl border border-border bg-background p-6">
        <h2 class="text-xl font-bold text-primary">2. Méthodologie de vérification des données</h2>
        <ul class="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          <li>
            <strong>Sources officielles datées :</strong> les grilles des parkings officiels P1/P2, P3
            et P4 ainsi que les tarifs Aérobus et Flibco sont relevés sur les sites officiels des
            opérateurs (dernière vérification complète pour Paris-Beauvais :
            <strong class="text-foreground">{{ verifiedFr }}</strong>).
          </li>
          <li>
            <strong>Distinction visuelle stricte :</strong> chaque montant précise s’il s’agit d’un
            <em>tarif officiel publié</em>, d’un <em>prix de base en ligne</em> (cas des parkings officiels, dont
            le prix en ligne varie selon les dates) ou d’une <em>estimation</em> (parkings
            privés avec navette).
          </li>
          <li>
            <strong>Aucune promesse trompeuse :</strong> AeroMalin n’affiche jamais de mention « prix
            en temps réel » ni d’« annulation gratuite » générique. Les conditions exactes doivent
            toujours être vérifiées sur le site du prestataire au moment de la réservation.
          </li>
          <li>
            <strong>Un classement indépendant :</strong> l’ordre des options repose exclusivement sur
            le montant total estimé en euros, jamais sur le taux de commission d’affiliation.
          </li>
        </ul>
      </section>

      <section class="rounded-2xl border border-primary-200 bg-primary-50/50 p-6">
        <h2 class="text-xl font-bold text-primary">3. Transparence sur l’affiliation</h2>
        <p class="mt-3 text-sm leading-relaxed text-muted">
          L’accès à AeroMalin.fr et à ses calculateurs est 100 % gratuit. Pour financer l’hébergement
          et la mise à jour des grilles tarifaires, certains boutons sortants vers des plateformes de
          réservation (notamment ParkMundo, Looking4Parking, Parclick, Flibco, FlixBus, Welcome Pickups,
          Omio, Booking.com, Discover Cars et AirHelp) sont des liens affiliés transitant par
          <code class="rounded bg-background px-1.5 py-0.5 text-xs text-foreground">/go/...</code> et balisés avec
          <code class="rounded bg-background px-1.5 py-0.5 text-xs text-foreground">rel="nofollow sponsored noopener noreferrer"</code>.
          Les liens vers les sources officielles et non commerciales (aéroport Paris-Beauvais,
          Aérobus officiel, TER SNCF) n’utilisent jamais l’attribut <code class="rounded bg-background px-1.5 py-0.5 text-xs text-foreground">sponsored</code>.
        </p>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Les liens vers les services de transferts privés (Welcome Pickups et Kiwitaxi) et
          d’accompagnement aux demandes d’indemnisation des vols (AirHelp) passent par le réseau
          d’affiliation Travelpayouts. Cette affiliation n’a aucun impact sur nos comparatifs ni sur
          nos calculateurs.
        </p>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          Si vous effectuez une réservation ou utilisez un service après avoir cliqué sur l’un de ces liens, AeroMalin peut
          percevoir une commission de la part du partenaire, <strong>sans aucun surcoût sur le prix que
          vous payez</strong>. Ce modèle ne modifie jamais l’ordre des résultats de notre calculateur.
        </p>
      </section>

      <section class="rounded-2xl border border-border bg-surface p-6">
        <h2 class="text-lg font-bold text-foreground">Signaler une évolution tarifaire</h2>
        <p class="mt-2 text-sm text-muted">
          Vous avez constaté un changement de grille officielle ou une erreur factuelle ? Retrouvez nos
          coordonnées de contact sur la page
          <NuxtLink to="/mentions-legales" class="font-semibold text-primary underline hover:no-underline">
            Mentions légales &amp; Contact
          </NuxtLink>.
        </p>
      </section>
    </div>
  </div>
</template>
