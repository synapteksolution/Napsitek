import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { ShoppingBag, CreditCard, Zap, TrendingUp, BarChart3, PackageSearch, ShieldCheck, ExternalLink, Bot, Clock, HeartHandshake } from 'lucide-react'

export function ServicesSection() {
  const { t, lp } = useLanguage()
  const { web, ecommerce, systems, ai } = t.services

  return (
    <section id="servicios" className="py-24 bg-[var(--ink-900)] relative overflow-hidden flex flex-col gap-32">
      {/* BACKGROUND IMAGE CON OVERLAY */}
      <div 
        className="absolute inset-0 z-0 opacity-15 pointer-events-none md:bg-fixed"
        style={{ backgroundImage: 'url("/images/opt/fondo.webp")', backgroundSize: 'cover', backgroundPosition: 'center' }}
      ></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[var(--ink-900)] via-[var(--ink-900)]/90 to-[var(--ink-900)] pointer-events-none"></div>

      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[var(--moss)]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--ochre)]/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* BLOQUE 1: LANDING PAGES Y DISEÑO WEB */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text & Value Prop */}
          <div>
            <span className="eyebrow text-blue-400 font-bold tracking-[0.2em] uppercase text-xs">{web.eyebrow}</span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6 text-white leading-tight">
              {web.headlinePrefix}<span className="text-blue-400">{web.headlineEm}</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              {web.paragraph}
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 bg-blue-400/10 p-2 rounded-lg h-fit text-blue-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{web.features[0].title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{web.features[0].desc}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 bg-blue-400/10 p-2 rounded-lg h-fit text-blue-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{web.features[1].title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{web.features[1].desc}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 items-center">
              <Link to={lp('contact')} className="inline-flex items-center gap-2 bg-blue-500 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-colors duration-300">
                {web.btnContact}
                <TrendingUp className="w-4 h-4" />
              </Link>
              <a href="https://landingpageproducto.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-transparent border-2 border-blue-500/50 text-blue-400 font-bold py-3 px-8 rounded-full hover:bg-blue-500/10 transition-colors duration-300">
                {web.btnDemo}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="relative group perspective-1000">
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink-900)] via-transparent to-transparent z-10 bottom-0 h-full pointer-events-none"></div>
            <img 
              src="/images/opt/leveston-pagina-web.webp"
              width={1600}
              height={760}
              decoding="async" 
              alt={web.imageAlt}
              className="w-full h-auto object-contain rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] border border-gray-800 transform transition-transform duration-700 group-hover:rotate-y-[5deg] group-hover:rotate-x-[2deg] group-hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
          
        </div>
      </div>

      {/* BLOQUE 2: E-COMMERCE Y PASARELAS */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Visual Showcase (Reversed for alternating pattern) */}
          <div className="relative group perspective-1000 order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink-900)] via-transparent to-transparent z-10 bottom-0 h-full pointer-events-none"></div>
            <img 
              src="/images/opt/pasarela-de-pagos.webp"
              width={1052}
              height={813}
              decoding="async" 
              alt={ecommerce.imageAlt}
              className="w-full h-auto rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] border border-gray-800 transform transition-transform duration-700 group-hover:rotate-y-[-5deg] group-hover:rotate-x-[2deg] group-hover:scale-[1.02]"
              loading="lazy"
            />
            {/* Floating Element */}
            <div className="absolute -bottom-6 -right-6 bg-[var(--ink-800)] border border-gray-700 p-4 rounded-xl shadow-2xl z-20 flex items-center gap-4 animate-bounce">
              <div className="bg-green-500/20 text-green-400 p-2 rounded-full">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">{ecommerce.badgeTitle}</p>
                <p className="text-green-400 text-xs font-medium">{ecommerce.badgeAmount}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Value Prop */}
          <div className="order-1 lg:order-2">
            <span className="eyebrow text-[var(--moss)] font-bold tracking-[0.2em] uppercase text-xs">{ecommerce.eyebrow}</span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6 text-white leading-tight">
              {ecommerce.headlinePrefix}<span className="text-[var(--moss)]">{ecommerce.headlineEm}</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              {ecommerce.paragraph}
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 bg-[var(--moss)]/10 p-2 rounded-lg h-fit text-[var(--moss)]">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{ecommerce.features[0].title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{ecommerce.features[0].desc}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 bg-[var(--moss)]/10 p-2 rounded-lg h-fit text-[var(--moss)]">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{ecommerce.features[1].title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{ecommerce.features[1].desc}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Link to={lp('contact')} className="inline-flex items-center gap-2 bg-white text-[var(--ink-900)] font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-transform hover:scale-105 duration-300">
                {ecommerce.btnContact}
                <TrendingUp className="w-4 h-4" />
              </Link>
            </div>
          </div>
          
        </div>
      </div>

      {/* BLOQUE 3: SISTEMAS ADMINISTRATIVOS E INVENTARIO */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text & Value Prop */}
          <div>
            <span className="eyebrow text-[var(--ochre)] font-bold tracking-[0.2em] uppercase text-xs">{systems.eyebrow}</span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6 text-white leading-tight">
              {systems.headlinePrefix}<span className="text-[var(--ochre)]">{systems.headlineEm}</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              {systems.paragraph}
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 bg-[var(--ochre)]/10 p-2 rounded-lg h-fit text-[var(--ochre)]">
                  <PackageSearch className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{systems.features[0].title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{systems.features[0].desc}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 bg-[var(--ochre)]/10 p-2 rounded-lg h-fit text-[var(--ochre)]">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{systems.features[1].title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{systems.features[1].desc}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 bg-[var(--ochre)]/10 p-2 rounded-lg h-fit text-[var(--ochre)]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{systems.features[2].title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{systems.features[2].desc}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Link to={lp('contact')} className="inline-flex items-center gap-2 bg-[var(--ochre)] text-white font-bold py-3 px-8 rounded-full hover:bg-[var(--ochre-light)] transition-colors duration-300">
                {systems.btnContact}
                <TrendingUp className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="relative space-y-6">
            <div className="relative group">
              <img 
                src="/images/opt/sistema-administrativo.webp"
              width={1595}
              height={882}
              decoding="async" 
                alt={systems.imageAlt}
                className="w-full h-auto object-contain rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] border border-gray-800 transition-transform duration-700 group-hover:scale-[1.02]"
                loading="lazy"
              />
              {/* Floating Element */}
              <div className="absolute -top-6 -left-6 bg-[var(--ink-800)] border border-[var(--ochre)]/30 p-4 rounded-xl shadow-2xl z-30 flex items-center gap-4 animate-bounce" style={{ animationDelay: '1s' }}>
                <div className="bg-[var(--ochre)]/20 text-[var(--ochre)] p-2 rounded-full">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{systems.badgeTitle}</p>
                  <p className="text-[var(--ochre)] text-xs font-medium">Le Veston</p>
                </div>
              </div>
            </div>
            <div className="group">
              <img 
                src="/images/opt/leveston-inventario.webp"
              width={1600}
              height={866}
              decoding="async" 
                alt={systems.inventoryAlt}
                className="w-full h-auto object-contain rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] border border-gray-800 transition-transform duration-700 group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </div>
          
        </div>
      </div>
      {/* BLOQUE 4: AUTOMATIZACIÓN CON IA (el texto ya existía en el diccionario pero no se mostraba) */}
      <div id="ia" className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="eyebrow text-[var(--moss)] font-bold tracking-[0.2em] uppercase text-xs">{ai.eyebrow}</span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6 text-white leading-tight">
              {ai.headlinePrefix}<span className="text-[var(--moss)]">{ai.headlineEm}</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">{ai.paragraph}</p>

            <div className="space-y-6">
              {ai.features.map((f, i) => {
                const Icon = i === 0 ? Clock : HeartHandshake
                return (
                  <div key={f.title} className="flex gap-4">
                    <div className="mt-1 bg-[var(--moss)]/15 p-2 rounded-lg h-fit text-[var(--moss)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{f.title}</h3>
                      <p className="text-gray-400 text-sm mt-1 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-10">
              <Link to={lp('contact')} className="inline-flex items-center gap-2 bg-[var(--moss)] text-white font-bold py-3 px-8 rounded-full hover:opacity-90 transition-opacity duration-300">
                {ai.btnContact}
                <Bot className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Conversación de ejemplo (marcada como ilustrativa, no es un cliente real) */}
          <figure className="rounded-2xl border border-white/10 bg-[#0b141a] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 bg-[#202c33]">
              <div className="bg-[#25D366]/20 text-[#25D366] p-2 rounded-full">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{ai.demo.title}</p>
                <p className="text-gray-400 text-xs">{ai.demo.label}</p>
              </div>
            </div>
            <div className="p-5 space-y-3">
              {ai.demo.messages.map((m, i) => (
                <p
                  key={i}
                  className={
                    m.from === 'bot'
                      ? 'max-w-[85%] rounded-lg rounded-tl-none bg-[#202c33] px-4 py-2 text-sm text-gray-100'
                      : 'max-w-[85%] ml-auto rounded-lg rounded-tr-none bg-[#005c4b] px-4 py-2 text-sm text-white'
                  }
                >
                  {m.text}
                </p>
              ))}
            </div>
            <figcaption className="sr-only">{ai.demo.label}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
