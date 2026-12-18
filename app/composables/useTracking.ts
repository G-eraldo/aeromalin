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
  pageType: string
  placement: string
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Événements GA4, envoyés uniquement si l'accord du visiteur est valable au moment de l'action.
 * Un événement antérieur à l'accord est perdu, jamais transmis après coup.
 */
export function useTracking() {
  const { read } = useConsent()

  const sendEvent = (
    eventName: 'calculator_result' | 'affiliate_click',
    payload: Record<string, string | number | boolean>
  ): void => {
    if (!import.meta.client) {
      return
    }

    if (read()?.analytics) {
      window.gtag?.('event', eventName, payload)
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
      page_type: params.pageType,
      placement: params.placement
    })
  }

  return {
    trackCalculatorResult,
    trackAffiliateClick
  }
}
