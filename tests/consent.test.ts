import { describe, expect, it } from 'vitest'
import { parseConsent } from '~/utils/consent'

const now = Date.parse('2026-12-18T12:00:00Z')
const day = 24 * 60 * 60 * 1000
const raw = (value: object) => JSON.stringify(value)

describe('parseConsent', () => {
  it('rend un choix récent', () => {
    expect(parseConsent(raw({ analytics: true, affiliation: false, at: now - day }), true, now))
      .toEqual({ analytics: true, affiliation: false })
  })

  it.each([
    ['absent', null],
    ['illisible', '{'],
    ['sans date', raw({ analytics: true, affiliation: true })],
    ['daté du futur', raw({ analytics: true, affiliation: true, at: now + day })],
    ['expiré', raw({ analytics: true, affiliation: true, at: now - 183 * day })],
    ['incomplet', raw({ analytics: true, at: now })]
  ])('redemande un choix %s', (_label, value) => {
    expect(parseConsent(value, true, now)).toBeNull()
  })

  it('redemande le choix si GA4 est ajouté après coup', () => {
    const value = raw({ affiliation: true, at: now })
    expect(parseConsent(value, false, now)).toEqual({ affiliation: true })
    expect(parseConsent(value, true, now)).toBeNull()
  })
})
