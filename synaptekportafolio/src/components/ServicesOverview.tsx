import { Link } from 'react-router-dom'
import { Globe, ShoppingBag, PackageSearch, Bot, ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const ICONS = [Globe, ShoppingBag, PackageSearch, Bot]

/** Resumen de servicios en la portada: antes la portada no decía qué venden hasta bajar mucho. */
export function ServicesOverview() {
  const { t, lp } = useLanguage()
  const h = t.home

  return (
    <section id="servicios-resumen" className="py-20 bg-[var(--ink-900)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <span className="eyebrow text-[var(--ochre)] font-bold tracking-[0.2em] uppercase text-xs">{h.servicesEyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 text-white leading-tight">{h.servicesHeadline}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {h.services.map((s, i) => {
            const Icon = ICONS[i] ?? Globe
            return (
              <Link
                key={s.title}
                to={lp('services')}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[var(--moss)]/60 hover:bg-white/[0.06] transition-colors"
              >
                <div className="bg-[var(--moss)]/15 text-[var(--moss)] p-3 rounded-xl w-fit mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-white font-bold text-lg">{s.title}</h3>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">{s.desc}</p>
              </Link>
            )
          })}
        </div>
        <div className="text-center mt-10">
          <Link to={lp('services')} className="inline-flex items-center gap-2 text-white font-semibold hover:text-[var(--ochre)] transition-colors">
            {h.servicesCta}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
