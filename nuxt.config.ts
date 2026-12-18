import tailwindcss from '@tailwindcss/vite'
import beauvaisData from './app/data/airports/paris-beauvais.json'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@nuxtjs/sitemap', '@nuxtjs/robots', '@nuxt/eslint'],

  css: ['~/assets/css/tailwind.css'],

  vite: {
    plugins: [tailwindcss()]
  },

  typescript: {
    strict: true
  },

  runtimeConfig: {
    public: {
      // Identifiant de mesure GA4 (G-XXXXXXXXXX, public), surchargé par NUXT_PUBLIC_GA_ID. Vide : aucun GA4.
      gaId: ''
    }
  },

  site: {
    url: 'https://aeromalin.fr',
    name: 'AeroMalin',
    description:
      'Comparateur éditorial indépendant pour choisir et réserver le parking, la navette ou le transfert le plus avantageux vers votre aéroport.',
    defaultLocale: 'fr',
    trailingSlash: false
  },

  sitemap: {
    autoLastmod: false,
    defaults: {
      lastmod: beauvaisData.lastVerified
    },
    // Retirer '/aeroports' de l'exclusion dès qu'un 2e aéroport sera publié
    exclude: ['/404', '/aeroports', '/go/**']
  },

  robots: {
    groups: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/go/']
      }
    ],
    sitemap: ['https://aeromalin.fr/sitemap.xml']
  },

  routeRules: {
    '/go/**': { prerender: false }
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/robots.txt'],
      ignore: ['/go/']
    }
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'fr'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0F4C5C' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  }
})
