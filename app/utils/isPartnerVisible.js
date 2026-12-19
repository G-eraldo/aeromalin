import { AFFILIATES } from '#shared/data/affiliates'

export function isPartnerVisible(slug) {
  const partner = AFFILIATES[slug]
  return partner?.status === 'active' || partner?.status === 'pending'
}
