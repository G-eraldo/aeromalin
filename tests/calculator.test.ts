import { describe, expect, it } from 'vitest'
import beauvaisData from '~/data/airports/paris-beauvais.json'
import marseilleData from '~/data/airports/marseille-provence.json'
import {
  AFFILIATE_REL,
  OFFICIAL_REL,
  getAffiliateEntry,
  getLinkRel
} from '~/config/affiliates'
import type { AirportData } from '~/types/airport'
import {
  calculateAerobusReturnPrice,
  calculateCarTripCost,
  calculateOfficialParkingPrice,
  calculatePrivateParkingEstimate,
  compareAirportOptions,
  formatDateFr,
  formatDateLongFr
} from '~/utils/calculator'

const bva = beauvaisData as AirportData
const mrs = marseilleData as AirportData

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
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 1)).toBe(30)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 3)).toBe(30)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 5)).toBe(41)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 7)).toBe(52)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 8)).toBe(58)
    expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, 14)).toBe(94)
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

    // Aérobus = 59,80 €, Privé + thermique = 52 + 34,10 = 86,10 €, P3 + thermique = 145,10 €
    expect(result.comparableWithShuttle).toBe(true)
    expect(result.carTripCost).toBe(34.1)
    expect(result.cheapest.id).toBe('aerobus')
    expect(result.cheapest.totalPrice).toBe(59.8)
    expect(result.secondBest?.id).toBe('private_parking')
    expect(result.secondBest?.totalPrice).toBe(86.1)
    expect(result.savingsVsSecondBest).toBe(26.3)
    expect(result.p4Reference.isCheapest).toBe(false)
    expect(result.p4Reference.excludedFromRanking).toBe(true)
    expect(result.options.some((o) => (o.id as string) === 'official_p4')).toBe(false)
  })

  it('en mode parking_only, ne classe pas l’Aérobus face au stationnement seul et exclut toujours P4', () => {
    const result = compareAirportOptions(bva, {
      adults: 2,
      children: 0,
      days: 1,
      carMode: 'parking_only'
    })

    // Stationnement seul : P3 (27,50 €) vs Privé (30 €), Aérobus hors classement, P4 (15 € réf.) exclu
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

    // Aérobus 3 adultes = 89,70 €, Privé personnalisé 40 + 34,10 = 74,10 € -> Privé gagne
    expect(result.normalizedInput.isCustomPrivatePrice).toBe(true)
    expect(result.cheapest.id).toBe('private_parking')
    expect(result.cheapest.totalPrice).toBe(74.1)
    expect(result.secondBest?.id).toBe('aerobus')
    expect(result.savingsVsSecondBest).toBe(15.6)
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
    expect(result.cheapest.totalPrice).toBe(29.9)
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
    expect(getLinkRel(getAffiliateEntry('parkmundo-mrs'))).toBe(AFFILIATE_REL)
    expect(getLinkRel(getAffiliateEntry('official_mrs_parking'))).toBe(OFFICIAL_REL)
    expect(getLinkRel(getAffiliateEntry('navette_mrs_official'))).toBe(OFFICIAL_REL)
  })
})

describe('calculator.ts — Silo 2 Marseille-Provence (MRS)', () => {
  it('compare correctement Navette A1 (26 € A/R), Privé et Éco (P5/P7) sans péage, avec Super Éco exclu du classement', () => {
    const result = compareAirportOptions(mrs, {
      adults: 2,
      children: 0,
      days: 7,
      carMode: 'thermal',
      distanceKm: 27
    })

    // Trajet thermique 27 km A/R sans péage : 27 * 2 * 0.13 = 7.02 €
    // Navette A1 2 adultes = 52 €, Privé = 46 + 7.02 = 53.02 €, Éco P5/P7 = 97.30 + 7.02 = 104.32 €
    expect(result.carTripCost).toBe(7.02)
    expect(result.scopeSummary).toContain('sans péage')
    expect(result.cheapest.id).toBe('aerobus')
    expect(result.cheapest.totalPrice).toBe(52)
    expect(result.secondBest?.id).toBe('private_parking')
    expect(result.secondBest?.totalPrice).toBe(53.02)
    expect(result.p4Reference.label).toContain('Super Éco')
    expect(result.p4Reference.minDays).toBe(4)
    expect(result.p4Reference.variablePriceHint).toBe('Selon dates')
    expect(result.p4Reference.isCheapest).toBe(false)
    expect(result.p4Reference.excludedFromRanking).toBe(true)
  })
})
