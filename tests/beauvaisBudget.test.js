import { test } from 'vitest'
import assert from 'node:assert/strict'
import airport from '../app/data/airports/paris-beauvais.json' with { type: 'json' }
import { budgetFor } from '../app/utils/beauvaisBudget.js'

function simulate(overrides = {}) {
  const result = budgetFor(airport, {
    adults: 2, children: 0, days: 7, carMode: 'thermal', ...overrides
  })
  return { ...result, verdict: result.verdict.replaceAll('\u00a0', ' ') }
}

test('Le prix de la voiture est arrondi uniquement pour la présentation', () => {
  const { car, verdict, scope } = simulate()
  assert.match(car.total, /^≈ 104/)
  assert.match(car.detail, /Parking estimé/)
  assert.equal(car.totalPrice, 104.1)
  assert.match(scope, /170 km A\/R/)
  assert.equal(verdict, 'Aérobus · 50,70 € de moins que la voiture + parking privé')
})

test('Le verdict suit le groupe et le tarif enfant', () => {
  assert.equal(simulate({ adults: 3 }).verdict, 'Aérobus · 24 € de moins que la voiture + parking privé')
  const four = simulate({ adults: 4 })
  assert.ok(four.car.isCheapest)
  assert.equal(four.verdict, 'Voiture + parking privé · 2,70 € de moins que l’Aérobus')
  assert.equal(simulate({ children: 1 }).bus.totalPrice, 70)
})

test('Le devis remplace l’estimation et les égalités sont explicites', () => {
  const result = simulate({ customPrivatePrice: 19.3 })
  assert.ok(!result.car.estimate)
  assert.match(result.verdict, /Même budget/)
})

test('Le hub compare le meilleur parking chiffré au bus, sauf en stationnement seul', () => {
  const short = simulate({ days: 1, adults: 4 })
  assert.equal(short.car.id, 'official_p3')
  assert.match(short.verdict, /Voiture \+ parking P3 ou P4/)
  const parking = simulate({ carMode: 'parking_only' })
  assert.deepEqual(parking.pair.map(option => option.id), ['private_parking', 'official_p3'])
  assert.ok(!parking.choices.some(option => option.bus))
})

test('Le budget du groupe compare toujours la meilleure voiture à l’Aérobus', () => {
  const six = simulate({ adults: 6 })
  assert.equal(six.choices[1].id, 'official_p3')
  assert.match(six.verdict, /56,10 € de moins que l’Aérobus/)
  const parking = simulate({ adults: 5, carMode: 'parking_only' })
  assert.equal(parking.verdict, 'Parking privé · 35 € de moins que le parking P3 ou P4')
})

test('Le conseil compare le stationnement seul et tient compte du devis', () => {
  assert.match(simulate({ days: 1 }).parkingTip, /P3 ou P4 coûte 20/)
  assert.match(simulate({ days: 2 }).parkingTip, /même prix/)
  assert.match(simulate({ days: 8 }).parkingTip, /privé revient à 70/)
  assert.match(simulate({ days: 14, carMode: 'parking_only' }).parkingTip, /privé revient à 100/)
  assert.match(simulate({ customPrivatePrice: 120 }).parkingTip, /votre devis.*P3 ou P4 coûte 15/)
})

test('Le conseil donne le seuil où la voiture passe devant l’Aérobus', () => {
  assert.equal(simulate().tip, 'Pour 7 jours, la voiture revient moins cher à partir de 4 adultes.')
  assert.match(simulate({ days: 1 }).tip, /partir de 3 adultes/)
  assert.equal(simulate({ days: 21 }).tip, '')
  assert.match(simulate({ children: 1 }).tip, /adultes avec 1 enfant/)
  assert.match(simulate({ carMode: 'parking_only' }).tip, /horaires de la navette/)
})

test('Le sélecteur Aérobus adapte le budget A/R, le détail et le verdict entre A04 et A01, y compris en mode parking_only', () => {
  const a01 = simulate({ adults: 4, shuttleId: 'aerobus-a01' })
  assert.deepEqual(a01.shuttles.map(line => line.id), ['aerobus-a04', 'aerobus-a01'])
  assert.equal(a01.bus.totalPrice, 119.6)
  assert.match(a01.bus.detail, /^Porte Maillot · 4 × 29,90/)
  assert.equal(a01.verdict, 'Voiture + parking privé · 15,50 € de moins que l’Aérobus')

  const hotelBus = simulate({ adults: 2, children: 2, carMode: 'parking_only', shuttleId: 'aerobus-a01' })
  assert.equal(hotelBus.bus.totalPrice, 99.6)
  assert.match(hotelBus.bus.detail, /^Porte Maillot · 2 × 29,90.*2 × 19,90/)
})
