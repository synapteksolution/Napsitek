/**
 * Medición de visitas y contactos con Google Analytics 4.
 *
 * Solo se activa si existe la variable VITE_GA_MEASUREMENT_ID (ej. G-XXXXXXXXXX) al
 * construir el sitio. Sin ella no se carga nada, así que este cambio es inofensivo
 * hasta que creen la propiedad de GA4.
 *
 * Eventos que se envían:
 * - page_view: en cada cambio de página (el sitio es una SPA).
 * - generate_lead: cuando alguien agenda una videollamada con éxito.
 * - contact_whatsapp: cuando alguien toca cualquier enlace de WhatsApp.
 * Márquenlos como "eventos clave" en GA4 para ver cuántos contactos llegan y de dónde.
 */
export const GA_ID: string | undefined = import.meta.env.VITE_GA_MEASUREMENT_ID || undefined

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

let started = false

export function initAnalytics(): void {
  if (!GA_ID || started || typeof window === 'undefined') return
  started = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag necesita el objeto `arguments` original, no un array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)

  // Clics en WhatsApp desde cualquier parte del sitio (hero, footer, confirmación de cita…)
  document.addEventListener('click', (e) => {
    const link = (e.target as Element | null)?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null
    if (link) trackEvent('contact_whatsapp', { link_url: link.href, page_path: window.location.pathname })
  })
}

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (!GA_ID || typeof window === 'undefined' || !window.gtag) return
  window.gtag('event', name, params)
}

export function trackPageView(path: string, title: string, lang: string): void {
  trackEvent('page_view', { page_path: path, page_title: title, page_location: window.location.href, language: lang })
}
