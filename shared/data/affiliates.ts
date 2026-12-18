export type AffiliateNetwork =
  | 'awin'
  | 'tradedoubler'
  | 'takeads'
  | 'travelpayouts'
  | 'direct'

export type AffiliateCategory =
  | 'parking'
  | 'shuttle'
  | 'bus'
  | 'transfer'
  | 'train'
  | 'hotel'
  | 'car'
  | 'compensation'

export type AffiliateAirport = 'BVA' | 'BOD' | 'BSL' | 'CRL' | 'ALL'

export type AffiliateStatus = 'pending' | 'active'

export interface AffiliateProgram<TSlug extends string = string> {
  slug: TSlug
  name: string
  network: AffiliateNetwork
  category: AffiliateCategory
  airport: AffiliateAirport
  status: AffiliateStatus
  affiliateUrl: string | null
  fallbackUrl: string
}

function defineAffiliates<const T extends { [K in keyof T]: AffiliateProgram<K & string> }>(
  catalog: T
): { readonly [K in keyof T]: AffiliateProgram<K & string> } {
  return catalog
}

/**
 * Catalogue centralisé de tous les programmes d'affiliation AeroMalin.fr.
 * Pour activer un programme validé :
 * 1. Renseigner `affiliateUrl` avec le lien tracké du réseau.
 * 2. Passer `status` de `'pending'` à `'active'`.
 */
export const AFFILIATES = defineAffiliates({
  'flibco-bva': {
    slug: 'flibco-bva',
    name: 'Flibco',
    network: 'awin',
    category: 'shuttle',
    airport: 'BVA',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.flibco.com/fr/bus-aeroport-paris-beauvais-paris'
  },
  'flixbus-bsl': {
    slug: 'flixbus-bsl',
    name: 'FlixBus',
    network: 'awin',
    category: 'bus',
    airport: 'BSL',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.flixbus.fr/'
  },
  'parclick-bva': {
    slug: 'parclick-bva',
    name: 'Parclick',
    network: 'direct',
    category: 'parking',
    airport: 'BVA',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://parclick.fr/'
  },
  'parkmundo-bva': {
    slug: 'parkmundo-bva',
    name: 'ParkMundo',
    network: 'tradedoubler',
    category: 'parking',
    airport: 'BVA',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.parkmundo.fr/parking-aeroport-beauvais'
  },
  'looking4-bva': {
    slug: 'looking4-bva',
    name: 'Looking4Parking',
    network: 'takeads',
    category: 'parking',
    airport: 'BVA',
    status: 'active',
    affiliateUrl: 'https://tatrck.com/h/0Hu30_fr0esf?model=cpa&s=aeromalin_bva_parking&url=https%3A%2F%2Fwww.looking4.com%2Ffr%2Fparking-a-aeroport%2Fparis-beauvais-bva',
    fallbackUrl: 'https://www.looking4.com/fr/parking-a-aeroport/paris-beauvais-bva'
  },
  'welcome-pickups': {
    slug: 'welcome-pickups',
    name: 'Welcome Pickups',
    network: 'travelpayouts',
    category: 'transfer',
    airport: 'ALL',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.welcomepickups.com/fr/'
  },
  welcome_pickups_bva: {
    slug: 'welcome_pickups_bva',
    name: 'Welcome Pickups',
    network: 'travelpayouts',
    category: 'transfer',
    airport: 'BVA',
    status: 'active',
    affiliateUrl: 'https://tpk.lv/2F8WruU1',
    fallbackUrl: 'https://www.welcomepickups.com/fr/paris/aeroport-paris-beauvais-au-centre-ville/'
  },
  kiwitaxi_bva: {
    slug: 'kiwitaxi_bva',
    name: 'Kiwitaxi',
    network: 'travelpayouts',
    category: 'transfer',
    airport: 'BVA',
    status: 'active',
    affiliateUrl: 'https://kiwitaxi.tpk.lv/RLzEiWq8',
    fallbackUrl: 'https://kiwitaxi.com/fr/france/paris-transfert-aeroport-beauvais'
  },
  // Lien provisoire : à remplacer par celui au sous-ID aeromalin_bva_airhelp.
  airhelp_bva: {
    slug: 'airhelp_bva',
    name: 'AirHelp',
    network: 'travelpayouts',
    category: 'compensation',
    airport: 'BVA',
    status: 'active',
    affiliateUrl: 'https://airhelp.tpk.lv/oxaWNm1e',
    fallbackUrl: 'https://www.airhelp.com/fr/'
  },
  omio: {
    slug: 'omio',
    name: 'Omio',
    network: 'travelpayouts',
    category: 'train',
    airport: 'ALL',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.omio.fr/'
  },
  'booking-bva': {
    slug: 'booking-bva',
    name: 'Booking.com',
    network: 'takeads',
    category: 'hotel',
    airport: 'BVA',
    status: 'active',
    affiliateUrl: 'https://tatrck.com/h/0Hu30_fr0V7N?model=cpa&s=aeromalin_bva_hotel&url=https%3A%2F%2Fwww.booking.com%2Fairport%2Ffr%2Fbva.fr.html',
    fallbackUrl: 'https://www.booking.com/airport/fr/bva.fr.html'
  },
  discovercars: {
    slug: 'discovercars',
    name: 'Discover Cars',
    network: 'travelpayouts',
    category: 'car',
    airport: 'ALL',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.discovercars.com/fr'
  },
  airhelp: {
    slug: 'airhelp',
    name: 'AirHelp',
    network: 'travelpayouts',
    category: 'compensation',
    airport: 'ALL',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.airhelp.com/fr/'
  }
})

export type AffiliateSlug = keyof typeof AFFILIATES

export function isAffiliateSlug(value: string | undefined): value is AffiliateSlug {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(AFFILIATES, value)
}

export function resolveAffiliateUrl(slug: AffiliateSlug): string {
  const entry = AFFILIATES[slug]
  const trimmedAffiliateUrl = entry.affiliateUrl?.trim()

  if (entry.status === 'active' && trimmedAffiliateUrl) {
    return trimmedAffiliateUrl
  }

  return entry.fallbackUrl
}
