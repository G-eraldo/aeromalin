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
    'parkmundo-mrs',
    'looking4-mrs',
    'booking-mrs',
    'welcome-pickups',
    'omio',
    'booking-bva',
    'discovercars',
    'airhelp'
  ]

  it('contient les programmes pending avec fallback https et les partenaires Travelpayouts actifs', () => {
    const activeUrls = {
      welcome_pickups_bva: 'https://tpk.lv/2F8WruU1',
      kiwitaxi_bva: 'https://kiwitaxi.tpk.lv/RLzEiWq8',
      welcome_pickups_mrs: 'https://tpk.lv/siQRNrBV',
      airhelp_bva: 'https://airhelp.tpk.lv/oxaWNm1e',
      airhelp_mrs: 'https://airhelp.tpk.lv/oxaWNm1e'
    } as const
    expect(Object.keys(AFFILIATES).sort()).toEqual(
      [...pendingSlugs, ...Object.keys(activeUrls)].sort()
    )
    for (const [slug, url] of Object.entries(activeUrls)) {
      expect(resolveAffiliateUrl(slug as AffiliateSlug)).toBe(url)
    }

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
