import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * Preguntas frecuentes. Usa <details>/<summary> para que funcione sin JavaScript
 * y quede completo en el HTML prerenderizado (lo leen Google y los asistentes de IA).
 * Las respuestas salen solo de lo que el sitio ya promete en la sección de metodología.
 */
export function FaqSection() {
  const { t, lp } = useLanguage()
  const faq = t.faq

  return (
    <section id="preguntas-frecuentes" className="py-24 bg-[var(--ink-900)] relative">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="eyebrow text-[var(--ochre)] font-bold tracking-[0.2em] uppercase text-xs">{faq.eyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 text-white leading-tight">{faq.headline}</h2>
        </div>
        <div className="space-y-3">
          {faq.items.map((item) => (
            <details key={item.q} className="group rounded-xl border border-white/10 bg-white/[0.03] open:bg-white/[0.06] transition-colors">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-white font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="w-5 h-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-gray-300 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to={lp('contact')} className="btn-primary">{faq.cta}</Link>
        </div>
      </div>
    </section>
  )
}
