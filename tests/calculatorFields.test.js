import { readFileSync } from 'node:fs'
import { compile } from 'vue'
import { expect, test, vi } from 'vitest'

// Compiler les deux champs du vrai composant sans navigateur ni dépendance DOM.
const source = readFileSync(new URL('../app/components/AirportCalculator.vue', import.meta.url), 'utf8')
const inputs = source.match(/<input\b[^>]+>/g)

test.each([
  ['distanceKm', ['5', '50', '', '3', '30'], 30],
  ['customPrivatePrice', ['4', '45', '45.', '45.0', '45.05'], 45.05]
])('%s conserve la saisie intermédiaire jusqu’au change', (field, values, expected) => {
  const normalize = vi.fn()
  const render = compile(inputs.find(tag => tag.includes('trip.' + field)))
  const { props } = render({ trip: { distanceKm: 85, customPrivatePrice: null }, estimate: 52, normalize }, [])
  const target = {}
  for (const value of values) {
    target.value = value
    target.valueAsNumber = value === '' ? NaN : Number(value)
    props.onInput?.({ type: 'input', target })
    expect(normalize).not.toHaveBeenCalled()
  }
  props.onChange({ type: 'change', target })
  expect(normalize).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ target: { value: String(expected), valueAsNumber: expected } }), field)
})
