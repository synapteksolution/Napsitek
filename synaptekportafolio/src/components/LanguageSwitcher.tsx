import { useLanguage } from '../i18n/LanguageContext'
import { localePath, pageFromPath } from '../i18n/routes'
import { Link, useLocation } from 'react-router-dom'
import type { Lang } from '../i18n/translations'

interface LanguageSwitcherProps {
  className?: string
}

/** Enlaces reales (no solo botones) para que Google descubra la versión en el otro idioma. */
export default function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage()
  const { pathname } = useLocation()
  const page = pageFromPath(pathname) ?? 'home'

  const item = (code: Lang, label: string, full: string) => (
    <Link
      to={localePath(page, code)}
      hrefLang={code}
      lang={code}
      aria-label={full}
      aria-current={lang === code ? 'true' : undefined}
      onClick={(e) => {
        e.preventDefault()
        setLang(code)
      }}
      className={`text-xs font-bold tracking-wider transition-colors ${
        lang === code ? 'text-[var(--ochre)]' : 'text-gray-500 hover:text-white'
      }`}
    >
      {label}
    </Link>
  )

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {item('es', 'ES', 'Español')}
      <span className="text-gray-700 text-xs" aria-hidden="true">|</span>
      {item('en', 'EN', 'English')}
    </div>
  )
}
