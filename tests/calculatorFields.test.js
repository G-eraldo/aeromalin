import { readFileSync } from 'node:fs'
import { compile } from 'vue'
import { expect, test } from 'vitest'
import { commitField } from '../app/utils/beauvaisBudget.js'

// Compiler les deux champs du vrai composant sans navigateur ni dépendance DOM.
const source = readFileSync(new URL('../app/components/AirportCalculator.vue', import.meta.url), 'utf8')
const inputs = source.match(/<input\b[^>]+>/g)

test.each([
  ['distanceKm', ['5', '50', '', '3', '30'], 30],
  ['distanceKm', ['50', ''], 85],
  ['distanceKm', ['5000'], 1000],
  ['distanceKm', ['12.5'], 13],
  ['customPrivatePrice', ['4', '45', '45.', '45.0', '45.05'], 45.05],
  ['customPrivatePrice', ['50', ''], null],
  ['customPrivatePrice', ['-5'], 0],
  ['customPrivatePrice', ['9999'], 2000],
  ['customPrivatePrice', ['60.555'], 60.56]
])('%s : %j donne %s une fois le champ quitté', (field, typed, expected) => {
  const trip = { distanceKm: 85, customPrivatePrice: null }
  const before = trip[field]
  const normalize = (event, name) => commitField(trip, name, event.target, 85)
  const render = compile(inputs.find(tag => tag.includes('trip.' + field)))
  const { props } = render({ trip, estimate: 52, normalize }, [])
  const target = {}
  for (const value of typed) {
    target.value = value
    target.valueAsNumber = value === '' ? NaN : Number(value)
    props.onInput?.({ type: 'input', target })
    expect(target.value).toBe(value)
    expect(trip[field]).toBe(before)
  }
  props.onChange({ type: 'change', target })
  expect(trip[field]).toBe(expected)
  expect(target.value).toBe(expected ?? '')
})
