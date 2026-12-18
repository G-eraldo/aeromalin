import { describe, expect, it } from 'vitest'
import { AFFILIATES, isAffiliateSlug } from '#shared/data/affiliates'
import beauvais from '~/data/airports/paris-beauvais.json'
import marseille from '~/data/airports/marseille-provence.json'

describe('transferts privés BVA — cohérence et traçabilité', () => {
  it.each(beauvais.privateTransfers)('$name : partenaire actif, prix daté et sourcé', (transfer) => {
    expect(isAffiliateSlug(transfer.id)).toBe(true)
    const partner = AFFILIATES[transfer.id as keyof typeof AFFILIATES]
    expect(partner).toMatchObject({ name: transfer.name, status: 'active', airport: 'BVA' })
    expect(transfer).toMatchObject({ isLivePrice: false, priceType: 'variable_online' })
    expect(transfer.example.verifiedAt).toBe('2026-12-18')
    expect(transfer.example.sourceUrl).toBe(partner.fallbackUrl)
  })

  it('conserve les montants relevés et ne confirme Paris → Beauvais que pour Kiwitaxi', () => {
    const [welcome, kiwitaxi] = beauvais.privateTransfers
    expect([welcome!.example.price, welcome!.example.passengers]).toEqual([158, 2])
    expect([kiwitaxi!.example.price, kiwitaxi!.example.passengers]).toEqual([212, 2])
    expect(welcome).not.toHaveProperty('toAirportSourceUrl')
    expect(kiwitaxi).toHaveProperty('toAirportSourceUrl')
  })
})

describe('partenaires Travelpayouts MRS et AirHelp', () => {
  it('propose Welcome Pickups MRS sur devis, sans aucun montant', () => {
    const [welcome] = marseille.privateTransfers
    expect(welcome).toMatchObject({
      id: 'welcome_pickups_mrs',
      isLivePrice: false,
      priceType: 'variable_online',
      sourceUrl: AFFILIATES.welcome_pickups_mrs.fallbackUrl
    })
    expect(JSON.stringify(welcome)).not.toContain('€')
    expect(welcome).not.toHaveProperty('example')
  })

  it.each([beauvais, marseille])('$iata : AirHelp pointe vers le lien de cet aéroport', (airport) => {
    const partner = AFFILIATES[airport.flightCompensationKey as keyof typeof AFFILIATES]
    expect(partner).toMatchObject({ name: 'AirHelp', status: 'active', airport: airport.iata })
  })
})
