import { useLanguage } from '../i18n/LanguageContext'
import { privacyPolicy, DATA_CONTROLLER } from '../i18n/privacy'

export default function PrivacyPage() {
  const { lang } = useLanguage()
  const p = privacyPolicy[lang]

  return (
    <div className="w-full pt-[80px] bg-[var(--ink-900)]">
      <article className="max-w-3xl mx-auto px-6 py-16 text-gray-300 leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">{p.title}</h1>
        <p className="text-sm text-gray-400 mt-2">
          {p.updatedLabel}: {DATA_CONTROLLER.updated[lang]}
        </p>
        <p className="mt-8">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="text-xl font-bold text-white">{s.title}</h2>
            {s.paragraphs?.map((para) => (
              <p key={para} className="mt-3">{para}</p>
            ))}
            {s.bullets && (
              <ul className="mt-3 list-disc pl-6 space-y-1">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </div>
  )
}
