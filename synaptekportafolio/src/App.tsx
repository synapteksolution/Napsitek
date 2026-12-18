import { lazy, Suspense, type ComponentType } from 'react'
import './styles/App.css'
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import { LanguageProvider } from './i18n/LanguageContext';
import { SEOUpdater } from './components/SEOUpdater';
import { AnalyticsTracker } from './components/AnalyticsTracker';
import LanguageBanner from './components/LanguageBanner';
import { ROUTES, LANGS, type PageKey } from './i18n/routes';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const MethodologyPage = lazy(() => import('./pages/MethodologyPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const PAGES: Record<PageKey, ComponentType> = {
  home: Home,
  about: About,
  services: ServicesPage,
  methodology: MethodologyPage,
  portfolio: PortfolioPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}

/**
 * Contenido del sitio sin el router: el navegador lo envuelve en <BrowserRouter> (main.tsx)
 * y el prerender del build en <StaticRouter> (entry-server.tsx).
 */
export default function App() {
  return (
      <LanguageProvider>
        <SEOUpdater />
        <AnalyticsTracker />
        <div className="flex flex-col min-h-screen bg-[var(--ink-900)] text-[var(--paper)] overflow-x-hidden">
          <Navbar />
          <LanguageBanner />

          <div className="flex-1 flex flex-col w-full">
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes>
                {(Object.keys(PAGES) as PageKey[]).flatMap((page) =>
                  LANGS.map((lang) => {
                    const Page = PAGES[page]
                    return <Route key={`${page}-${lang}`} path={ROUTES[page][lang]} element={<Page />} />
                  }),
                )}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </div>

          <Footer />
        </div>
      </LanguageProvider>
  )
}
