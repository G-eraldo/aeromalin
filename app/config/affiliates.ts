import {
  AFFILIATES as PARTNER_CATALOG,
  isAffiliateSlug,
  type AffiliateSlug
} from '#shared/data/affiliates'
import type { AffiliateEntry, AffiliateKey, OfficialLinkKey } from '~/types/airport'

const DEFAULT_PARTNER_LABELS: Record<AffiliateSlug, string> = {
  'flibco-bva': 'Voir les billets Flibco Paris – Beauvais',
  'flixbus-bsl': 'Voir les trajets FlixBus',
  'parclick-bva': 'Consulter Parclick',
  'parkmundo-bva': 'Comparer les parkings privés sur ParkMundo',
  'parkvia-bva': 'Comparer les prix sur ParkVia',
  'looking4-bva': 'Comparer les prix sur Looking4Parking',
  'welcome-pickups': 'Estimer un transfert privé Welcome Pickups',
  welcome_pickups_bva: 'Voir les tarifs',
  kiwitaxi_bva: 'Voir les tarifs',
  airhelp_bva: 'Vérifier mon éligibilité',
  omio: 'Comparer les billets de train et bus sur Omio',
  'booking-bva': 'Voir les disponibilités sur Booking.com',
  discovercars: 'Comparer les locations de voiture sur Discover Cars',
  airhelp: 'Vérifier votre indemnisation sur AirHelp'
}

export const OFFICIAL_LINKS: Record<OfficialLinkKey, AffiliateEntry> = {
  aerobus_official: {
    key: 'aerobus_official',
    merchant: 'Aérobus Paris-Beauvais',
    network: 'Officiel',
    defaultLabel: 'Réserver sur le site officiel Aérobus',
    url: 'https://www.aerobus.fr/tarifs',
    isAffiliate: false,
    notes: 'Billetterie officielle des lignes A01 (Porte Maillot) et A04 (La Villette).'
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

export const AFFILIATE_REL = 'sponsored noopener'
export const OFFICIAL_REL = 'noopener noreferrer'

export function getAffiliateEntry(key: AffiliateKey): AffiliateEntry {
  if (isAffiliateSlug(key)) {
    const partner = PARTNER_CATALOG[key]
    return {
      key: partner.slug,
      merchant: partner.name,
      network: partner.network,
      defaultLabel: DEFAULT_PARTNER_LABELS[key],
      url: `/go/${partner.slug}`,
      isAffiliate: true
    }
  }

  return OFFICIAL_LINKS[key]
}

export function getLinkRel(entry: AffiliateEntry): string {
  return entry.isAffiliate ? AFFILIATE_REL : OFFICIAL_REL
}
