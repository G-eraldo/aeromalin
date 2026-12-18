import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  FIRST_PUBLISHED_DATE,
  SITE_NAME,
  SITE_PUBLISHER,
  SITE_URL
} from '~/config/site'

export interface AeroSeoOptions {
  title: string
  description: string
  path: string
  ogType?: 'website' | 'article'
  image?: string
  imageAlt?: string
  datePublished?: string
  dateModified?: string
  schemaType?: 'home' | 'article' | 'webpage'
  noindex?: boolean
}

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === '/') {
    return '/'
  }
  const withLeading = path.startsWith('/') ? path : `/${path}`
  return withLeading.replace(/\/+$/, '')
}

function toAbsoluteImageUrl(image?: string): string {
  if (!image) {
    return DEFAULT_OG_IMAGE
  }
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image
  }
  const normalized = image.startsWith('/') ? image : `/${image}`
  return `${SITE_URL}${normalized}`
}

export function useAeroSeo(options: AeroSeoOptions): void {
  const cleanPath = normalizeCanonicalPath(options.path)
  const canonicalUrl = cleanPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`
  const imageUrl = toAbsoluteImageUrl(options.image)
  const imageAlt = options.imageAlt ?? DEFAULT_OG_IMAGE_ALT
  const resolvedOgType =
    options.ogType ?? (options.schemaType === 'article' ? 'article' : 'website')
  const publishedDate = options.datePublished ?? FIRST_PUBLISHED_DATE
  // Évite d’émettre une date de modification antérieure à la date de publication (ex. relevé tarifaire du 17/12 pour un article publié le 18/12).
  const modifiedDate =
    options.dateModified && options.dateModified >= publishedDate
      ? options.dateModified
      : undefined

  useSeoMeta({
    title: options.title,
    description: options.description,
    robots: options.noindex ? 'noindex, follow' : undefined,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: resolvedOgType,
    ogUrl: canonicalUrl,
    ogSiteName: SITE_NAME,
    ogLocale: 'fr_FR',
    ogImage: imageUrl,
    ogImageAlt: imageAlt,
    ogImageWidth: DEFAULT_OG_IMAGE_WIDTH,
    ogImageHeight: DEFAULT_OG_IMAGE_HEIGHT,
    articlePublishedTime: resolvedOgType === 'article' ? publishedDate : undefined,
    articleModifiedTime: resolvedOgType === 'article' ? modifiedDate : undefined,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: imageUrl,
    twitterImageAlt: imageAlt
  })

  const scripts: Array<{ key: string; type: 'application/ld+json'; innerHTML: string }> = []

  if (options.schemaType === 'home') {
    const homeGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_PUBLISHER.name,
          legalName: SITE_PUBLISHER.legalName,
          url: `${SITE_URL}/`,
          email: SITE_PUBLISHER.email,
          logo: {
            '@type': 'ImageObject',
            url: SITE_PUBLISHER.logoUrl,
            width: SITE_PUBLISHER.logoWidth,
            height: SITE_PUBLISHER.logoHeight
          },
          founder: {
            '@type': 'Person',
            name: SITE_PUBLISHER.authorName
          }
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          description: options.description,
          inLanguage: 'fr-FR',
          publisher: {
            '@id': `${SITE_URL}/#organization`
          }
        }
      ]
    }
    scripts.push({
      key: 'page-schema-jsonld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(homeGraph)
    })
  } else if (options.schemaType === 'article') {
    const articleSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: options.title,
      description: options.description,
      url: canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl
      },
      image: [imageUrl],
      inLanguage: 'fr-FR',
      datePublished: publishedDate,
      author: {
        '@type': 'Person',
        name: SITE_PUBLISHER.authorName,
        url: `${SITE_URL}/a-propos`
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_PUBLISHER.name,
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: SITE_PUBLISHER.logoUrl,
          width: SITE_PUBLISHER.logoWidth,
          height: SITE_PUBLISHER.logoHeight
        }
      }
    }
    if (modifiedDate) {
      articleSchema.dateModified = modifiedDate
    }
    scripts.push({
      key: 'page-schema-jsonld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(articleSchema)
    })
  } else if (options.schemaType === 'webpage') {
    const webPageSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: options.title,
      description: options.description,
      url: canonicalUrl,
      inLanguage: 'fr-FR',
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: `${SITE_URL}/`
      }
    }
    if (modifiedDate) {
      webPageSchema.dateModified = modifiedDate
    }
    scripts.push({
      key: 'page-schema-jsonld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(webPageSchema)
    })
  }

  useHead({
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl
      }
    ],
    script: scripts
  })
}
