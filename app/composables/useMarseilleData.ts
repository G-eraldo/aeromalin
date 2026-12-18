import marseilleJson from '~/data/airports/marseille-provence.json'
import type { AirportData } from '~/types/airport'

export function useMarseilleData(): AirportData {
  return marseilleJson as AirportData
}
