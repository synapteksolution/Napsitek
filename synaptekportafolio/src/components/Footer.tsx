import { Link } from "react-router-dom"
import { waLink } from "../i18n/translations"
import { useLanguage } from "../i18n/LanguageContext"
import LanguageSwitcher from "./LanguageSwitcher"

export default function Footer() {
  const { t, lp } = useLanguage()

  return (
    <footer>
      <div className="wrap">
        <Link to={lp('home')} className="logo flex items-center font-sans font-bold text-[15px] tracking-tight text-[var(--paper)]">
          <img src="/images/opt/logo-128.webp" width={56} height={56} alt={t.footer.logoAlt} className="h-14 w-14 object-cover rounded-full border border-gray-700" />
        </Link>
        <nav className="flinks flex flex-wrap gap-6 mt-6 md:mt-0">
          <Link to={lp('about')} className="hover:text-[var(--moss)] transition-colors">{t.nav.links.about}</Link>
          <Link to={lp('services')} className="hover:text-[var(--moss)] transition-colors">{t.nav.links.services}</Link>
          <Link to={lp('portfolio')} className="hover:text-[var(--moss)] transition-colors">{t.nav.links.portfolio}</Link>
          <a href={waLink()} target="_blank" rel="noreferrer" className="text-[#25D366] hover:text-[#20b858] font-bold transition-colors">WhatsApp</a>
          <Link to={lp('contact')} className="hover:text-[var(--moss)] transition-colors">{t.nav.links.contact}</Link>
          <LanguageSwitcher />
        </nav>
        <span>
          {t.footer.tagline}{' '}
          <Link to={lp('privacy')} className="underline hover:text-[var(--moss)] transition-colors">{t.footer.privacy}</Link>
        </span>
      </div>
    </footer>
  )
}
