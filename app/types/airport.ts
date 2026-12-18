export type PriceType =
  | 'published_online_fare'
  | 'starting_from_fare'
  | 'published_onsite_grid'
  | 'published_reference_grid'
  | 'estimated_range'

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
  days8: number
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

export interface CarCostConfig {
  defaultDistanceKm: number
  thermalCostPerKm: number
  electricCostPerKm: number
  tollReturn: number
}

export interface AirportData {
  slug: string
  name: string
  iata: string
  lastVerified: string
  shuttles: ShuttleOption[]
  officialParkings: OfficialParking[]
  privateParkingEstimate: PrivateParkingEstimate
  carCost: CarCostConfig
}

export type AffiliateKey =
  | 'parkmundo_beauvais'
  | 'parkos_beauvais'
  | 'looking4parking_beauvais'
  | 'parclick_beauvais'
  | 'aerobus_official'
  | 'flibco_beauvais'
  | 'terravision_beauvais'
  | 'welcome_pickups_beauvais'
  | 'booking_beauvais_hotels'
  | 'official_bva_parking'
  | 'sncf_ter_beauvais'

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
