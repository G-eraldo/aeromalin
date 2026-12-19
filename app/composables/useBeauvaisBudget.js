import { budgetFor } from '~/utils/beauvaisBudget'

// Pages qui comparent la voiture à la navette tant que le visiteur n'a rien choisi.
const SHUTTLE_PAGES = /^\/(outils|paris-beauvais\/navette-paris)\/?$/

export function useBeauvaisBudget() {
  const { currentRoute } = useRouter()
  const airport = useBeauvaisData()
  const defaults = () => ({
    adults: 2, children: 0, days: 7, carMode: null, shuttleId: 'aerobus-a04',
    distanceKm: airport.carCost.defaultDistanceKm, customPrivatePrice: null
  })
  const trip = useState('beauvais-trip', defaults)
  const open = useState('budget-dialog', () => false)
  const carMode = computed({
    get: () => trip.value.carMode ?? (SHUTTLE_PAGES.test(currentRoute.value.path) ? 'thermal' : 'parking_only'),
    set(value) { trip.value.carMode = value }
  })
  const result = computed(() => budgetFor(airport, { ...trip.value, carMode: carMode.value }))
  const days = computed({
    get: () => trip.value.days,
    set(value) {
      if (value !== trip.value.days) trip.value.customPrivatePrice = null
      trip.value.days = value
    }
  })
  return { airport, trip, carMode, days, result, open, reset: () => Object.assign(trip.value, defaults()) }
}
