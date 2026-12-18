import { useEffect, useState } from 'react'
import { useLanguage, LANG_STORAGE_KEY } from '../i18n/LanguageContext'

/**
 * Aviso discreto para quien llega con el navegador en el otro idioma.
 * No redirige automáticamente: Google rastrea desde EE. UU. con navegador en inglés
 * y una redirección por idioma escondería la versión en español.
 */
export default function LanguageBanner() {
  const { lang, setLang, t } = useLanguage()
  const [show, setShow] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(LANG_STORAGE_KEY)
    } catch {
      // sin localStorage, se decide solo con el idioma del navegador
    }
    if (stored) {
      setShow(false)
      return
    }
    const browser = (navigator.languages?.[0] || navigator.language || '').toLowerCase()
    const browserLang = browser.startsWith('es') ? 'es' : browser.startsWith('en') ? 'en' : null
    setShow(browserLang !== null && browserLang !== lang)
  }, [lang])

  if (!show) return null
  const other = lang === 'es' ? 'en' : 'es'

  const dismiss = () => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // ignorar
    }
    setShow(false)
  }

  return (
    <div
      lang={other}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md bg-[var(--ink-800)] border border-white/15 rounded-2xl shadow-2xl px-5 py-4 flex items-center gap-4 text-sm"
    >
      <span className="text-gray-200 flex-1">{t.langBanner.text}</span>
      <button
        type="button"
        onClick={() => setLang(other)}
        className="bg-[var(--moss)] text-[var(--ink-900)] font-bold px-4 py-2 rounded-full whitespace-nowrap"
      >
        {t.langBanner.cta}
      </button>
      <button type="button" onClick={dismiss} aria-label={t.langBanner.dismiss} className="text-gray-400 hover:text-white text-lg leading-none">
        ×
      </button>
    </div>
  )
}
