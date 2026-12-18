import type { Lang } from './translations'

/** Páginas del sitio. Cada una tiene una URL por idioma. */
export type PageKey = 'home' | 'about' | 'services' | 'methodology' | 'portfolio' | 'contact' | 'privacy'

export const LANGS: Lang[] = ['es', 'en']
export const DEFAULT_LANG: Lang = 'es'

/**
 * Rutas por idioma. El español vive en la raíz (URLs actuales, no se rompe nada indexado)
 * y el inglés bajo /en con slugs en inglés.
 */
export const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en' },
  about: { es: '/sobre-nosotros', en: '/en/about' },
  services: { es: '/servicios', en: '/en/services' },
  methodology: { es: '/metodologia', en: '/en/methodology' },
  portfolio: { es: '/portafolio', en: '/en/portfolio' },
  contact: { es: '/contacto', en: '/en/contact' },
  privacy: { es: '/politica-de-privacidad', en: '/en/privacy-policy' },
}

export const PAGE_KEYS = Object.keys(ROUTES) as PageKey[]

function normalize(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '')
  return clean === '' ? '/' : clean
}

/** Idioma según la URL: todo lo que empieza por /en es inglés. */
export function langFromPath(pathname: string): Lang {
  const p = normalize(pathname)
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'es'
}

/** Página según la URL, o null si la ruta no existe (404). */
export function pageFromPath(pathname: string): PageKey | null {
  const p = normalize(pathname)
  for (const key of PAGE_KEYS) {
    if (ROUTES[key].es === p || ROUTES[key].en === p) return key
  }
  return null
}

export function localePath(page: PageKey, lang: Lang): string {
  return ROUTES[page][lang]
}
