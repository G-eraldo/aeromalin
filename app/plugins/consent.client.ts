import { CONSENT_KEY } from '~/utils/consent'

function loadScript(src: string, attributes: Record<string, string> = {}): void {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  for (const [name, value] of Object.entries(attributes)) script.setAttribute(name, value)
  document.head.appendChild(script)
}

/** Supprime les cookies d'un service non accepté (_ga* pour GA4, am_* pour Travelpayouts). */
function clearCookies(prefix: string): void {
  const host = location.hostname
  for (const entry of document.cookie.split(';')) {
    const name = entry.split('=')[0]!.trim()
    if (!name.startsWith(prefix)) continue
    for (const domain of ['', `; domain=${host}`, `; domain=.${host.replace(/^www\./, '')}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`
    }
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  const id = useRuntimeConfig().public.gaId
  const { choice, bannerOpen, read } = useConsent()
  let analyticsLoaded = false
  let affiliationLoaded = false
  let lastPage = ''

  // Vues envoyées ici : désactiver les « mesures améliorées » du flux GA4, sinon elles seraient doublées.
  function sendPageView(): void {
    const page = location.origin + location.pathname
    if (!analyticsLoaded || page === lastPage || !read()?.analytics) return
    window.gtag?.('set', {
      page_location: page,
      page_referrer: lastPage || document.referrer.split('?')[0],
      page_title: document.title
    })
    window.gtag?.('event', 'page_view')
    lastPage = page
  }

  function loadAnalytics(): void {
    analyticsLoaded = true
    window.dataLayer = window.dataLayer || []
    window.gtag = function () {
      // gtag.js n'interprète que l'objet `arguments`, pas un tableau.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    })
    // Par `set` et non dans `config` : le tag Google se configure seul et ignore les options de `config`.
    window.gtag('set', {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 390 * 24 * 60 * 60,
      cookie_update: false
    })
    window.gtag('js', new Date())
    window.gtag('config', id)
    sendPageView()
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`)
  }

  function apply(): void {
    const consent = choice.value
    // Un script chargé ne se décharge pas : après un retrait, on coupe GA4 puis on recharge.
    if ((analyticsLoaded && !consent?.analytics) || (affiliationLoaded && !consent?.affiliation)) {
      if (!consent?.analytics) Object.assign(window, { [`ga-disable-${id}`]: true })
      location.reload()
      return
    }

    if (!consent?.analytics) clearCookies('_ga')
    else if (!analyticsLoaded) loadAnalytics()

    if (!consent?.affiliation) clearCookies('am_')
    else if (!affiliationLoaded) {
      affiliationLoaded = true
      loadScript('https://emrldtp.com/NjE5NzY0.js?t=619764', { 'data-cmp-ab': '2' })
    }
  }

  choice.value = read()
  bannerOpen.value = !choice.value
  apply()
  watch(choice, apply)

  // Le titre de la nouvelle page est posé juste après page:finish.
  nuxtApp.hook('page:finish', () => {
    setTimeout(sendPageView, 0)
  })

  // Choix modifié ou effacé dans un autre onglet (key null : localStorage.clear()).
  window.addEventListener('storage', (event) => {
    if (event.key !== CONSENT_KEY && event.key !== null) return
    choice.value = read()
    bannerOpen.value = !choice.value
  })
})
