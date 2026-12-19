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

  it('retrouve chaque prix relevé en 2027 (décembre 2026 est un relevé plus bas)', () => {
    const quotes = bva.officialQuotes.quotes.filter((q) => q.period.endsWith('2027'))
    expect(quotes).toHaveLength(14)
    for (const q of quotes) {
      expect([p4, p3, p1p2].map((lot) => calculateOfficialParkingPrice(lot, q.days))).toEqual([q.p4, q.p3, q.p1p2])
    }
  })

  it('garde P3 et P4 au même prix de base, condition de leur ligne commune', () => {
    for (let d = 1; d <= 30; d++) {
      expect(calculateOfficialParkingPrice(p4, d)).toBe(calculateOfficialParkingPrice(p3, d))
    }
  })

  it('confirme les conseils de la page parking : saut au 8e jour, écart P1/P2 et privé dès 3 jours', () => {
    const p4Price = (d: number) => calculateOfficialParkingPrice(p4, d)
    expect(p4Price(8) - p4Price(7)).toBe(40)
    for (let d = 8; d <= 30; d++) expect(calculateOfficialParkingPrice(p1p2, d) - p4Price(d)).toBe(2)
    for (let d = 3; d <= 30; d++) {
      expect(calculatePrivateParkingEstimate(bva.privateParkingEstimate, d)).toBeLessThan(p4Price(d))
    }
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

  it('retient la ligne Aérobus la moins chère par défaut, permet de choisir A01 et exclut Flibco', () => {
    expect(aerobusLinesByPrice(bva, 2, 1).map((s) => s.id)).toEqual(['aerobus-a04', 'aerobus-a01'])
    const defaultRes = compareAirportOptions(bva, { adults: 2, children: 1, days: 7, carMode: 'thermal' })
    expect(defaultRes.normalizedInput.shuttleId).toBe('aerobus-a04')
    expect(defaultRes.shuttleScopeNote).toMatch(/La Villette.*Porte Maillot/)

    const a01Res = compareAirportOptions(bva, {
      adults: 2,
      children: 1,
      days: 7,
      carMode: 'thermal',
      shuttleId: 'aerobus-a01'
    })
    // 2 * 29,90 + 1 * 19,90 = 79,70 €
    expect(a01Res.normalizedInput.shuttleId).toBe('aerobus-a01')
    expect(a01Res.options.find((o) => o.id === 'aerobus')?.totalPrice).toBe(79.7)
    expect(a01Res.shuttleScopeNote).toMatch(/Porte Maillot.*La Villette/)

    const flibcoFallback = compareAirportOptions(bva, {
      adults: 2,
      children: 0,
      days: 7,
      carMode: 'thermal',
      shuttleId: 'flibco-paris'
    })
    expect(flibcoFallback.normalizedInput.shuttleId).toBe('aerobus-a04')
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

describe('calculator.ts — fiabilité du classement et hypothèse modifiable', () => {
  it('2 adultes / 7 j en mode thermal : Aérobus sort premier', () => {
    const result = compareAirportOptions(bva, {
      adults: 2,
      children: 0,
      days: 7,
      carMode: 'thermal',
      distanceKm: 85
    })

    // Aérobus A04 = 53,40 €, Privé + thermique = 70 + 34,10 = 104,10 €, P3 + thermique = 139,10 €
    expect(result.comparableWithShuttle).toBe(true)
    expect(result.carTripCost).toBe(34.1)
    expect(result.cheapest.id).toBe('aerobus')
    expect(result.cheapest.totalPrice).toBe(53.4)
    expect(result.secondBest?.id).toBe('private_parking')
    expect(result.secondBest?.totalPrice).toBe(104.1)
    expect(result.savingsVsSecondBest).toBe(50.7)
  })

  it('7 jours en thermal : Aérobus devant jusqu’à 3 adultes, voiture devant à partir de 5 (textes du site)', () => {
    const winner = (adults: number) =>
      compareAirportOptions(bva, { adults, children: 0, days: 7, carMode: 'thermal' }).cheapest.id
    expect([1, 2, 3].map(winner)).toEqual(['aerobus', 'aerobus', 'aerobus'])
    expect([5, 6].map(winner)).toEqual(['private_parking', 'private_parking'])
  })

  it('en mode parking_only, ne classe pas l’Aérobus face au stationnement seul', () => {
    const result = compareAirportOptions(bva, {
      adults: 2,
      children: 0,
      days: 1,
      carMode: 'parking_only'
    })

    // Stationnement seul : P3 ou P4 (35 €) vs Privé (55 €), Aérobus hors classement
    expect(result.comparableWithShuttle).toBe(false)
    expect(result.scopeSummary).toBe('Stationnement seul, trajet voiture exclu')
    expect(result.cheapest.id).toBe('official_p3')
    expect(result.cheapest.totalPrice).toBe(35)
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

  it('applique rel="sponsored noopener" uniquement sur les liens commerciaux affiliés', () => {
    expect(AFFILIATE_REL).toBe('sponsored noopener')
    expect(getLinkRel(getAffiliateEntry('parkmundo-bva'))).toBe(AFFILIATE_REL)
    expect(getLinkRel(getAffiliateEntry('flibco-bva'))).toBe(AFFILIATE_REL)
    expect(getAffiliateEntry('flibco-bva').url).toBe('/go/flibco-bva')
    expect(getLinkRel(getAffiliateEntry('official_bva_parking'))).toBe(OFFICIAL_REL)
    expect(getLinkRel(getAffiliateEntry('aerobus_official'))).toBe(OFFICIAL_REL)
    expect(getLinkRel(getAffiliateEntry('sncf_ter_beauvais'))).toBe(OFFICIAL_REL)
  })
})
