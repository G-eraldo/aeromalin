export interface CalculatorResultEvent {
  airport: string
  adults: number
  children: number
  days: number
  carMode: 'parking_only' | 'thermal' | 'electric'
  cheapestOption: string
}

export interface AffiliateClickEvent {
  airport: string
  merchant: string
  pageType?: string
  placement: string
}

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, string | number | boolean>) => void
    }
  }
}

/**
 * Tracking léger sans cookies, prêt pour Cloudflare Web Analytics ou Umami.
 * Aucun cookie ni identifiant personnel n'est stocké ou transmis en V1.
 */
export function useTracking() {
  const sendEvent = (
    eventName: 'calculator_result' | 'affiliate_click',
    payload: Record<string, string | number | boolean>
  ): void => {
    if (!import.meta.client) {
      return
    }

    if (typeof window !== 'undefined' && window.umami?.track) {
      window.umami.track(eventName, payload)
    }

    if (import.meta.dev) {
      console.info(`[AeroMalin tracking] ${eventName}`, payload)
    }
  }

  const trackCalculatorResult = (params: CalculatorResultEvent): void => {
    sendEvent('calculator_result', {
      airport: params.airport,
      adults: params.adults,
      children: params.children,
      days: params.days,
      carMode: params.carMode,
      cheapestOption: params.cheapestOption
    })
  }

  const trackAffiliateClick = (params: AffiliateClickEvent): void => {
    sendEvent('affiliate_click', {
      airport: params.airport,
      merchant: params.merchant,
      ...(params.pageType && { page_type: params.pageType }),
      placement: params.placement
    })
  }

  return {
    trackCalculatorResult,
    trackAffiliateClick
  }
}
