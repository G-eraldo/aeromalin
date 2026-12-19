import { AFFILIATES, resolveAffiliateUrl } from '../data/affiliates.ts'

const placements = new Map([
  ['looking4-bva', new Map([
    ['home_parking_partner', 'bva_l4p_home'],
    ['hub_parking', 'bva_l4p_hub'],
    ['outils_hub_private_parking', 'bva_l4p_calc'],
    ['bva_parking_pillar_private_parking', 'bva_l4p_park_calc'],
    ['bva_parking_pillar_table_private', 'bva_l4p_park_table'],
    ['bva_pillar_week_card', 'bva_l4p_park_week'],
    ['bva_p4_alt_private', 'bva_l4p_p4'],
    ['bva_keyless_private', 'bva_l4p_keyless'],
    ['bva_jt_hero_compare', 'bva_l4p_jt'],
    ['bva_airparking_hero_compare', 'bva_l4p_air'],
    ['bva_morning_private_parking', 'bva_l4p_morning']
  ])],
  ['booking-bva', new Map([
    ['bva_morning_hotels', 'bva_bkg_morning'],
    ['bva_hotels', 'bva_bkg_hotels'],
    ['bva_hotels_ibis_budget', 'bva_bkg_ibis_budget'],
    ['bva_hotels_ibis', 'bva_bkg_ibis']
  ])]
])

// Fiche précise ouverte à la place de la page générale du marchand.
const deepLinks = new Map([
  ['bva_bkg_ibis_budget', 'https://www.booking.com/hotel/fr/ibis-budget-beauvais-aeroport.fr.html'],
  ['bva_bkg_ibis', 'https://www.booking.com/hotel/fr/ibis-beauvais-aeroport.fr.html']
])

export function affiliateRoute(slug, placement) {
  return placements.get(slug)?.get(placement) ?? slug
}

// Même liste fermée pour Nuxt et Nginx, y compris les anciens liens /go/.
export function affiliateRedirects() {
  const routes = new Map()
  for (const entry of Object.values(AFFILIATES)) {
    const target = resolveAffiliateUrl(entry.slug)
    if (!target) continue
    routes.set(entry.slug, target)
    for (const subId of placements.get(entry.slug)?.values() ?? []) {
      const url = new URL(target)
      if (url.hostname === 'tatrck.com') {
        // Takeads n'accepte pas de SubID en CPC (Booking) : le bouton cliqué se lit alors dans GA4.
        if (url.searchParams.get('model') === 'cpa') url.searchParams.set('s', subId)
        if (deepLinks.has(subId)) url.searchParams.set('url', deepLinks.get(subId))
      }
      routes.set(subId, url.href)
    }
  }
  return routes
}
