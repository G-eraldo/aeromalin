import { describe, expect, it } from 'vitest'
import beauvaisData from '~/data/airports/paris-beauvais.json'
import {
  AFFILIATE_REL,
  OFFICIAL_REL,
  getAffiliateEntry,
  getLinkRel
} from '~/config/affiliates'
import type { AirportData } from '~/types/airport'
import {
  aerobusLinesByPrice,
  calculateAerobusReturnPrice,
  calculateCarTripCost,
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  compareAirportOptions,
  formatDateFr,
  formatDateLongFr,
  formatDuration
} from '~/utils/calculator'

const bva = beauvaisData as AirportData

describe('calculator.ts — grilles officielles Paris-Beauvais', () => {
  const p1p2 = bva.officialParkings.find((p) => p.id === 'p1-p2')!
  const p3 = bva.officialParkings.find((p) => p.id === 'p3')!
  const p4 = bva.officialParkings.find((p) => p.id === 'p4')!

  it('calcule correctement la grille P1/P2 pour 1, 2, 7, 8 et 10 jours', () => {
    expect(calculateOfficialParkingPrice(p1p2, 1)).toBe(44)
    expect(calculateOfficialParkingPrice(p1p2, 2)).toBe(63)
    expect(calculateOfficialParkingPrice(p1p2, 7)).toBe(128)
    expect(calculateOfficialParkingPrice(p1p2, 8)).toBe(160)
    expect(calculateOfficialParkingPrice(p1p2, 10)).toBe(186)
  })

  it('calcule correctement la grille P3 pour 1, 2, 5, 7, 8 et 14 jours', () => {
    expect(calculateOfficialParkingPrice(p3, 1)).toBe(27.5)
    expect(calculateOfficialParkingPrice(p3, 2)).toBe(46)
    expect(calculateOfficialParkingPrice(p3, 5)).toBe(85)
    expect(calculateOfficialParkingPrice(p3, 7)).toBe(111)
    expect(calculateOfficialParkingPrice(p3, 8)).toBe(126)
    expect(calculateOfficialParkingPrice(p3, 14)).toBe(192)
  })

  it('calcule correctement le barème de référence P4 pour 1, 2, 3, 7, 8 et 15 jours', () => {
    expect(calculateOfficialParkingPrice(p4, 1)).toBe(15)
    expect(calculateOfficialParkingPrice(p4, 2)).toBe(28.5)
    expect(calculateOfficialParkingPrice(p4, 3)).toBe(38.5)
    expect(calculateOfficialParkingPrice(p4, 7)).toBe(78.5)
    expect(calculateOfficialParkingPrice(p4, 8)).toBe(80)
    expect(calculateOfficialParkingPrice(p4, 15)).toBe(115)
  })
})

