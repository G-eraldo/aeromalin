import { expect, it } from 'vitest'
import { affiliateRedirects, affiliateRoute } from '../shared/utils/affiliateRoutes.js'
import { buildNginxAffiliateRedirects } from '../shared/utils/nginxRedirects.ts'

it('conserve les destinations et le modèle CPA pour chaque SubID Takeads', () => {
  const routes = affiliateRedirects()
  const nginx = buildNginxAffiliateRedirects()
  const ids = [...routes.keys()].filter(id => id.startsWith('bva_l4p_') || id.startsWith('bva_bkg_'))
  expect(ids).toHaveLength(13)
  for (const id of ids) {
    const original = routes.get(id.startsWith('bva_bkg_') ? 'booking-bva' : 'looking4-bva')
    expect(routes.get(id)).toBe(original.replace(/&s=[^&]+/, '&s=' + id))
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
})
