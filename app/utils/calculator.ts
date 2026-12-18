import type {
  AffiliateKey,
  AirportData,
  CarCostConfig,
  OfficialParking,
  PriceType,
  PrivateParkingEstimate,
  ShuttleOption
} from '~/types/airport'

export type CarMode = 'parking_only' | 'thermal' | 'electric'

export interface CalculatorInput {
  adults: number
  children: number
  days: number
  carMode: CarMode
  distanceKm?: number
  customPrivatePrice?: number | null
}

export type ComparisonOptionId =
  | 'private_parking'
  | 'aerobus'
  | 'official_p3'

export interface ComparisonOption {
  id: ComparisonOptionId
  label: string
  subtitle: string
  basePrice: number
  carTripCost: number
  totalPrice: number
  priceType: PriceType
  badgeLabel: 'Prix de base en ligne' | 'Hypothèse modifiable' | 'Tarif officiel en ligne'
  isEstimated: boolean
  isCheapest: boolean
  excludedFromRanking: boolean
  diffFromCheapest: number | null
  affiliateKey: AffiliateKey
  ctaLabel: string
}

export interface P4ReferenceInfo {
  id: 'official_p4'
  label: string
  subtitle: string
  onlineReferencePrice: number
  carTripCost: number
  isCheapest: false
  excludedFromRanking: true
  affiliateKey: AffiliateKey
  ctaLabel: string
  notes: string
}

export interface CalculatorComparison {
  normalizedInput: {
    adults: number
    children: number
    days: number
    carMode: CarMode
    distanceKm: number
    privateParkingBasePrice: number
    isCustomPrivatePrice: boolean
  }
  carTripCost: number
  comparableWithShuttle: boolean
  scopeSummary: string
  shuttleScopeNote: string
  options: ComparisonOption[]
  p4Reference: P4ReferenceInfo
  cheapest: ComparisonOption
  secondBest: ComparisonOption | null
  savingsVsSecondBest: number
  savingsVsMostExpensive: number
  lastVerifiedFr: string
}

export function roundEur(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min
  }
  return Math.min(max, Math.max(min, Math.round(value)))
}

export function sanitizeDistance(distanceKm: number | undefined, fallback: number): number {
  if (distanceKm === undefined || !Number.isFinite(distanceKm)) {
    return fallback
  }
  return Math.max(0, Math.min(1000, Math.round(distanceKm)))
}

export function sanitizeCustomPrice(price: number | null | undefined): number | null {
  if (price === null || price === undefined || !Number.isFinite(price)) {
    return null
  }
  if (price < 0) {
    return 0
  }
  return roundEur(Math.min(2000, price))
}

export function formatDateFr(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) {
    return isoDate
  }
  return `${parts[2]}/${parts[1]}/${parts[0]}`
}

export function formatDateLongFr(isoDate: string): string {
  const parts = isoDate.split('-').map(Number)
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return isoDate
  }
  const date = new Date(Date.UTC(parts[0]!, parts[1]! - 1, parts[2]!))
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date)
}

export function formatEur(amount: number): string {
  const rounded = roundEur(amount)
  const hasCents = Math.abs(rounded - Math.round(rounded)) > 0.001
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2
  }).format(rounded)
}

/** Au-delà de 7 jours, seul le prix à 14 jours est relevé : les autres durées sont estimées. */
export const isOfficialPriceEstimated = (days: number): boolean => days > 7 && days !== 14

/** Prix de base en ligne d'un parking officiel, hors promotion. */
export function calculateOfficialParkingPrice(
  parking: OfficialParking,
  days: number
): number {
  const d = clampInt(days, 1, 30)
  if (d === 1) return parking.day1

  const week = parking.days2 + 5 * parking.extraDay3to7
  if (d <= 7) return parking.days2 + (d - 2) * parking.extraDay3to7

  // shortcut: droite entre 7 et 14 jours, prolongée au-delà ; à remplacer si d'autres durées sont relevées
  return Math.round(week + ((d - 7) * (parking.days14 - week)) / 7)
}

/**
 * Calcule l'hypothèse indicative d'un parking privé avec navette :
 * - 1 à 3 jours : forfait base 3 jours
 * - 4 à 7 jours : interpolation linéaire entre base3Days et base7Days
 * - > 7 jours : base7Days + (days - 7) * extraDayPrice
 */
export function calculatePrivateParkingEstimate(
  estimate: PrivateParkingEstimate,
  days: number
): number {
  const d = clampInt(days, 1, 30)

  if (d <= 3) {
    return roundEur(estimate.base3Days)
  }
  if (d <= 7) {
    const dailyStep = (estimate.base7Days - estimate.base3Days) / 4
    return roundEur(estimate.base3Days + (d - 3) * dailyStep)
  }
  return roundEur(estimate.base7Days + (d - 7) * estimate.extraDayPrice)
}

