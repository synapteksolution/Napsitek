import { translations, WA_PHONE, type Lang } from '../i18n/translations'
import { localePath, type PageKey } from '../i18n/routes'
import { SITE_URL } from '../i18n/site'

export type SeoPage = PageKey | 'notFound'

const SOCIAL = ['https://www.instagram.com/napsitek/', 'https://www.facebook.com/napsitek/']
// PENDIENTE: el sitio no muestra ningún correo de contacto. Si tienen uno (ej. hola@napsitek.com),
// pónganlo aquí y se agregará a los datos estructurados para Google.
export const CONTACT_EMAIL = ''

function esc(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Datos estructurados (schema.org) para que Google entienda quiénes son, qué venden
 * y dónde atienden. Solo usa datos que ya están públicos en el sitio.
 */
export function buildJsonLd(lang: Lang, page?: SeoPage): object {
  const t = translations[lang]
  // Las preguntas frecuentes se muestran en la portada y en servicios
  const faqNode =
    page === 'home' || page === 'services'
      ? [
          {
            '@type': 'FAQPage',
            '@id': `${SITE_URL}${localePath(page, lang)}#faq`,
            inLanguage: lang,
            mainEntity: t.faq.items.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
        ]
      : []
  const s = t.services
  const offer = (name: string, description: string) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name, description },
  })
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#organization`,
        name: 'Napsi Tek',
        url: SITE_URL + localePath('home', lang),
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}${t.seo.ogImage}`,
        description: t.seo.home.description,
        ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
        telephone: `+${WA_PHONE}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Cali',
          addressRegion: 'Valle del Cauca',
          addressCountry: 'CO',
        },
        areaServed: [{ '@type': 'Country', name: 'Colombia' }, 'Latin America', 'United States', 'Worldwide'],
        knowsLanguage: ['es', 'en'],
        sameAs: SOCIAL,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.nav.links.services,
          itemListElement: [
            offer(s.web.headlinePrefix + s.web.headlineEm, s.web.paragraph),
            offer(s.ecommerce.headlinePrefix + s.ecommerce.headlineEm, s.ecommerce.paragraph),
            offer(s.systems.headlinePrefix + s.systems.headlineEm, s.systems.paragraph),
            offer(s.ai.headlinePrefix + s.ai.headlineEm, s.ai.paragraph),
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Napsi Tek',
        inLanguage: ['es', 'en'],
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      ...faqNode,
    ],
  }
}

/** Etiquetas <head> de una página ya renderizada (usado en el prerender del build). */
export function buildHeadTags(page: SeoPage, lang: Lang): string {
  const t = translations[lang]
  const seo = t.seo[page]
  const tags: string[] = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(t.seo.siteName)}" />`,
    `<meta property="og:locale" content="${t.seo.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${lang === 'es' ? 'en_US' : 'es_CO'}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}${t.seo.ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(t.seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}${t.seo.ogImage}" />`,
  ]
  if (page === 'notFound') {
    tags.push('<meta name="robots" content="noindex" />')
  } else {
    const url = SITE_URL + localePath(page, lang)
    tags.push(
      `<meta property="og:url" content="${url}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" hreflang="es" href="${SITE_URL + localePath(page, 'es')}" />`,
      `<link rel="alternate" hreflang="en" href="${SITE_URL + localePath(page, 'en')}" />`,
      `<link rel="alternate" hreflang="x-default" href="${SITE_URL + localePath(page, 'es')}" />`,
      `<script type="application/ld+json">${JSON.stringify(buildJsonLd(lang, page)).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return tags.join('\n    ')
}
