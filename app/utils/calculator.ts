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
  badgeLabel: 'Tarif officiel publié' | 'Hypothèse modifiable' | 'Tarif officiel en ligne'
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
  overstayReferencePrice: number
  carTripCost: number
  minDays?: number
  variablePriceHint?: string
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

/**
 * Calcule le tarif d'un parking officiel selon la grille vérifiée (1j, 2j, 3-7j, 8j, >8j).
 */
export function calculateOfficialParkingPrice(
  parking: OfficialParking,
  days: number
): number {
  const d = clampInt(days, 1, 30)

  if (d === 1) {
    return roundEur(parking.day1)
  }
  if (d === 2) {
    return roundEur(parking.days2)
  }
  if (d <= 7) {
    return roundEur(parking.days2 + (d - 2) * parking.extraDay3to7)
  }
  if (d === 8) {
    return roundEur(parking.days8)
  }
  return roundEur(parking.days8 + (d - 8) * parking.extraDayAfter8)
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

  const aerobus =
    airport.shuttles.find((s) => s.id === 'aerobus-a01') ?? airport.shuttles[0]
  const variableId = airport.variableOfficialParkingId ?? 'p4'
  const rankedId = airport.rankedOfficialParkingId ?? 'p3'
  const p4 = airport.officialParkings.find((p) => p.id === variableId)
  const p3 = airport.officialParkings.find((p) => p.id === rankedId)

  if (!aerobus || !p4 || !p3) {
    throw new Error(`Données incomplètes pour l'aéroport ${airport.slug}`)
  }

  const carTripCost = calculateCarTripCost(airport.carCost, input.carMode, distanceKm)
  const comparableWithShuttle = input.carMode !== 'parking_only'

  const aerobusBase = calculateAerobusReturnPrice(aerobus, adults, children)
  const p4OverstayRef = calculateOfficialParkingPrice(p4, days)
  const p3Base = calculateOfficialParkingPrice(p3, days)

  const officialParkingKey: AffiliateKey = airport.officialParkingLinkKey ?? 'official_bva_parking'
  const shuttleScopeNote =
    airport.shuttleScopeNote ??
    'Aérobus A/R hors trajet jusqu’à Porte Maillot ou Paris La Villette.'
  const shuttleOriginLabel = airport.shuttleOriginLabel ?? 'Porte Maillot / La Villette'
  const shuttleLabel = airport.shuttleLabel ?? 'Aérobus A/R (en ligne)'
  const shuttleCtaLabel = airport.shuttleCtaLabel ?? 'Voir les billets Aérobus'

  const tollSuffix =
    airport.carCost.tollReturn > 0
      ? ` + ${formatEur(airport.carCost.tollReturn)} péage`
      : ', sans péage'

  const scopeSummary =
    input.carMode === 'parking_only'
      ? 'Stationnement seul, trajet voiture exclu'
      : input.carMode === 'electric'
        ? `Trajet voiture électrique inclus (${distanceKm * 2} km A/R${tollSuffix})`
        : `Trajet voiture thermique inclus (${distanceKm * 2} km A/R${tollSuffix})`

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
    label: p3.name,
    subtitle: p3.access,
    basePrice: p3Base,
    carTripCost,
    totalPrice: roundEur(p3Base + carTripCost),
    priceType: p3.priceType,
    badgeLabel: 'Tarif officiel publié',
    isEstimated: false,
    excludedFromRanking: false,
    affiliateKey: officialParkingKey,
    ctaLabel: 'Voir le parking officiel'
  }

  const aerobusOpt: Omit<ComparisonOption, 'isCheapest' | 'diffFromCheapest'> = {
    id: 'aerobus',
    label: shuttleLabel,
    subtitle: `${adults} adulte${adults > 1 ? 's' : ''}${
      children > 0 ? ` + ${children} enfant${children > 1 ? 's' : ''}` : ''
    } • hors trajet jusqu’à ${shuttleOriginLabel}`,
    basePrice: aerobusBase,
    carTripCost: 0,
    totalPrice: aerobusBase,
    priceType: aerobus.priceType,
    badgeLabel: 'Tarif officiel en ligne',
    isEstimated: false,
    excludedFromRanking: !comparableWithShuttle,
    affiliateKey: aerobus.affiliateKey,
    ctaLabel: shuttleCtaLabel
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
    label: p4.name,
    subtitle: p4.access,
    overstayReferencePrice: p4OverstayRef,
    carTripCost,
    minDays: p4.minDays,
    variablePriceHint: p4.variableDisplayLabel,
    isCheapest: false,
    excludedFromRanking: true,
    affiliateKey: officialParkingKey,
    ctaLabel: 'Vérifier sur le site officiel',
    notes:
      p4.notes ??
      'Tarif réservable variable selon vos dates ; exclu du classement car le prix en ligne évolue selon le remplissage.'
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
