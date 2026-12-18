import type { AffiliateEntry, AffiliateKey } from '~/types/airport'

/**
 * Centralisation de toutes les URLs sortantes partenaires / affiliées.
 * En V1, remplacer les URLs de destination par les liens trackés (Tradedoubler, Awin, Travelpayouts)
 * dès validation des programmes partenaires.
 */
export const AFFILIATES: Record<AffiliateKey, AffiliateEntry> = {
  parkmundo_beauvais: {
    key: 'parkmundo_beauvais',
    merchant: 'ParkMundo',
    network: 'Tradedoubler',
    defaultLabel: 'Comparer les parkings privés sur ParkMundo',
    url: 'https://www.parkmundo.fr/parking-aeroport-beauvais',
    isAffiliate: true,
    notes: 'Comparateur de parkings privés avec navette autour de Paris-Beauvais.'
  },
  parkos_beauvais: {
    key: 'parkos_beauvais',
    merchant: 'Parkos',
    network: 'Direct / Programme à surveiller',
    defaultLabel: 'Vérifier les disponibilités sur Parkos',
    url: 'https://parkos.fr/parking-aeroport-beauvais/',
    isAffiliate: true,
    notes: 'Programme affilié à surveiller en cas de réouverture.'
  },
  looking4parking_beauvais: {
    key: 'looking4parking_beauvais',
    merchant: 'Looking4Parking',
    network: 'Awin / Affilié',
    defaultLabel: 'Voir les offres Looking4Parking',
    url: 'https://www.looking4.com/fr/parking-aeroport/beauvais',
    isAffiliate: true
  },
  parclick_beauvais: {
    key: 'parclick_beauvais',
    merchant: 'Parclick',
    network: 'Affilié',
    defaultLabel: 'Consulter Parclick',
    url: 'https://parclick.fr/',
    isAffiliate: true
  },
  aerobus_official: {
    key: 'aerobus_official',
    merchant: 'Aérobus Paris-Beauvais',
    network: 'Officiel',
    defaultLabel: 'Réserver sur le site officiel Aérobus',
    url: 'https://www.aerobus.fr/tarifs',
    isAffiliate: false,
    notes: 'Billetterie officielle des lignes A01 (Porte Maillot) et A04 (La Villette).'
  },
  flibco_beauvais: {
    key: 'flibco_beauvais',
    merchant: 'Flibco',
    network: 'Awin',
    defaultLabel: 'Voir les billets Flibco Paris – Beauvais',
    url: 'https://www.flibco.com/fr/bus-aeroport-paris-beauvais-paris',
    isAffiliate: true
  },
  terravision_beauvais: {
    key: 'terravision_beauvais',
    merchant: 'Terravision',
    network: 'Affilié',
    defaultLabel: 'Vérifier les liaisons Terravision',
    url: 'https://www.terravision.eu/francais/',
    isAffiliate: true
  },
  welcome_pickups_beauvais: {
    key: 'welcome_pickups_beauvais',
    merchant: 'Welcome Pickups',
    network: 'Affilié',
    defaultLabel: 'Estimer un transfert privé Welcome Pickups',
    url: 'https://www.welcomepickups.com/fr/paris/airport-transfer-book/',
    isAffiliate: true
  },
  booking_beauvais_hotels: {
    key: 'booking_beauvais_hotels',
    merchant: 'Booking.com',
    network: 'Travelpayouts',
    defaultLabel: 'Voir les hôtels proches de Beauvais-Tillé',
    url: 'https://www.booking.com/airport/fr/bva.fr.html',
    isAffiliate: true
  },
  official_bva_parking: {
    key: 'official_bva_parking',
    merchant: 'Aéroport Paris-Beauvais (Officiel)',
    network: 'Officiel',
    defaultLabel: 'Consulter le site officiel de l’aéroport',
    url: 'https://www.aeroportparisbeauvais.com/acces-et-parking/parkings',
    isAffiliate: false
  },
  sncf_ter_beauvais: {
    key: 'sncf_ter_beauvais',
    merchant: 'SNCF TER Hauts-de-France',
    network: 'Officiel',
    defaultLabel: 'Consulter les horaires TER Paris-Nord – Beauvais',
    url: 'https://www.ter.sncf.com/hauts-de-france',
    isAffiliate: false
  }
}

export const AFFILIATE_REL = 'nofollow sponsored noopener noreferrer'
export const OFFICIAL_REL = 'noopener noreferrer'

export function getAffiliateEntry(key: AffiliateKey): AffiliateEntry {
  return AFFILIATES[key]
}

export function getLinkRel(entry: AffiliateEntry): string {
  return entry.isAffiliate ? AFFILIATE_REL : OFFICIAL_REL
}
