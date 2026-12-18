import { describe, expect, it } from 'vitest'
import {
  AFFILIATES,
  isAffiliateSlug,
  resolveAffiliateUrl,
  type AffiliateSlug
} from '#shared/data/affiliates'
import { buildNginxAffiliateRedirects } from '#shared/utils/nginxRedirects'

describe('shared/data/affiliates.ts — catalogue et résolution des liens', () => {
  const pendingSlugs: AffiliateSlug[] = [
    'flibco-bva',
    'flixbus-bsl',
    'parclick-bva',
    'parkmundo-bva',
    'looking4-bva',
    'welcome-pickups',
    'omio',
    'booking-bva',
    'discovercars',
    'airhelp'
  ]

  it('contient les 10 programmes pending avec fallback https et les 3 partenaires Travelpayouts actifs', () => {
    expect(Object.keys(AFFILIATES).sort()).toEqual(
      [...pendingSlugs, 'welcome_pickups_bva', 'kiwitaxi_bva', 'airhelp_bva'].sort()
    )
    expect(resolveAffiliateUrl('welcome_pickups_bva')).toBe('https://tpk.lv/2F8WruU1')
    expect(resolveAffiliateUrl('kiwitaxi_bva')).toBe('https://kiwitaxi.tpk.lv/RLzEiWq8')
    expect(resolveAffiliateUrl('airhelp_bva')).toBe('https://airhelp.tpk.lv/oxaWNm1e')

    for (const slug of pendingSlugs) {
      const entry = AFFILIATES[slug]
      expect(entry.slug).toBe(slug)
      expect(entry.status).toBe('pending')
      expect(entry.affiliateUrl).toBeNull()
      expect(entry.fallbackUrl).toMatch(/^https:\/\//)
      expect(resolveAffiliateUrl(slug)).toBe(entry.fallbackUrl)
    }
  })

  it('valide strictement les slugs et bloque les clés du prototype Object', () => {
    expect(isAffiliateSlug('flibco-bva')).toBe(true)
    expect(isAffiliateSlug('slug-inexistant')).toBe(false)
    expect(isAffiliateSlug('__proto__')).toBe(false)
    expect(isAffiliateSlug('constructor')).toBe(false)
    expect(isAffiliateSlug('toString')).toBe(false)
    expect(isAffiliateSlug(undefined)).toBe(false)
  })

  it('bascule sur affiliateUrl uniquement quand status === "active" et affiliateUrl est renseignée', () => {
    const original = { ...AFFILIATES['flibco-bva'] }
    const mutableEntry = AFFILIATES['flibco-bva'] as {
      status: 'pending' | 'active'
      affiliateUrl: string | null
    }

    try {
      // Pending + URL présente -> doit conserver le fallback
      mutableEntry.status = 'pending'
      mutableEntry.affiliateUrl = 'https://www.awin1.com/cread.php?awinmid=1234'
      expect(resolveAffiliateUrl('flibco-bva')).toBe(original.fallbackUrl)

      // Active + URL vide -> doit conserver le fallback
      mutableEntry.status = 'active'
      mutableEntry.affiliateUrl = '   '
      expect(resolveAffiliateUrl('flibco-bva')).toBe(original.fallbackUrl)

      // Active + URL valide -> renvoie le lien affilié
      mutableEntry.status = 'active'
      mutableEntry.affiliateUrl = 'https://www.awin1.com/cread.php?awinmid=1234'
      expect(resolveAffiliateUrl('flibco-bva')).toBe(
        'https://www.awin1.com/cread.php?awinmid=1234'
      )
    } finally {
      mutableEntry.status = original.status
      mutableEntry.affiliateUrl = original.affiliateUrl
    }
  })

  it('génère la configuration Nginx 302 + headers noindex/no-store + 404 de repli', () => {
    const conf = buildNginxAffiliateRedirects()
    expect(conf).toContain('location = /go/flibco-bva {')
    expect(conf).toContain('add_header X-Robots-Tag "noindex, nofollow" always;')
    expect(conf).toContain('add_header Cache-Control "no-store, max-age=0" always;')
    expect(conf).toContain('add_header Referrer-Policy "no-referrer-when-downgrade" always;')
    expect(conf).toContain(
      'return 302 "https://www.flibco.com/fr/bus-aeroport-paris-beauvais-paris";'
    )
    expect(conf).toContain('location ^~ /go/ {')
    expect(conf).toContain('return 404;')
  })
})
