import { AFFILIATES, resolveAffiliateUrl, type AffiliateSlug } from '../data/affiliates.ts'

export function buildNginxAffiliateRedirects(): string {
  const slugs = Object.keys(AFFILIATES) as AffiliateSlug[]

  const blocks = slugs.map((slug) => {
    const targetUrl = resolveAffiliateUrl(slug)
    const parsed = new URL(targetUrl)

    if (parsed.protocol !== 'https:' || /["\r\n$]/.test(targetUrl)) {
      throw new Error(`URL affiliée invalide pour la configuration Nginx (${slug}): ${targetUrl}`)
    }

    return [
      `location = /go/${slug} {`,
      '    add_header Strict-Transport-Security "max-age=31536000" always;',
      '    add_header X-Content-Type-Options "nosniff" always;',
      '    add_header X-Robots-Tag "noindex, nofollow" always;',
      '    add_header Cache-Control "no-store, max-age=0" always;',
      '    add_header Referrer-Policy "no-referrer-when-downgrade" always;',
      `    return 302 "${targetUrl}";`,
      '}'
    ].join('\n')
  })

  const fallback404 = [
    'location = /go {',
    '    add_header X-Robots-Tag "noindex, nofollow" always;',
    '    add_header Cache-Control "no-store, max-age=0" always;',
    '    return 404;',
    '}',
    'location ^~ /go/ {',
    '    add_header X-Robots-Tag "noindex, nofollow" always;',
    '    add_header Cache-Control "no-store, max-age=0" always;',
    '    return 404;',
    '}'
  ].join('\n')

  return [
    '# Généré automatiquement au build depuis shared/data/affiliates.ts — ne pas éditer manuellement.',
    ...blocks,
    fallback404,
    ''
  ].join('\n\n')
}
