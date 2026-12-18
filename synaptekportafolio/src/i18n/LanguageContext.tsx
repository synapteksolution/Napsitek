import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { translations, type Dict, type Lang } from './translations'
import { langFromPath, localePath, pageFromPath, type PageKey } from './routes'

const STORAGE_KEY = 'napsitek-lang'

interface LanguageContextValue {
  lang: Lang
  /** Cambia de idioma navegando a la misma página en el otro idioma. */
  setLang: (lang: Lang) => void
  t: Dict
  /** URL de una página en el idioma actual. */
  lp: (page: PageKey) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

/**
 * El idioma sale de la URL (/en/... = inglés), no de localStorage: así cada idioma
 * tiene su propia URL indexable y los enlaces compartidos abren en el idioma correcto.
 * Debe usarse dentro del Router.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const lang = langFromPath(pathname)

  const setLang = useCallback(
    (next: Lang) => {
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // sin persistencia, el cambio funciona igual
      }
      if (next === lang) return
      const page = pageFromPath(pathname) ?? 'home'
      navigate(localePath(page, next))
    },
    [lang, pathname, navigate],
  )

  // Mantener <html lang="..."> sincronizado (accesibilidad + SEO)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: translations[lang], lp: (page) => localePath(page, lang) }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return ctx
}

export { STORAGE_KEY as LANG_STORAGE_KEY }
