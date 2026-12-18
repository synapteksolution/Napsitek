import { ServicesSection } from '../components/ServicesSection'
import { FaqSection } from '../components/FaqSection'
import { useLanguage } from '../i18n/LanguageContext'

export default function ServicesPage() {
  const { t } = useLanguage()
  return (
    <div className="w-full pt-[80px] bg-[var(--ink-900)]">
      <header className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">{t.services.pageTitle}</h1>
        <p className="text-gray-300 text-lg mt-4 max-w-3xl mx-auto leading-relaxed">{t.services.pageIntro}</p>
      </header>
      <ServicesSection />
      <FaqSection />
    </div>
  )
}
