export const WA_PHONE = '573155047301'
/** Enlace corto del WhatsApp Business (no admite texto prellenado). */
export const WA_SHORT_LINK = 'https://wa.me/message/XRT5KYQZT64ZP1'

/**
 * Enlace de WhatsApp. Sin mensaje usa el enlace corto del negocio; con mensaje
 * abre el chat con el texto ya escrito para que el prospecto solo tenga que enviarlo.
 * IMPORTANTE: verificar que WA_PHONE sea el número del WhatsApp Business.
 */
export function waLink(message?: string): string {
  if (!message) return WA_SHORT_LINK
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`
}

const es = {
  nav: {
    links: { home: 'Inicio', about: 'Sobre Nosotros', services: 'Servicios', portfolio: 'Portafolio', tech: 'Metodología', contact: 'Contacto' },
    cta: 'Agendar cita', openMenu: 'Abrir menú de navegación', logoAlt: 'Napsi Tek Logo', whatsappMsg: 'Hola, me gustaría agendar un diagnóstico con Napsi Tek.'
  },
  home: {
    servicesEyebrow: 'Qué hacemos',
    servicesHeadline: 'Cuatro formas de quitarle trabajo manual a tu negocio',
    services: [
      { title: 'Páginas web y landing pages', desc: 'Tu vitrina digital 24/7, rápida y pensada para que te escriban.' },
      { title: 'Tiendas online', desc: 'Vende en automático con pasarela de pagos integrada.' },
      { title: 'Sistemas a la medida', desc: 'Inventario, costos y administración en un solo lugar.' },
      { title: 'Automatización con IA', desc: 'Agentes que responden y agendan por WhatsApp a cualquier hora.' }
    ],
    servicesCta: 'Ver todos los servicios'
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    headline: 'Lo que suelen preguntarnos antes de empezar',
    items: [
      { q: '¿Cuánto cuesta un proyecto?', a: 'Depende de lo que necesites. Antes de cotizar hacemos una entrevista y un documento de requerimientos; con eso te proponemos sprints de costo fijo, así sabes desde el inicio cuánto vale cada entrega.' },
      { q: '¿Cuándo pago?', a: 'Al cerrar cada sprint, cuando ya ves la funcionalidad funcionando. Nunca pagas por trabajo que no has visto. Si prefieres, también puedes pagar el 100% por adelantado con descuento.' },
      { q: '¿Cuánto tiempo toma?', a: 'Cada sprint tiene una fecha de entrega ideal y una fecha máxima. Si tu proyecto tiene varias piezas (por ejemplo, página web y sistema administrativo), avanzan en paralelo para entregarte antes.' },
      { q: '¿El código es mío?', a: 'Sí. El código te pertenece y se entrega completo una vez pagado el proyecto.' },
      { q: '¿Qué pasa después de la entrega?', a: 'Cerramos con un sprint de pruebas sin costo y te damos 3 meses de soporte gratuito para ajustes menores. Desde el mes 4 puedes tomar un plan mensual de soporte si lo necesitas.' },
      { q: '¿Trabajan con negocios fuera de Colombia?', a: 'Sí. Trabajamos por videollamada, en español o en inglés, con negocios de cualquier país.' },
      { q: '¿Qué puede hacer la inteligencia artificial por mi negocio?', a: 'Por ejemplo, un agente conectado a tu WhatsApp que responde preguntas frecuentes y agenda citas a cualquier hora, sin que tengas que estar pendiente del celular.' },
      { q: '¿Cómo empezamos?', a: 'Agenda una videollamada de 20 minutos sin compromiso. Analizamos cómo trabajas hoy y te proponemos una solución.' }
    ],
    cta: 'Agendar videollamada'
  },
  hero: {
    headline1: 'Desarrollo de software y automatización para', headlineEm: 'acelerar tu negocio.', paragraph: 'Ya sea que tengas una barbería, una sastrería o una clínica, en Colombia o en cualquier otro país, diseñamos páginas web, sistemas a la medida y agentes de IA que eliminan el trabajo manual: desde un asistente que responde y agenda por WhatsApp hasta el control exacto de tu inventario.', ctaPrimary: 'Agendar cita', ctaSecondary: 'Ver portafolio', ctaChat: 'Chatear'
  },
  about: {
    eyebrow: 'Nuestra Esencia',
    headline: 'Transformamos el caos operativo en sistemas eficientes',
    paragraph: 'Entendemos que una barbería no opera igual que una sastrería. Por eso, en Napsi Tek no vendemos plantillas rígidas. Creamos páginas web y sistemas a la medida que resuelven tu problema real.',
    cards: [
      { title: 'Sistemas a tu Medida', desc: 'Construimos lo que realmente necesitas. Si requieres que tus clientes agenden citas, compren en línea o necesitas gestionar tu inventario, lo hacemos posible.' },
      { title: 'Automatización y Optimización', desc: 'Conectamos tus sistemas existentes (CRM, WhatsApp, bases de datos) para eliminar tareas repetitivas y procesar información automáticamente.' },
      { title: 'Soporte y Evolución Continua', desc: 'Acompañamos tu crecimiento adaptando la infraestructura y el código a medida que surgen nuevos retos en tu negocio.' }
    ]
  },
  services: {
    pageTitle: 'Desarrollo de software y automatización con IA',
    pageIntro: 'Páginas web, tiendas online, sistemas a la medida y agentes de inteligencia artificial para negocios de cualquier país, en español o en inglés.',
    web: {
      eyebrow: 'Tu vitrina digital 24/7',
      headlinePrefix: 'Páginas Web y ',
      headlineEm: 'Landing Pages',
      paragraph: 'La primera impresión es la que cuenta. Diseñamos páginas web profesionales, ultrarrápidas y optimizadas para celulares, que transmiten confianza y convierten visitantes ocasionales en clientes recurrentes.',
      features: [
        { title: 'Velocidad y Posicionamiento (SEO)', desc: 'Aparece en Google. Construimos sitios optimizados para cargar en milisegundos, mejorando tu visibilidad y reteniendo la atención del cliente.' },
        { title: 'Diseño Premium y Corporativo', desc: 'Adaptamos la identidad gráfica de tu negocio a un entorno digital moderno, asegurando que tu marca se perciba con el mayor nivel de profesionalismo.' }
      ],
      btnContact: 'Mejorar mi presencia web',
      btnDemo: 'Ver ejemplo en vivo',
      imageAlt: 'Página web de la sastrería Le Veston desarrollada por Napsi Tek'
    },
    ecommerce: {
      eyebrow: 'Vende 24/7 sin esfuerzo',
      headlinePrefix: 'Tu propio ecosistema de ',
      headlineEm: 'ventas online',
      paragraph: 'Ya no dependas solo de mensajes por WhatsApp para cerrar una venta. Diseñamos tiendas en línea y páginas web de alta conversión que funcionan en piloto automático. Cobras directo a tu cuenta bancaria, sin intermediarios complicados.',
      features: [
        { title: 'Pasarelas de Pago Integradas', desc: 'Conectamos Wompi, MercadoPago, ePayco o Stripe directo a tu web. Tus clientes pagan con tarjeta, PSE o transferencia en un par de clics.' },
        { title: 'E-Commerce a tu medida', desc: 'Catálogos rápidos, carritos de compra optimizados para celular y gestión de inventario conectada a tu bodega física.' }
      ],
      btnContact: 'Quiero vender en automático',
      imageAlt: 'Interfaz de pasarela de pagos integrada por Napsi Tek',
      badgeTitle: 'Pago Confirmado',
      badgeAmount: '+$120,000 COP'
    },
    systems: {
      eyebrow: 'Control total de tu negocio',
      headlinePrefix: 'Sistemas Administrativos y ',
      headlineEm: 'Control de Inventario',
      paragraph: 'Deja de adivinar qué tienes en bodega o usar Excel y libretas de papel. Desarrollamos paneles de administración hechos exactamente para tu flujo de trabajo: controlas lo que entra, lo que sale y calculas el margen real de cada venta.',
      features: [
        { title: 'Inventario inteligente', desc: 'No pierdas ventas por falta de stock. El sistema alerta automáticamente cuando un producto está por agotarse o requiere reposición.' },
        { title: 'Reportes y Costeos Reales', desc: 'Calcula la rentabilidad real descontando mano de obra, insumos y envíos. Sabrás exactamente qué tan rentable es tu operación.' },
        { title: 'Roles y Accesos Seguros', desc: 'Asigna permisos por usuario: el bodeguero solo ve inventario, tu equipo de ventas solo ve el catálogo y tú, como dueño, controlas todo el panorama.' }
      ],
      btnContact: 'Organizar mi negocio',
      badgeTitle: 'Caso Real',
      imageAlt: 'Sistema administrativo de la sastrería Le Veston desarrollado por Napsi Tek',
      inventoryAlt: 'Sistema de inventario de la sastrería Le Veston desarrollado por Napsi Tek'
    },
    ai: {
      eyebrow: 'El futuro es hoy',
      headlinePrefix: 'Automatización ',
      headlineEm: 'con IA',
      paragraph: 'Conectamos tus canales (como WhatsApp) con agentes de Inteligencia Artificial que responden y agendan por ti 24/7.',
      features: [
        { title: 'Atención 24/7', desc: 'Tus clientes reciben atención inmediata a cualquier hora del día, respondiendo dudas frecuentes y agendando citas sin intervención humana.' },
        { title: 'Análisis de Sentimiento', desc: 'Entendemos qué quieren tus clientes y cómo se sienten, para ofrecer respuestas y recomendaciones hiperpersonalizadas.' }
      ],
      btnContact: 'Quiero implementar IA',
      demo: {
        label: 'Ejemplo ilustrativo',
        title: 'Asistente de WhatsApp',
        messages: [
          { from: 'client', text: 'Hola, ¿tienen cita mañana en la tarde?' },
          { from: 'bot', text: '¡Hola! Mañana tengo libre 3:00 p. m. y 4:30 p. m. ¿Cuál te sirve?' },
          { from: 'client', text: 'La de las 4:30' },
          { from: 'bot', text: 'Listo, quedaste agendado mañana a las 4:30 p. m. Te enviaré un recordatorio una hora antes.' }
        ]
      }
    }
  },
  methodology: {
    eyebrow: 'Garantías Napsi Tek',
    headlinePrefix: 'Transparencia y Resultados desde el ',
    headlineEm: 'Día 1',
    paragraph: 'El desarrollo de software no tiene que ser un dolor de cabeza ni un barril sin fondo. Nuestra metodología elimina el riesgo y la incertidumbre de tu inversión tecnológica.',
    steps: [
      { title: 'Levantamiento de requerimientos', desc: 'Antes de cotizar, realizamos una entrevista inicial. Creamos un documento de requerimientos funcionales y no funcionales para evitar suposiciones y asegurar que la propuesta responda a tu operación real.' },
      { title: 'Propuesta por sprints', desc: 'Dividimos el desarrollo en sprints cerrados con costo fijo. Cada uno incluye una fecha de entrega ideal y una fecha máxima (con margen de seguridad) para protegerte ante cualquier eventualidad.' },
      { title: 'Pago contra entrega', desc: 'Al cerrar cada sprint entregamos funcionalidad real; nunca pagas por trabajo que no has visto. Ofrecemos modalidad de pago por sprint o pago anticipado del 100% (con descuento).' },
      { title: 'Desarrollo en paralelo', desc: 'Si necesitas varias piezas (ej. landing page + sistema administrativo), los sprints de ambos avanzan simultáneamente. Esto reduce considerablemente el tiempo total de entrega.' },
      { title: 'Último sprint gratuito', desc: 'Cada proyecto cierra con un sprint de pruebas sin costo (visualización, rendimiento, seguridad, ajustes por feedback). Es nuestra validación final antes de la entrega oficial.' },
      { title: 'Alcance controlado', desc: 'Cualquier extra fuera del sprint se avisa previamente. Decidimos en conjunto si ampliamos el alcance y el presupuesto antes de acercarnos al límite de horas.' },
      { title: 'Soporte post-entrega', desc: 'Incluimos 3 meses de soporte gratuito para ajustes menores. A partir del mes 4, puedes tomar un plan mensual de soporte adaptado a tus necesidades reales.' },
      { title: 'Propiedad intelectual', desc: 'El código te pertenece y se entrega al 100% una vez completado el pago total del proyecto. Todo es transparente desde la propuesta inicial para evitar sorpresas.' }
    ]
  },
  tech: {
    eyebrow: 'Nuestras Herramientas',
    headlinePrefix: 'Tecnología de punta, ',
    headlineEm: 'resultados reales',
    paragraph: 'Seleccionamos cuidadosamente cada herramienta no por moda, sino para garantizar que tu negocio sea rápido, seguro e imparable.',
    cards: [
      { title: 'Velocidad y Respuesta', desc: 'Usamos tecnologías modernas que cargan al instante, mejorando la experiencia de tus clientes y el posicionamiento en buscadores.' },
      { title: 'Seguridad y Estabilidad', desc: 'Tus datos y los de tus clientes están protegidos con infraestructuras robustas y bases de datos de nivel bancario.' },
      { title: 'Automatización Inteligente', desc: 'Conectamos tu negocio con las mejores herramientas de IA para que ahorres tiempo y reduzcas errores humanos.' },
      { title: 'Diseño Adaptable', desc: 'Tu plataforma se verá y funcionará perfectamente en móviles, tablets y computadoras, sin excepciones.' }
    ],
    whyMatters: '¿Por qué esto te importa?',
    whyMattersDesc: 'Un stack moderno significa que tu sitio durará años sin volverse obsoleto.',
    btnContact: 'Impulsa tu idea'
  },
  contactPage: {
    eyebrow: 'Hablemos de tu negocio',
    headline: 'Cuéntanos cómo trabajas hoy y diseñamos la solución adecuada',
    paragraph: 'Selecciona el día y hora que mejor te convenga para una videollamada de 20 minutos. Analizamos tu operación y te proponemos un flujo eficiente sin compromiso.'
  },
  portfolio: {
    eyebrow: 'Portafolio',
    headline: 'Casos de éxito y sistemas en producción',
    testimonialQuote: '"Napsi Tek nos permitió unificar la agenda de pruebas de trajes de novio con el control de inventario de paños italianos importados y calcular el costo exacto de mano de obra y materiales por prenda. El ajuste operativo perfecto."',
    testimonialName: 'Le Veston',
    testimonialRole: 'Sastrería Premium',
    deliverables: [
      { title: 'Diseño y Desarrollo Web', description: 'Página web premium con catálogo de colecciones, sistema de reservas y diseño responsivo adaptado a la identidad de marca de la sastrería.', alt: 'Página web de Le Veston desarrollada por Napsi Tek' },
      { title: 'Sistema de Inventario', description: 'Panel de control de inventario con monitorización de valor en stock, consumo mensual, alertas de reposición y costos promedio por metro de tela.', alt: 'Sistema de inventario de Le Veston desarrollado por Napsi Tek' },
      { title: 'Sistema Administrativo', description: 'Plataforma administrativa completa con gestión de órdenes, control de producción y seguimiento de clientes para la operación diaria de la sastrería.', alt: 'Sistema administrativo de Le Veston desarrollado por Napsi Tek' }
    ]
  },
  booking: {
    months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
    weekdays: ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'],
    availability: 'Disponibilidad',
    prevMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    availableTimes: 'Horas Disponibles',
    timezoneNote: 'Horario de Colombia (GMT-5)',
    yourTime: 'tu hora',
    loadingSlots: 'Consultando disponibilidad en tiempo real...',
    noSlots: 'No hay horarios disponibles para esta fecha.',
    contactDetails: 'Detalles del Contacto',
    nameLabel: 'Nombre Completo',
    namePlaceholder: 'P. ej. Alejandro de la Torre',
    phoneLabel: 'Teléfono / WhatsApp',
    phonePlaceholder: 'P. ej. 300 123 4567',
    emailLabel: 'Correo Electrónico',
    emailPlaceholder: 'tu@correo.com',
    messageLabel: '¿Qué te gustaría resolver? (opcional)',
    messagePlaceholder: 'P. ej. Quiero que mis clientes agenden citas por WhatsApp sin que yo tenga que responder.',
    selectedDate: 'Fecha Seleccionada',
    selectTime: 'Selecciona una hora',
    selectTimeError: 'Por favor selecciona una hora disponible.',
    consentPrefix: 'Autorizo el tratamiento de mis datos personales según la ',
    consentLink: 'política de privacidad',
    submit: 'Solicitar Reserva',
    submitting: 'Agendando en Google Calendar...',
    successTitle: '¡Reserva Agendada!',
    successText: (day: number, month: string, time: string) => `Tu diagnóstico para el día ${day} de ${month} a las ${time} (hora de Colombia) ha sido agendado en Google Calendar.`,
    confirmWhatsapp: 'Confirmar por WhatsApp',
    bookAnother: 'Agendar otra cita',
    genericError: 'Error al procesar la reserva. Intenta de nuevo.',
    waMessage: (day: number, month: string, time: string, name: string) => `Hola Napsi Tek, me gustaría agendar un diagnóstico el día ${day} de ${month} a las ${time}. Mi nombre es ${name}.`,
    dayLabel: (day: number, month: string, year: number) => `${day} de ${month} de ${year}`
  },
  footer: {
    tagline: '© 2026 Napsi Tek — software para negocios.',
    privacy: 'Política de privacidad',
    logoAlt: 'Napsi Tek Logo'
  },
  // Se muestra en la versión en español a visitantes con navegador en inglés, por eso está en inglés.
  langBanner: {
    text: 'This site is also available in English.',
    cta: 'View in English',
    dismiss: 'Close'
  },
  seo: {
    siteName: 'Napsi Tek', ogLocale: 'es_CO', ogImage: '/og-image-es.png', ogImageAlt: 'Napsi Tek: software a medida y automatización con IA para negocios',
    home: { title: 'Napsi Tek | Software a medida y automatización con IA', description: 'Páginas web, sistemas de inventario y agendamiento, y agentes de IA para WhatsApp. Pago contra entrega por sprints. Desde Cali para Colombia y el mundo.' },
    about: { title: 'Sobre Napsi Tek | Software hecho para tu operación real', description: 'No vendemos plantillas: creamos páginas web, sistemas y automatizaciones a la medida de cómo trabaja tu negocio, con soporte continuo.' },
    services: { title: 'Servicios: páginas web, sistemas e IA | Napsi Tek', description: 'Páginas web y landing pages, tiendas online con pasarela de pagos, sistemas de inventario y agentes de IA que atienden y agendan por WhatsApp 24/7.' },
    methodology: { title: 'Cómo trabajamos: sprints con pago contra entrega | Napsi Tek', description: 'Requerimientos antes de cotizar, sprints de costo fijo, pagas solo lo que ves funcionando, último sprint gratis, 3 meses de soporte y el código es tuyo.' },
    portfolio: { title: 'Portafolio y casos de éxito | Napsi Tek', description: 'Mira proyectos reales en producción: página web, sistema de inventario y sistema administrativo para la sastrería Le Veston.' },
    contact: { title: 'Agenda un diagnóstico de 20 min sin compromiso | Napsi Tek', description: 'Elige día y hora para una videollamada de 20 minutos. Analizamos cómo trabajas hoy y te proponemos una solución, sin compromiso.' },
    privacy: { title: 'Política de tratamiento de datos personales | Napsi Tek', description: 'Cómo Napsi Tek recoge, usa y protege tus datos personales según la Ley 1581 de 2012.' },
    notFound: { title: 'Página no encontrada | Napsi Tek', description: 'La página que buscas no existe.' }
  },
  notFound: {
    title: 'No encontramos esta página',
    text: 'Puede que el enlace esté mal escrito o que la página se haya movido.',
    cta: 'Volver al inicio'
  }
}

const en: typeof es = {
  nav: {
    links: { home: 'Home', about: 'About Us', services: 'Services', portfolio: 'Portfolio', tech: 'Methodology', contact: 'Contact' },
    cta: 'Book a call', openMenu: 'Open navigation menu', logoAlt: 'Napsi Tek Logo', whatsappMsg: 'Hi Napsi Tek, I would like to book a discovery call.'
  },
  home: {
    servicesEyebrow: 'What we do',
    servicesHeadline: 'Four ways to take manual work off your plate',
    services: [
      { title: 'Websites & landing pages', desc: 'Your 24/7 storefront, fast and built to get you inquiries.' },
      { title: 'Online stores', desc: 'Sell on autopilot with an integrated payment gateway.' },
      { title: 'Custom systems', desc: 'Inventory, costs and operations in one place.' },
      { title: 'AI automation', desc: 'Agents that answer and book appointments on WhatsApp around the clock.' }
    ],
    servicesCta: 'See all services'
  },
  faq: {
    eyebrow: 'FAQ',
    headline: 'What people usually ask before we start',
    items: [
      { q: 'How much does a project cost?', a: 'It depends on what you need. Before quoting, we interview you and write a requirements document; then we propose fixed-price sprints, so you know upfront what each delivery costs.' },
      { q: 'When do I pay?', a: "At the end of each sprint, once you see the feature working. You never pay for work you haven't seen. You can also prepay 100% with a discount." },
      { q: 'How long does it take?', a: 'Each sprint has a target date and a maximum date. If your project has several parts (for example, a website and an admin system), they move forward in parallel so you get it sooner.' },
      { q: 'Do I own the code?', a: 'Yes. The code is yours and is handed over in full once the project is paid.' },
      { q: 'What happens after delivery?', a: 'We finish with a free testing sprint and give you 3 months of free support for minor adjustments. From month 4 you can take a monthly support plan if you need one.' },
      { q: 'Do you work with businesses outside Colombia?', a: 'Yes. We work over video calls, in English or Spanish, with businesses in any country.' },
      { q: 'What can AI do for my business?', a: 'For example, an agent connected to your WhatsApp that answers common questions and books appointments at any hour, so you don’t have to be glued to your phone.' },
      { q: 'How do we get started?', a: "Book a free, no-commitment 20-minute video call. We look at how you work today and propose a solution." }
    ],
    cta: 'Book a video call'
  },
  hero: {
    headline1: 'Software development and automation to', headlineEm: 'accelerate your business.', paragraph: 'Whether you run a barbershop, a tailor shop, or a clinic, wherever you are, we build custom websites, systems and AI agents that eliminate manual work: from an assistant that answers and books on WhatsApp to exact inventory control.', ctaPrimary: 'Book a call', ctaSecondary: 'View portfolio', ctaChat: 'Chat with us'
  },
  about: {
    eyebrow: 'Our Essence',
    headline: 'We transform operational chaos into efficient systems',
    paragraph: 'We understand that a barbershop does not operate like a tailor shop. That is why at Napsi Tek we do not sell rigid templates. We create custom websites and systems that solve your real problem.',
    cards: [
      { title: 'Custom Systems', desc: 'We build what you really need. If you require your clients to book appointments, buy online, or you need to manage your inventory, we make it possible.' },
      { title: 'Automation and Optimization', desc: 'We connect your existing systems (CRM, WhatsApp, databases) to eliminate repetitive tasks and process information automatically.' },
      { title: 'Support and Continuous Evolution', desc: 'We accompany your growth by adapting the infrastructure and code as new challenges arise in your business.' }
    ]
  },
  services: {
    pageTitle: 'Software Development & AI Automation',
    pageIntro: 'Websites, online stores, custom systems and AI agents for businesses anywhere, in English or Spanish.',
    web: {
      eyebrow: 'Your 24/7 digital storefront',
      headlinePrefix: 'Websites & ',
      headlineEm: 'Landing Pages',
      paragraph: 'First impressions matter. We design professional, lightning-fast, mobile-first websites that build trust and turn casual visitors into repeat customers.',
      features: [
        { title: 'Speed & SEO', desc: 'Get found on Google. We build sites that load in milliseconds, improving your visibility and keeping visitors engaged.' },
        { title: 'Premium, Professional Design', desc: 'We translate your brand into a modern digital experience so your business looks as professional online as it is in person.' }
      ],
      btnContact: 'Improve my website',
      btnDemo: 'See a live example',
      imageAlt: 'Website for the Le Veston tailor shop built by Napsi Tek'
    },
    ecommerce: {
      eyebrow: 'Sell 24/7 on autopilot',
      headlinePrefix: 'Your own ',
      headlineEm: 'online sales engine',
      paragraph: 'Stop closing every sale by hand over WhatsApp. We build online stores and high-converting websites that sell on autopilot, with payments going straight to your bank account.',
      features: [
        { title: 'Integrated Payment Gateways', desc: 'We connect Stripe, MercadoPago, Wompi or ePayco directly to your site. Customers pay by card or bank transfer in a couple of clicks.' },
        { title: 'Custom E-Commerce', desc: 'Fast catalogs, mobile-optimized checkouts and inventory management connected to your physical stock.' }
      ],
      btnContact: 'I want to sell online',
      imageAlt: 'Payment gateway interface integrated by Napsi Tek',
      badgeTitle: 'Payment Confirmed',
      badgeAmount: '+$120,000 COP'
    },
    systems: {
      eyebrow: 'Full control of your business',
      headlinePrefix: 'Admin Systems & ',
      headlineEm: 'Inventory Control',
      paragraph: 'Stop guessing what is in stock or juggling spreadsheets and notebooks. We build admin dashboards made for your exact workflow: track what comes in, what goes out, and the real margin on every sale.',
      features: [
        { title: 'Smart Inventory', desc: 'Never lose a sale to an empty shelf. The system alerts you automatically when a product is running low.' },
        { title: 'Real Costing & Reports', desc: 'See true profitability after labor, materials and shipping, so you know exactly how your business is doing.' },
        { title: 'Secure Roles & Permissions', desc: 'Give each person the access they need: warehouse staff see inventory, sales sees the catalog, and you see everything.' }
      ],
      btnContact: 'Organize my business',
      badgeTitle: 'Real Case',
      imageAlt: 'Admin system for the Le Veston tailor shop built by Napsi Tek',
      inventoryAlt: 'Inventory system for the Le Veston tailor shop built by Napsi Tek'
    },
    ai: {
      eyebrow: 'The future is now',
      headlinePrefix: 'AI ',
      headlineEm: 'Automation',
      paragraph: 'We connect your channels (like WhatsApp) to AI agents that answer questions and book appointments for you, 24/7.',
      features: [
        { title: '24/7 Customer Service', desc: 'Your customers get an instant reply at any hour: common questions answered and appointments booked without anyone on your team stepping in.' },
        { title: 'Sentiment Analysis', desc: 'We understand what your customers want and how they feel, so replies and recommendations are truly personal.' }
      ],
      btnContact: 'I want to use AI',
      demo: {
        label: 'Illustrative example',
        title: 'WhatsApp assistant',
        messages: [
          { from: 'client', text: 'Hi, do you have anything tomorrow afternoon?' },
          { from: 'bot', text: 'Hi! Tomorrow I have 3:00 PM and 4:30 PM open. Which works for you?' },
          { from: 'client', text: '4:30, please' },
          { from: 'bot', text: "Done, you're booked for tomorrow at 4:30 PM. I'll send you a reminder an hour before." }
        ]
      }
    }
  },
  methodology: {
    eyebrow: 'Napsi Tek Guarantees',
    headlinePrefix: 'Transparency and Results from ',
    headlineEm: 'Day 1',
    paragraph: 'Software development doesn\'t have to be a headache or a bottomless pit. Our methodology eliminates the risk and uncertainty of your technological investment.',
    steps: [
      { title: 'Requirements Gathering', desc: 'Before quoting, we conduct an initial interview. We create a document of functional and non-functional requirements to avoid assumptions and ensure the proposal responds to your real operation.' },
      { title: 'Sprint-based Proposal', desc: 'We divide development into closed sprints with a fixed cost. Each includes an ideal delivery date and a maximum date (with a safety margin) to protect you against any eventuality.' },
      { title: 'Payment upon Delivery', desc: 'At the end of each sprint we deliver real functionality; you never pay for work you haven\'t seen. We offer payment per sprint or 100% upfront payment (with discount).' },
      { title: 'Parallel Development', desc: 'If you need several pieces (e.g., landing page + administrative system), the sprints of both advance simultaneously. This considerably reduces the total delivery time.' },
      { title: 'Free Last Sprint', desc: 'Each project closes with a free testing sprint (visualization, performance, security, adjustments per feedback). It is our final validation before official delivery.' },
      { title: 'Controlled Scope', desc: 'Any extra outside the sprint is notified in advance. We jointly decide if we expand the scope and budget before approaching the hour limit.' },
      { title: 'Post-delivery Support', desc: 'We include 3 months of free support for minor adjustments. From month 4, you can take a monthly support plan adapted to your real needs.' },
      { title: 'Intellectual Property', desc: 'The code belongs to you and is delivered 100% once the total project payment is completed. Everything is transparent from the initial proposal to avoid surprises.' }
    ]
  },
  tech: {
    eyebrow: 'Our Tools',
    headlinePrefix: 'Cutting-edge tech, ',
    headlineEm: 'real results',
    paragraph: 'We carefully select each tool not for hype, but to ensure your business is fast, secure, and unstoppable.',
    cards: [
      { title: 'Speed & Responsiveness', desc: 'We use modern technologies that load instantly, improving your customers\' experience and SEO.' },
      { title: 'Security & Stability', desc: 'Your data and your customers\' data are protected with robust infrastructure and bank-level databases.' },
      { title: 'Smart Automation', desc: 'We connect your business with the best AI tools to save time and reduce human errors.' },
      { title: 'Responsive Design', desc: 'Your platform will look and work perfectly on mobile, tablets, and desktops, no exceptions.' }
    ],
    whyMatters: 'Why does this matter?',
    whyMattersDesc: 'A modern stack means your site will last for years without becoming obsolete.',
    btnContact: 'Boost your idea'
  },
  contactPage: {
    eyebrow: 'Let\'s talk about your business',
    headline: 'Tell us how you work today and we\'ll design the right solution',
    paragraph: 'Select the day and time that works best for a 20-minute video call. We analyze your operation and propose an efficient flow with no strings attached.'
  },
  portfolio: {
    eyebrow: 'Portfolio',
    headline: 'Success stories and systems in production',
    testimonialQuote: '"Napsi Tek helped us bring our groom-suit fitting schedule and our imported Italian fabric inventory into one place, and calculate the exact labor and material cost of every garment. The perfect operational fit."',
    testimonialName: 'Le Veston',
    testimonialRole: 'Premium Tailor Shop',
    deliverables: [
      { title: 'Web Design & Development', description: 'Premium website with a collections catalog, booking system and responsive design tailored to the tailor shop\'s brand identity.', alt: 'Le Veston website built by Napsi Tek' },
      { title: 'Inventory System', description: 'Inventory dashboard tracking stock value, monthly usage, restock alerts and average cost per meter of fabric.', alt: 'Le Veston inventory system built by Napsi Tek' },
      { title: 'Admin System', description: 'Complete admin platform with order management, production tracking and customer follow-up for the shop\'s daily operation.', alt: 'Le Veston admin system built by Napsi Tek' }
    ]
  },
  booking: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    weekdays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    availability: 'Availability',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    availableTimes: 'Available Times',
    timezoneNote: 'Colombia time (GMT-5)',
    yourTime: 'your time',
    loadingSlots: 'Checking real-time availability...',
    noSlots: 'No times available for this date.',
    contactDetails: 'Your Details',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g. Jane Smith',
    phoneLabel: 'Phone / WhatsApp',
    phonePlaceholder: 'e.g. +1 555 123 4567',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    messageLabel: 'What would you like to solve? (optional)',
    messagePlaceholder: 'e.g. I want customers to book appointments on WhatsApp without me having to reply.',
    selectedDate: 'Selected Date',
    selectTime: 'Pick a time',
    selectTimeError: 'Please pick an available time.',
    consentPrefix: 'I authorize the processing of my personal data under the ',
    consentLink: 'privacy policy',
    submit: 'Request Booking',
    submitting: 'Booking on Google Calendar...',
    successTitle: 'You\'re booked!',
    successText: (day: number, month: string, time: string) => `Your discovery call on ${month} ${day} at ${time} (Colombia time) has been added to Google Calendar.`,
    confirmWhatsapp: 'Confirm on WhatsApp',
    bookAnother: 'Book another call',
    genericError: 'We couldn\'t process your booking. Please try again.',
    waMessage: (day: number, month: string, time: string, name: string) => `Hi Napsi Tek, I'd like to book a discovery call on ${month} ${day} at ${time} (Colombia time). My name is ${name}.`,
    dayLabel: (day: number, month: string, year: number) => `${month} ${day}, ${year}`
  },
  footer: {
    tagline: '© 2026 Napsi Tek — software for businesses.',
    privacy: 'Privacy policy',
    logoAlt: 'Napsi Tek Logo'
  },
  langBanner: {
    text: 'Este sitio también está disponible en español.',
    cta: 'Ver en español',
    dismiss: 'Cerrar'
  },
  seo: {
    siteName: 'Napsi Tek', ogLocale: 'en_US', ogImage: '/og-image-en.png', ogImageAlt: 'Napsi Tek: custom software and AI automation for businesses',
    home: { title: 'Napsi Tek | Custom Software & AI Automation Agency', description: 'Websites, inventory and booking systems, and AI agents for WhatsApp. Fixed-price sprints, pay only for what you see working. Bilingual team in Colombia.' },
    about: { title: 'About Napsi Tek | Software built around how you work', description: 'No rigid templates: we build websites, systems and automations tailored to how your business actually runs, with ongoing support.' },
    services: { title: 'Services: Websites, Custom Systems & AI | Napsi Tek', description: 'Websites and landing pages, online stores with payments, inventory systems, and AI agents that answer and book appointments on WhatsApp 24/7.' },
    methodology: { title: 'How We Work: Fixed-Price Sprints | Napsi Tek', description: 'Requirements before quoting, fixed-cost sprints, pay only for working software, a free final sprint, 3 months of support, and you own the code.' },
    portfolio: { title: 'Portfolio & Case Studies | Napsi Tek', description: 'See real projects in production: website, inventory system and admin system for the Le Veston tailor shop.' },
    contact: { title: 'Book a 20-Min Discovery Call | Napsi Tek', description: 'Pick a day and time for a 20-minute video call. We review how you work today and propose a solution, no strings attached.' },
    privacy: { title: 'Privacy Policy | Napsi Tek', description: 'How Napsi Tek collects, uses and protects your personal data.' },
    notFound: { title: 'Page not found | Napsi Tek', description: 'The page you are looking for does not exist.' }
  },
  notFound: {
    title: 'We couldn\'t find this page',
    text: 'The link may be mistyped, or the page may have moved.',
    cta: 'Back to home'
  }
}

export const translations = { es, en }
export type Lang = keyof typeof translations
export type Dict = typeof es
