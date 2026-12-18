import beauvaisJson from '~/data/airports/paris-beauvais.json'
import type { AirportData } from '~/types/airport'

export function useBeauvaisData(): AirportData {
  return beauvaisJson as AirportData
}
