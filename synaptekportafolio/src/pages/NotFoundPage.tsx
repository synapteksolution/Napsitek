import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFoundPage() {
  const { t, lp } = useLanguage()
  return (
    <div className="w-full pt-[80px] min-h-[70vh] flex items-center">
      <section className="wrap max-w-3xl mx-auto px-6 text-center py-24">
        <p className="text-[var(--moss)] font-bold tracking-[0.2em] uppercase text-xs">404</p>
        <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-4 text-white">{t.notFound.title}</h1>
        <p className="text-gray-300 mb-8">{t.notFound.text}</p>
        <Link to={lp('home')} className="btn-primary">{t.notFound.cta}</Link>
      </section>
    </div>
  )
}
