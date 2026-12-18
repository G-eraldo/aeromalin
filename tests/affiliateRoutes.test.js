import { expect, it } from 'vitest'
import { affiliateRedirects, affiliateRoute } from '../shared/utils/affiliateRoutes.js'
import { buildNginxAffiliateRedirects } from '../shared/utils/nginxRedirects.ts'

it('conserve les destinations et le modèle de paiement de chaque lien Takeads', () => {
  const routes = affiliateRedirects()
  const nginx = buildNginxAffiliateRedirects()
  const ids = [...routes.keys()].filter(id => id.startsWith('bva_l4p_') || id.startsWith('bva_bkg_'))
  expect(ids).toHaveLength(15)
  for (const id of ids) {
    const original = routes.get(id.startsWith('bva_bkg_') ? 'booking-bva' : 'looking4-bva')
    if (!id.startsWith('bva_bkg_ibis')) expect(routes.get(id)).toBe(original.replace(/&s=[^&]+/, '&s=' + id))
    expect(nginx.split('location = /go/' + id + ' {')[1].split('}')[0]).toContain('return 302 "' + routes.get(id) + '"')
  }
})

it('isole les marchands et conserve le lien initial pour les emplacements inconnus', () => {
  expect(affiliateRoute('booking-bva', 'bva_morning_hotels')).toBe('bva_bkg_morning')
  expect(affiliateRoute('looking4-bva', 'bva_p4_alt_private')).toBe('bva_l4p_p4')
  expect(affiliateRoute('booking-bva', 'bva_p4_alt_private')).toBe('booking-bva')
  expect(affiliateRoute('looking4-bva', '__proto__')).toBe('looking4-bva')
  expect(affiliateRedirects().has('constructor')).toBe(false)
})

it('distingue le guide hôtels du bouton vol matinal', () => {
  expect(affiliateRoute('booking-bva', 'bva_hotels')).toBe('bva_bkg_hotels')
  expect(affiliateRoute('booking-bva', 'bva_hotels_ibis_budget')).toBe('bva_bkg_ibis_budget')
  expect(affiliateRoute('booking-bva', 'bva_hotels_ibis')).toBe('bva_bkg_ibis')
})

it('ouvre la fiche Booking de chaque hôtel en CPC, sans SubID', () => {
  const routes = affiliateRedirects()
  const hotel = 'https://tatrck.com/h/0Hu30_fr0V7N?model=cpc&url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Ffr%2F'
  expect(routes.get('bva_bkg_ibis_budget')).toBe(hotel + 'ibis-budget-beauvais-aeroport.fr.html')
  expect(routes.get('bva_bkg_ibis')).toBe(hotel + 'ibis-beauvais-aeroport.fr.html')
})
