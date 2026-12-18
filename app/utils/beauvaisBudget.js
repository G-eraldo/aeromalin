import { aerobusLinesByPrice, compareAirportOptions, formatEur, sanitizeCustomPrice, sanitizeDistance } from './calculator.ts'

export function budgetFor(airport, input) {
  const result = compareAirportOptions(airport, input)
  const { normalizedInput: trip, comparableWithShuttle: driving } = result
  const [shuttle] = aerobusLinesByPrice(airport, trip.adults, trip.children)
  const count = trip.adults + trip.children
  const group = [trip.adults + (trip.adults > 1 ? ' adultes' : ' adulte')]
  if (trip.children) group.push(trip.children + (trip.children > 1 ? ' enfants' : ' enfant'))

  const tickets = [trip.adults + ' × ' + formatEur(shuttle.adultReturn)]
  if (trip.children) tickets.push(trip.children + ' × ' + formatEur(shuttle.childReturn))

  const choices = result.options.map(option => {
    const bus = option.id === 'aerobus'
    const privateLot = option.id === 'private_parking'
    const estimate = privateLot && !trip.isCustomPrivatePrice
    const lot = privateLot ? 'parking privé' : 'parking P3 ou P4'
    const label = bus ? 'Aérobus' : driving ? 'Voiture + ' + lot : 'Parking ' + (privateLot ? 'privé' : 'P3 ou P4')
    const comparisonLabel = bus ? 'l’Aérobus' : driving ? 'la voiture + ' + lot : 'le ' + lot
    const amount = value => estimate ? '≈ ' + formatEur(Math.round(value)) : formatEur(value)
    const base = estimate ? 'Parking estimé à ' + formatEur(Math.round(option.basePrice))
      : (privateLot ? 'Devis de ' : 'Parking à ') + formatEur(option.basePrice)
    return {
      ...option, bus, privateLot, label, comparisonLabel, estimate,
      total: amount(option.totalPrice),
      each: amount(option.totalPrice / count),
      detail: bus ? tickets.join(' + ') + ' A/R'
        : base + (driving ? ' + ' + formatEur(option.carTripCost) + ' de route' : ', hors trajet')
    }
  })
  const car = choices.find(option => !option.bus)
  const bus = choices.find(option => option.bus)
  const scope = driving
    ? 'Voiture ' + (trip.carMode === 'electric' ? 'électrique' : 'thermique') + ' · ' + trip.distanceKm * 2 + ' km A/R · ' + formatEur(airport.carCost.tollReturn) + ' de péage'
    : 'Stationnement seul, hors trajet'
  const verdict = driving
    ? budgetVerdict(car, bus)
    : budgetVerdict(choices[0], choices[1]) + ' · Aérobus hors classement'
  const privateLot = choices.find(option => option.privateLot)
  const official = choices.find(option => option.id === 'official_p3')
  const gap = Math.round((official.basePrice - privateLot.basePrice) * 100) / 100
  const duration = trip.days + (trip.days === 1 ? ' jour' : ' jours')
  const advice = gap > 0
    ? 'Le privé revient à ' + formatEur(gap) + ' de moins que le P3 ou P4. Vérifiez les suppléments et la première navette.'
    : (gap ? 'Le P3 ou P4 coûte ' + formatEur(-gap) + ' de moins que le privé.' : 'Les deux parkings sont au même prix.') +
      ' Au P3, vous gardez vos clés et rejoignez le terminal à pied.'
  const parkingTip = 'Stationnement sur ' + duration + ' · ' + (privateLot.estimate ? 'Estimation' : 'Avec votre devis') + ' — ' + advice
  return { ...result, parkingTip, choices, car, bus, verdict, group: group.join(' et '), scope }
}

// Valide la saisie en quittant le champ, puis réaffiche la valeur réellement retenue.
export function commitField(trip, field, input, defaultDistanceKm) {
  const value = input.valueAsNumber
  trip[field] = field === 'distanceKm' ? sanitizeDistance(value, defaultDistanceKm) : sanitizeCustomPrice(value)
  input.value = trip[field] ?? ''
}

// Même paire pour les deux vues, même si deux parkings passent devant le bus.
function budgetVerdict(a, b) {
  const [first, second] = a.totalPrice <= b.totalPrice ? [a, b] : [b, a]
  const difference = second.totalPrice - first.totalPrice
  if (!difference) return 'Même budget estimé pour les deux options'
  return first.label + ' · ' + formatEur(difference) + ' de moins que ' + second.comparisonLabel
}
