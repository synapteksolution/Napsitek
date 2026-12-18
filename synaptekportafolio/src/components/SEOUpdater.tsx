import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { localePath, pageFromPath } from '../i18n/routes'
import { SITE_URL } from '../i18n/site'

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Actualiza título, descripción, Open Graph, canonical y hreflang en cada navegación.
 * Cada página tiene su URL en español y en inglés, enlazadas entre sí con hreflang
 * para que Google muestre a cada persona la versión de su idioma.
 */
export function SEOUpdater() {
  const { pathname } = useLocation()
  const { t, lang } = useLanguage()

  useEffect(() => {
    const page = pageFromPath(pathname)
    document.documentElement.lang = lang

    const robots = document.head.querySelector('meta[name="robots"]')
    if (!page) {
      // Ruta inexistente: título de 404 y noindex para que Google no la indexe
      document.title = t.seo.notFound.title
      upsertMeta('name', 'robots', 'noindex')
      return
    }
    robots?.remove()

    const pageSeo = t.seo[page]
    const url = SITE_URL + localePath(page, lang)

    document.title = pageSeo.title

    upsertMeta('name', 'description', pageSeo.description)
    upsertMeta('property', 'og:title', pageSeo.title)
    upsertMeta('property', 'og:description', pageSeo.description)
    upsertMeta('property', 'og:site_name', t.seo.siteName)
    upsertMeta('property', 'og:locale', t.seo.ogLocale)
    upsertMeta('property', 'og:url', url)
    upsertMeta('name', 'twitter:title', pageSeo.title)
    upsertMeta('name', 'twitter:description', pageSeo.description)

    upsertLink('canonical', url)
    upsertLink('alternate', SITE_URL + localePath(page, 'es'), 'es')
    upsertLink('alternate', SITE_URL + localePath(page, 'en'), 'en')
    upsertLink('alternate', SITE_URL + localePath(page, 'es'), 'x-default')
  }, [pathname, t, lang])

  return null
}
