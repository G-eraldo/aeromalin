import type { AffiliateSlug } from '#shared/data/affiliates'

export type PriceType =
  | 'published_online_fare'
  | 'starting_from_fare'
  | 'published_onsite_grid'
  | 'published_reference_grid'
  | 'estimated_range'
  | 'variable_online'

export interface ShuttleOption {
  id: string
  name: string
  priceType: PriceType
  adultOneWay?: number
  adultReturn?: number
  adultOneWayMin?: number
  childOneWay?: number
  childReturn?: number
  durationMin: number
  notes?: string
  isLivePrice: boolean
  verifiedAt: string
  sourceUrl: string
  affiliateKey: AffiliateKey
}

export interface OfficialParking {
  id: 'p1-p2' | 'p3' | 'p4'
  name: string
  access: string
  priceType: PriceType
  day1: number
  days2: number
  extraDay3to7: number
  day8: number
  extraDayAfter8: number
  notes?: string
  isLivePrice: boolean
  verifiedAt: string
  sourceUrl: string
}

export interface PrivateParkingEstimate {
  name: string
  priceType: PriceType
  base3Days: number
  base7Days: number
  extraDayPrice: number
  isLivePrice: boolean
  verifiedAt: string
  notes: string
  sourceUrl: string
  affiliateKey: AffiliateKey
}

export interface PrivateTransfer {
  id: AffiliateSlug
  name: string
  description: string
  priceType: PriceType
  isLivePrice: boolean
  /** Page de l'opérateur attestant le sens Paris → aéroport ; absente si non confirmé. */
  toAirportSourceUrl?: string
  /** Exemple tarifaire daté, uniquement dans le sens aéroport → Paris. */
  example: {
    price: number
    isStartingPrice: boolean
    conditions?: string
    passengers: number
    durationMin: number
    verifiedAt: string
    sourceUrl: string
  }
}

export interface CarCostConfig {
  defaultDistanceKm: number
  thermalCostPerKm: number
  electricCostPerKm: number
  tollReturn: number
}

export interface PrivateOperator {
  id: string
  verifiedAt: string
  /** Devis relevé sur le site de l'opérateur, de 9 h à 9 h. */
  directQuote?: { period: string; days7: number }
  /** Prix affichés sans dates par un comparateur. */
  displayedPrices: { source: string; days3: number; days7: number; days15: number }
  datedQuote?: { source: string; period: string; outdoor: number; covered: number }
  sources: { label: string; url: string }[]
}

export interface AirportData {
  slug: string
  name: string
  iata: string
  lastVerified: string
  shuttles: ShuttleOption[]
  officialParkings: OfficialParking[]
  /** Prix de réservation relevés sur le site officiel (midi à midi). */
  officialQuotes: { verifiedAt: string; quotes: { days: number; period: string; p4: number; p3: number; p1p2: number }[] }
  privateParkingEstimate: PrivateParkingEstimate
  privateOperators: PrivateOperator[]
  privateTransfers: PrivateTransfer[]
  /** Partenaire d'indemnisation des vols ; absent = encart AirHelp masqué. */
  flightCompensationKey?: AffiliateSlug
  carCost: CarCostConfig
}

export type OfficialLinkKey =
  | 'aerobus_official'
  | 'official_bva_parking'
  | 'sncf_ter_beauvais'

export type AffiliateKey = AffiliateSlug | OfficialLinkKey

export interface AffiliateEntry {
  key: AffiliateKey
  merchant: string
  network: string
  defaultLabel: string
  url: string
  isAffiliate: boolean
  notes?: string
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface FaqItem {
  question: string
  answer: string
}