describe('calculator.ts — hypothèse parking privé avec navette', () => {
  it('applique le forfait 3 jours, l’interpolation 4-7 jours, le tarif > 7 jours et inclut sourceUrl', () => {
    expect(bva.privateParkingEstimate.sourceUrl).toMatch(/^https:\/\//)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 1)).toBe(55)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 3)).toBe(55)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 5)).toBe(62.5)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7)).toBe(70)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 8)).toBe(75)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 14)).toBe(105)
  })
})

describe('calculator.ts — Aérobus et coût trajet voiture', () => {
  const aerobus = bva.shuttles.find((s) => s.id === 'aerobus-a01')!

  it('calcule le tarif A/R Aérobus pour adultes et enfants (4-11 ans)', () => {
    expect(calculateAerobusReturnPrice(aerobus, 1, 0)).toBe(29.9)
    expect(calculateAerobusReturnPrice(aerobus, 2, 0)).toBe(59.8)
    expect(calculateAerobusReturnPrice(aerobus, 2, 2)).toBe(99.6)
    expect(calculateAerobusReturnPrice(aerobus, 6, 4)).toBe(259)
  })

  it('retient la ligne Aérobus la moins chère pour le groupe et cite l’autre', () => {
    expect(aerobusLinesByPrice(bva, 2, 1).map((s) => s.id)).toEqual(['aerobus-a04', 'aerobus-a01'])
    const { shuttleScopeNote } = compareAirportOptions(bva, { adults: 2, children: 1, days: 7, carMode: 'thermal' })
    expect(shuttleScopeNote).toMatch(/La Villette.*Porte Maillot/)
  })

  it('formate une durée de trajet', () => {
    expect([60, 65, 90].map(formatDuration)).toEqual(['1 h', '1 h 05', '1 h 30'])
  })

  it('calcule le coût voiture en mode stationnement seul, thermique et électrique', () => {
    expect(calculateCarTripCost(bva.carCost, 'parking_only', 85)).toBe(0)
    // 85 * 2 * 0.13 + 12 = 22.10 + 12 = 34.10
    expect(calculateCarTripCost(bva.carCost, 'thermal', 85)).toBe(34.1)
    // 85 * 2 * 0.05 + 12 = 8.50 + 12 = 20.50
    expect(calculateCarTripCost(bva.carCost, 'electric', 85)).toBe(20.5)
    // Distance personnalisée 50 km thermique : 50 * 2 * 0.13 + 12 = 25
    expect(calculateCarTripCost(bva.carCost, 'thermal', 50)).toBe(25)
  })
})

describe('calculator.ts — fiabilité du classement, P4 exclu et hypothèse modifiable', () => {
  it('2 adultes / 7 j en mode thermal : Aérobus sort premier et P4 n’est jamais isCheapest', () => {
    const result = compareAirportOptions(bva, {
      adults: 2,
      children: 0,
      days: 7,
      carMode: 'thermal',
      distanceKm: 85
    })

    // Aérobus A04 = 53,40 €, Privé + thermique = 70 + 34,10 = 104,10 €, P3 + thermique = 145,10 €
    expect(result.comparableWithShuttle).toBe(true)
    expect(result.carTripCost).toBe(34.1)
    expect(result.cheapest.id).toBe('aerobus')
    expect(result.cheapest.totalPrice).toBe(53.4)
    expect(result.secondBest?.id).toBe('private_parking')
    expect(result.secondBest?.totalPrice).toBe(104.1)
    expect(result.savingsVsSecondBest).toBe(50.7)
    expect(result.p4Reference.isCheapest).toBe(false)
    expect(result.p4Reference.excludedFromRanking).toBe(true)
    expect(result.options.some((o) => (o.id as string) === 'official_p4')).toBe(false)
  })

  it('7 jours en thermal : Aérobus devant jusqu’à 3 adultes, voiture devant à partir de 5 (textes du site)', () => {
    const winner = (adults: number) =>
      compareAirportOptions(bva, { adults, children: 0, days: 7, carMode: 'thermal' }).cheapest.id
    expect([1, 2, 3].map(winner)).toEqual(['aerobus', 'aerobus', 'aerobus'])
    expect([5, 6].map(winner)).toEqual(['private_parking', 'private_parking'])
  })

  it('en mode parking_only, ne classe pas l’Aérobus face au stationnement seul et exclut toujours P4', () => {
    const result = compareAirportOptions(bva, {
      adults: 2,
      children: 0,
      days: 1,
      carMode: 'parking_only'
    })

    // Stationnement seul : P3 (27,50 €) vs Privé (55 €), Aérobus hors classement, P4 (15 € réf.) exclu
    expect(result.comparableWithShuttle).toBe(false)
    expect(result.scopeSummary).toBe('Stationnement seul, trajet voiture exclu')
    expect(result.cheapest.id).toBe('official_p3')
    expect(result.cheapest.totalPrice).toBe(27.5)
    expect(result.p4Reference.isCheapest).toBe(false)
    const aerobusOpt = result.options.find((o) => o.id === 'aerobus')!
    expect(aerobusOpt.excludedFromRanking).toBe(true)
    expect(aerobusOpt.isCheapest).toBe(false)
  })

  it('prend en compte un devis personnalisé (customPrivatePrice) dans le classement', () => {
    const result = compareAirportOptions(bva, {
      adults: 3,
      children: 0,
      days: 7,
      carMode: 'thermal',
      distanceKm: 85,
      customPrivatePrice: 40
    })

    // Aérobus A04 3 adultes = 80,10 €, Privé personnalisé 40 + 34,10 = 74,10 € -> Privé gagne
    expect(result.normalizedInput.isCustomPrivatePrice).toBe(true)
    expect(result.cheapest.id).toBe('private_parking')
    expect(result.cheapest.totalPrice).toBe(74.1)
    expect(result.secondBest?.id).toBe('aerobus')
    expect(result.savingsVsSecondBest).toBe(6)
  })

  it('désigne Aérobus comme le moins cher pour 1 adulte, 7 jours en électrique', () => {
    const result = compareAirportOptions(bva, {
      adults: 1,
      children: 0,
      days: 7,
      carMode: 'electric',
      distanceKm: 85
    })

    expect(result.cheapest.id).toBe('aerobus')
    expect(result.cheapest.totalPrice).toBe(26.7)
    expect(result.options.filter((o) => o.isCheapest)).toHaveLength(1)
  })

  it('borne correctement les entrées hors limites et formate les dates FR', () => {
    const result = compareAirportOptions(bva, {
      adults: 99,
      children: -3,
      days: 60,
      carMode: 'electric',
      distanceKm: -10
    })

    expect(result.normalizedInput.adults).toBe(6)
    expect(result.normalizedInput.children).toBe(0)
    expect(result.normalizedInput.days).toBe(30)
    expect(result.normalizedInput.distanceKm).toBe(0)
    expect(formatDateFr('2026-12-17')).toBe('17/12/2026')
    expect(formatDateLongFr('2026-12-17')).toBe('17 décembre 2026')
  })

  it('applique rel="nofollow sponsored noopener noreferrer" uniquement sur les liens commerciaux affiliés', () => {
    expect(AFFILIATE_REL).toBe('nofollow sponsored noopener noreferrer')
    expect(getLinkRel(getAffiliateEntry('parkmundo-bva'))).toBe(AFFILIATE_REL)
    expect(getLinkRel(getAffiliateEntry('flibco-bva'))).toBe(AFFILIATE_REL)
    expect(getAffiliateEntry('flibco-bva').url).toBe('/go/flibco-bva')
    expect(getLinkRel(getAffiliateEntry('official_bva_parking'))).toBe(OFFICIAL_REL)
    expect(getLinkRel(getAffiliateEntry('aerobus_official'))).toBe(OFFICIAL_REL)
    expect(getLinkRel(getAffiliateEntry('sncf_ter_beauvais'))).toBe(OFFICIAL_REL)
  })
})
