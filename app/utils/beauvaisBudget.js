import { aerobusLinesByPrice, compareAirportOptions, formatDateFr, formatEur, sanitizeCustomPrice, sanitizeDistance } from './calculator.ts'

export function budgetFor(airport, input) {
  const result = compareAirportOptions(airport, input)
  const { normalizedInput: trip, comparableWithShuttle: driving } = result
  const shuttles = aerobusLinesByPrice(airport, trip.adults, trip.children)
  const shuttle = shuttles.find(line => line.id === trip.shuttleId) ?? shuttles[0]
  const p3 = airport.officialParkings.find(lot => lot.id === 'p3')
  const tariffDates = [
    'P3/P4 au ' + formatDateFr(p3.verifiedAt),
    'Privé au ' + formatDateFr(airport.privateParkingEstimate.verifiedAt),
    'Aérobus au ' + formatDateFr(shuttle.verifiedAt)
  ].join(' · ')
  const count = trip.adults + trip.children
  const group = [trip.adults + (trip.adults > 1 ? ' adultes' : ' adulte')]
  if (trip.children) group.push(trip.children + (trip.children > 1 ? ' enfants' : ' enfant'))

  const tickets = [trip.adults + ' × ' + formatEur(shuttle.adultReturn)]
  if (trip.children) tickets.push(trip.children + ' × ' + formatEur(shuttle.childReturn))

  const options = result.options.map(option => {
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
      detail: bus ? shuttle.stopName + ' · ' + tickets.join(' + ') + ' A/R'
        : driving ? base + ' + ' + formatEur(option.carTripCost) + ' de route'
          : privateLot ? (estimate ? 'Estimation' : 'Votre devis') + ', navette vers le terminal' : 'Prix de base en ligne, accès à pied'
    }
  })
  const car = options.find(option => !option.bus)
  const bus = options.find(option => option.bus)
  const choices = driving ? options : options.filter(option => !option.bus)
  const pair = driving ? [car, bus] : choices
  const scope = driving
    ? 'Voiture ' + (trip.carMode === 'electric' ? 'électrique' : 'thermique') + ' · ' + trip.distanceKm * 2 + ' km A/R · ' + formatEur(airport.carCost.tollReturn) + ' de péage'
    : 'Stationnement seul, hors trajet'
  const verdict = budgetVerdict(...pair)
  const privateLot = choices.find(option => option.privateLot)
  const official = choices.find(option => option.id === 'official_p3')
  const gap = Math.round((official.basePrice - privateLot.basePrice) * 100) / 100
  const duration = trip.days + (trip.days === 1 ? ' jour' : ' jours')
  const advice = gap > 0
    ? 'Le privé revient à ' + formatEur(gap) + ' de moins que le P3 ou P4. Vérifiez les suppléments et la première navette.'
    : (gap ? 'Le P3 ou P4 coûte ' + formatEur(-gap) + ' de moins que le privé.' : 'Les deux parkings sont au même prix.') +
      ' Au P3, vous gardez vos clés et rejoignez le terminal à pied.'
  const parkingTip = 'Stationnement sur ' + duration + ' · ' + (privateLot.estimate ? 'Estimation' : 'Avec votre devis') + ' — ' + advice
  const tip = driving ? drivingTip(airport, trip, duration)
    : gap > 0 ? 'Vérifiez les horaires de la navette et les suppléments éventuels.'
      : 'Au P3, vous gardez vos clés et rejoignez le terminal à pied.'
  return { ...result, tariffDates, parkingTip, tip, duration, pair, choices, car, bus, shuttle, shuttles, verdict, group: group.join(' et '), scope }
}

// À partir de combien d'adultes une seule voiture revient moins cher que les billets Aérobus.
function drivingTip(airport, trip, duration) {
  const adults = [1, 2, 3, 4, 5, 6].find(n => {
    const { options } = compareAirportOptions(airport, { ...trip, customPrivatePrice: trip.isCustomPrivatePrice ? trip.privateParkingBasePrice : null, adults: n })
    return options[0].id !== 'aerobus' && options[0].totalPrice < options.find(option => option.id === 'aerobus').totalPrice
  })
  if (!adults) return ''
  const children = trip.children ? ' avec ' + trip.children + (trip.children > 1 ? ' enfants' : ' enfant') : ''
  return 'Pour ' + duration + ', la voiture revient moins cher à partir de ' + adults + (adults > 1 ? ' adultes' : ' adulte') + children + '.'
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