/**
 * Calcule le coût A/R en ligne de l'Aérobus pour le groupe (adultes + enfants 4-11 ans).
 */
export function calculateAerobusReturnPrice(
  shuttle: ShuttleOption,
  adults: number,
  children: number
): number {
  const safeAdults = clampInt(adults, 1, 6)
  const safeChildren = clampInt(children, 0, 4)

  const adultUnit = shuttle.adultReturn ?? (shuttle.adultOneWay ? shuttle.adultOneWay * 2 : 0)
  const childUnit = shuttle.childReturn ?? (shuttle.childOneWay ? shuttle.childOneWay * 2 : 0)

  return roundEur(safeAdults * adultUnit + safeChildren * childUnit)
}

/** Lignes Aérobus, de la moins chère à la plus chère en aller-retour pour le groupe. */
export function aerobusLinesByPrice(
  airport: AirportData,
  adults: number,
  children: number
): ShuttleOption[] {
  const price = (line: ShuttleOption) => calculateAerobusReturnPrice(line, adults, children)
  return airport.shuttles
    .filter((line) => line.id.startsWith('aerobus-'))
    .sort((a, b) => price(a) - price(b))
}

export function formatDuration(minutes: number): string {
  const rest = minutes % 60
  return `${Math.floor(minutes / 60)} h${rest ? ` ${String(rest).padStart(2, '0')}` : ''}`
}

/**
 * Calcule le coût du trajet voiture A/R (carburant/électricité + péage A/R).
 * Retourne 0 en mode "parking_only".
 */
export function calculateCarTripCost(
  carCost: CarCostConfig,
  carMode: CarMode,
  oneWayDistanceKm?: number
): number {
  if (carMode === 'parking_only') {
    return 0
  }

  const distance = sanitizeDistance(oneWayDistanceKm, carCost.defaultDistanceKm)
  const costPerKm =
    carMode === 'electric' ? carCost.electricCostPerKm : carCost.thermalCostPerKm

  return roundEur(distance * 2 * costPerKm + carCost.tollReturn)
}

/**
 * Compare de façon fiable les options d'accès réservables :
 * - En mode thermique ou électrique (trajet inclus), compare Parking privé (hypothèse),
 *   Aérobus A/R en ligne et Parking officiel P3 sur un périmètre homogène.
 * - En mode "parking_only" (trajet voiture exclu), ne déclare pas de gagnant face à l'Aérobus
 *   (Aérobus affiché hors classement à titre de repère) afin d'éviter un verdict trompeur.
 * - Le parking officiel P4 (dont le tarif en ligne varie selon les dates) est toujours exclu
 *   du calcul du gagnant et présenté à part en « Prix selon vos dates ».
 */
