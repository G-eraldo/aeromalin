export interface Consent {
  /** Mesure d'audience GA4 ; absent si GA4 n'était pas proposé au moment du choix. */
  analytics?: boolean
  /** Script d'affiliation Travelpayouts (Mitgo). */
  affiliation: boolean
}

export const CONSENT_KEY = 'aeromalin-consent'
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000

/** Choix enregistré encore valable (6 mois), sinon null : le bandeau doit être affiché. */
export function parseConsent(
  raw: string | null,
  analyticsOffered: boolean,
  now = Date.now()
): Consent | null {
  try {
    const saved = JSON.parse(raw ?? 'null')
    const age = now - saved.at
    if (!(age >= 0 && age <= MAX_AGE_MS) || typeof saved.affiliation !== 'boolean') return null
    if (!analyticsOffered) return { affiliation: saved.affiliation }
    if (typeof saved.analytics !== 'boolean') return null
    return { analytics: saved.analytics, affiliation: saved.affiliation }
  } catch {
    return null
  }
}
