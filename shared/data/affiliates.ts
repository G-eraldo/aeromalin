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

export type AffiliateAirport = 'BVA' | 'MRS' | 'BOD' | 'BSL' | 'CRL' | 'ALL'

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
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.looking4.com/fr/parking-aeroport/beauvais'
  },
  'parkmundo-mrs': {
    slug: 'parkmundo-mrs',
    name: 'ParkMundo',
    network: 'tradedoubler',
    category: 'parking',
    airport: 'MRS',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.parkmundo.fr/parking-aeroport-marseille'
  },
  'looking4-mrs': {
    slug: 'looking4-mrs',
    name: 'Looking4Parking',
    network: 'takeads',
    category: 'parking',
    airport: 'MRS',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.looking4.com/fr/parking-a-aeroport/marseille-mrs'
  },
  'booking-mrs': {
    slug: 'booking-mrs',
    name: 'Booking.com',
    network: 'travelpayouts',
    category: 'hotel',
    airport: 'MRS',
    status: 'pending',
    affiliateUrl: null,
    fallbackUrl: 'https://www.booking.com/airport/fr/mrs.fr.html'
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
  welcome_pickups_mrs: {
    slug: 'welcome_pickups_mrs',
    name: 'Welcome Pickups',
    network: 'travelpayouts',
    category: 'transfer',
    airport: 'MRS',
    status: 'active',
    affiliateUrl: 'https://tpk.lv/siQRNrBV',
    fallbackUrl: 'https://www.welcomepickups.com/fr/marseille/airport-taxi/'
  },
  // Lien provisoire partagé avec MRS : à remplacer par un lien au sous-ID aeromalin_bva_airhelp.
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
  airhelp_mrs: {
    slug: 'airhelp_mrs',
    name: 'AirHelp',
    network: 'travelpayouts',
    category: 'compensation',
    airport: 'MRS',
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
    network: 'travelpayouts',
    category: 'hotel',
    airport: 'BVA',
    status: 'pending',
    affiliateUrl: null,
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