export function compareAirportOptions(
  airport: AirportData,
  input: CalculatorInput
): CalculatorComparison {
  const days = clampInt(input.days, 1, 30)
  const adults = clampInt(input.adults, 1, 6)
  const children = clampInt(input.children, 0, 4)
  const distanceKm = sanitizeDistance(input.distanceKm, airport.carCost.defaultDistanceKm)
  const defaultPrivateBase = calculatePrivateParkingEstimate(
    airport.privateParkingEstimate,
    days
  )
  const customPrivate = sanitizeCustomPrice(input.customPrivatePrice)
  const privateBase = customPrivate ?? defaultPrivateBase

  const normalizedInput = {
    adults,
    children,
    days,
    carMode: input.carMode,
    distanceKm,
    privateParkingBasePrice: privateBase,
    isCustomPrivatePrice: customPrivate !== null
  }

  const [aerobus, ...otherAerobus] = aerobusLinesByPrice(airport, adults, children)
  const p4 = airport.officialParkings.find((p) => p.id === 'p4')
  const p3 = airport.officialParkings.find((p) => p.id === 'p3')

  if (!aerobus || !p4 || !p3) {
    throw new Error(`Données incomplètes pour l'aéroport ${airport.slug}`)
  }

  const carTripCost = calculateCarTripCost(airport.carCost, input.carMode, distanceKm)
  const comparableWithShuttle = input.carMode !== 'parking_only'

  const aerobusBase = calculateAerobusReturnPrice(aerobus, adults, children)
  const p4Online = calculateOfficialParkingPrice(p4, days)
  const p3Base = calculateOfficialParkingPrice(p3, days)

  const shuttleScopeNote = [
    `${aerobus.name} A/R, hors trajet jusqu’à l’arrêt.`,
    ...otherAerobus.map((line) => `${line.name} : ${formatEur(line.adultReturn ?? 0)} A/R par adulte.`)
  ].join(' ')

  const scopeSummary =
    input.carMode === 'parking_only'
      ? 'Stationnement seul, trajet voiture exclu'
      : input.carMode === 'electric'
        ? `Trajet voiture électrique inclus (${distanceKm} km A/R + ${formatEur(airport.carCost.tollReturn)} péage)`
        : `Trajet voiture thermique inclus (${distanceKm} km A/R + ${formatEur(airport.carCost.tollReturn)} péage)`

  const parkingPrivateOpt: Omit<
    ComparisonOption,
    'isCheapest' | 'diffFromCheapest'
  > = {
    id: 'private_parking',
    label: airport.privateParkingEstimate.name,
    subtitle: 'Navette incluse — montant modifiable selon votre devis',
    basePrice: privateBase,
    carTripCost,
    totalPrice: roundEur(privateBase + carTripCost),
    priceType: airport.privateParkingEstimate.priceType,
    badgeLabel: 'Hypothèse modifiable',
    isEstimated: true,
    excludedFromRanking: false,
    affiliateKey: airport.privateParkingEstimate.affiliateKey,
    ctaLabel: 'Comparer les privés'
  }

  const officialP3Opt: Omit<ComparisonOption, 'isCheapest' | 'diffFromCheapest'> = {
    id: 'official_p3',
    label: 'Parking officiel P3',
    subtitle: 'Moins de 4 min à pied du T2 • non couvert, sans navette',
    basePrice: p3Base,
    carTripCost,
    totalPrice: roundEur(p3Base + carTripCost),
    priceType: p3.priceType,
    badgeLabel: 'Prix de base en ligne',
    isEstimated: isOfficialPriceEstimated(days),
    excludedFromRanking: false,
    affiliateKey: 'official_bva_parking',
    ctaLabel: 'Voir le parking officiel'
  }

  const aerobusOpt: Omit<ComparisonOption, 'isCheapest' | 'diffFromCheapest'> = {
    id: 'aerobus',
    label: 'Aérobus A/R (en ligne)',
    subtitle: `${adults} adulte${adults > 1 ? 's' : ''}${
      children > 0 ? ` + ${children} enfant${children > 1 ? 's' : ''}` : ''
    } • ${aerobus.name}, hors trajet jusqu’à l’arrêt`,
    basePrice: aerobusBase,
    carTripCost: 0,
    totalPrice: aerobusBase,
    priceType: aerobus.priceType,
    badgeLabel: 'Tarif officiel en ligne',
    isEstimated: false,
    excludedFromRanking: !comparableWithShuttle,
    affiliateKey: aerobus.affiliateKey,
    ctaLabel: 'Voir les billets Aérobus'
  }

  const rankedRaw = comparableWithShuttle
    ? [parkingPrivateOpt, aerobusOpt, officialP3Opt]
    : [parkingPrivateOpt, officialP3Opt]

  const sortedRanked = [...rankedRaw].sort((a, b) => a.totalPrice - b.totalPrice)
  const minTotal = sortedRanked[0]!.totalPrice
  const maxTotal = sortedRanked[sortedRanked.length - 1]!.totalPrice

  const rankedOptions: ComparisonOption[] = sortedRanked.map((opt) => ({
    ...opt,
    isCheapest: opt.totalPrice === minTotal,
    diffFromCheapest: roundEur(opt.totalPrice - minTotal)
  }))

  const options: ComparisonOption[] = comparableWithShuttle
    ? rankedOptions
    : [
        ...rankedOptions,
        {
          ...aerobusOpt,
          isCheapest: false,
          excludedFromRanking: true,
          diffFromCheapest: null
        }
      ]

  const cheapest = rankedOptions[0]!
  const secondBest = rankedOptions[1] ?? null

  const p4Reference: P4ReferenceInfo = {
    id: 'official_p4',
    label: 'Parking officiel P4 (Longue durée)',
    subtitle: '10 min à pied du T2 • non couvert, sans navette, en ligne uniquement',
    onlineReferencePrice: p4Online,
    carTripCost,
    isCheapest: false,
    excludedFromRanking: true,
    affiliateKey: 'official_bva_parking',
    ctaLabel: 'Vérifier sur le site officiel',
    notes:
      'Tarif réservable variable selon vos dates ; exclu du classement car il dépend de la réservation en ligne.'
  }

  return {
    normalizedInput,
    carTripCost,
    comparableWithShuttle,
    scopeSummary,
    shuttleScopeNote,
    options,
    p4Reference,
    cheapest,
    secondBest,
    savingsVsSecondBest: secondBest ? roundEur(secondBest.totalPrice - cheapest.totalPrice) : 0,
    savingsVsMostExpensive: roundEur(maxTotal - minTotal),
    lastVerifiedFr: formatDateFr(airport.lastVerified)
  }
}
