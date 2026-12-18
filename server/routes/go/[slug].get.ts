import {
  createError,
  defineEventHandler,
  getRouterParam,
  sendRedirect,
  setResponseHeaders
} from 'h3'
import { affiliateRedirects } from '#shared/utils/affiliateRoutes.js'

const redirects = affiliateRedirects()

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  setResponseHeaders(event, {
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-store, max-age=0',
    'Referrer-Policy': 'no-referrer-when-downgrade'
  })

  const targetUrl = redirects.get(slug)
  if (!targetUrl) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Affiliate partner not found'
    })
  }

  return sendRedirect(event, targetUrl, 302)
})
