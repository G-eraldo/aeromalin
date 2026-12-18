import { budgetFor } from '~/utils/beauvaisBudget'

export function useBeauvaisBudget() {
  const airport = useBeauvaisData()
  const defaults = () => ({
    adults: 2, children: 0, days: 7, carMode: 'thermal',
    distanceKm: airport.carCost.defaultDistanceKm, customPrivatePrice: null
  })
  const trip = useState('beauvais-trip', defaults)
  const open = useState('budget-dialog', () => false)
  const result = computed(() => budgetFor(airport, trip.value))
  const days = computed({
    get: () => trip.value.days,
    set(value) {
      if (value !== trip.value.days) trip.value.customPrivatePrice = null
      trip.value.days = value
    }
  })
  return { airport, trip, days, result, open, reset: () => Object.assign(trip.value, defaults()) }
}
