import beauvaisJson from '~/data/airports/paris-beauvais.json'
import type { AirportData } from '~/types/airport'

export function useBeauvaisData(): AirportData {
  const airport = beauvaisJson as AirportData
  return {
    ...airport,
    privateTransfers: airport.privateTransfers.filter(item => isPartnerVisible(item.id))
  }
}
