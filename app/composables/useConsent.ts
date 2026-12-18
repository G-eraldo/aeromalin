import { CONSENT_KEY, parseConsent, type Consent } from '~/utils/consent'

/** Choix du visiteur, gardé dans localStorage. Rien n'est chargé ni transmis sans accord. */
export function useConsent() {
  const analyticsOffered = Boolean(useRuntimeConfig().public.gaId)
  const choice = useState<Consent | null>('consent', () => null)
  const bannerOpen = useState('consent-banner', () => false)

  function read(): Consent | null {
    try {
      return parseConsent(localStorage.getItem(CONSENT_KEY), analyticsOffered)
    } catch {
      return null
    }
  }

  function save(next: Consent): void {
    try {
      // Effacé d'abord : si l'écriture échoue, aucun ancien accord ne subsiste.
      localStorage.removeItem(CONSENT_KEY)
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...next, at: Date.now() }))
    } catch {
      // Stockage indisponible : le choix ne vaut que pour cette page.
    }
    choice.value = next
    bannerOpen.value = false
  }

  return { analyticsOffered, choice, bannerOpen, read, save }
}
