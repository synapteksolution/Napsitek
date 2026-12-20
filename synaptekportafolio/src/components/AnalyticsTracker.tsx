import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { initAnalytics, trackPageView } from '../analytics'
import { useLanguage } from '../i18n/LanguageContext'

/** Envía una página vista en cada navegación. No hace nada si GA4 no está configurado. */
export function AnalyticsTracker() {
  const { pathname } = useLocation()
  const { lang } = useLanguage()

  useEffect(() => {
    initAnalytics()
  }, [])

  useEffect(() => {
    // Espera un tick para que SEOUpdater ya haya puesto el <title> de la página nueva
    const id = window.setTimeout(() => trackPageView(pathname, document.title, lang), 0)
    return () => window.clearTimeout(id)
  }, [pathname, lang])

  return null
}
