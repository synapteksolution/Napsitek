import type { Lang } from './translations'
import { GA_ID } from '../analytics'

/**
 * Datos del responsable del tratamiento (Ley 1581 de 2012 y Decreto 1377 de 2013, Colombia).
 * PENDIENTE: completar antes de publicar. El build avisa mientras quede algún "PENDIENTE".
 */
export const DATA_CONTROLLER = {
  name: '[PENDIENTE: nombre completo o razón social del responsable]',
  id: '[PENDIENTE: NIT o cédula]',
  address: '[PENDIENTE: dirección física], Cali, Colombia',
  email: '[PENDIENTE: correo para consultas sobre datos personales]',
  phone: '+57 315 504 7301',
  updated: { es: '18 de diciembre de 2026', en: 'December 18, 2026' },
}

export type PolicySection = { title: string; paragraphs?: string[]; bullets?: string[] }

const c = DATA_CONTROLLER

export const privacyPolicy: Record<Lang, { title: string; intro: string; updatedLabel: string; sections: PolicySection[] }> = {
  es: {
    title: 'Política de tratamiento de datos personales',
    updatedLabel: 'Última actualización',
    intro: `Esta política explica cómo ${c.name} ("Napsi Tek") recoge, usa y protege los datos personales de quienes visitan napsitek.com o nos contactan, de acuerdo con la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia.`,
    sections: [
      {
        title: 'Responsable del tratamiento',
        bullets: [`Nombre: ${c.name}`, `Identificación: ${c.id}`, `Dirección: ${c.address}`, `Correo: ${c.email}`, `Teléfono / WhatsApp: ${c.phone}`],
      },
      {
        title: 'Qué datos recogemos',
        paragraphs: ['Cuando agendas una videollamada en el sitio nos das tu nombre, teléfono, correo electrónico, la fecha y hora elegidas y, si quieres, una descripción de lo que necesitas. Si nos escribes por WhatsApp, recibimos tu número y los mensajes que envíes.'],
      },
      {
        title: 'Para qué los usamos',
        bullets: [
          'Agendar y realizar la videollamada que solicitaste y enviarte la invitación.',
          'Contactarte para preparar, enviar y hacer seguimiento a una propuesta de servicios.',
          'Prestar los servicios que contrates y darte soporte.',
        ],
        paragraphs: ['No vendemos ni compartimos tus datos con terceros para fines publicitarios.'],
      },
      {
        title: 'Dónde se guardan',
        paragraphs: ['Las citas se guardan en Google Calendar (Google LLC), cuyos servidores pueden estar fuera de Colombia. Al aceptar esta política autorizas esa transferencia, que se hace solo para las finalidades anteriores.'],
      },
      {
        title: 'Tus derechos',
        paragraphs: ['Como titular de los datos puedes, en cualquier momento y sin costo:'],
        bullets: [
          'Conocer, actualizar y rectificar tus datos.',
          'Pedir prueba de la autorización que nos diste.',
          'Saber qué uso le hemos dado a tus datos.',
          'Revocar la autorización o pedir que eliminemos tus datos, cuando no exista un deber legal o contractual de conservarlos.',
          'Presentar quejas ante la Superintendencia de Industria y Comercio (SIC).',
        ],
      },
      {
        title: 'Cómo ejercerlos',
        paragraphs: [
          `Escríbenos a ${c.email} indicando tu nombre, tu solicitud y un medio para responderte. Respondemos consultas en un máximo de 10 días hábiles y reclamos en un máximo de 15 días hábiles, según los plazos de la Ley 1581 de 2012.`,
        ],
      },
      ...(GA_ID
        ? [
            {
              title: 'Medición de visitas',
              paragraphs: [
                'Usamos Google Analytics (Google LLC) para saber cuántas personas visitan el sitio, desde dónde llegan y qué páginas ven. Google Analytics usa cookies y recoge datos técnicos como el tipo de navegador, el país aproximado y las páginas visitadas; no lo usamos para identificarte. Puedes bloquear estas cookies desde tu navegador.',
              ],
            },
          ]
        : []),
      {
        title: 'Cuánto tiempo los conservamos',
        paragraphs: ['Conservamos tus datos mientras sean necesarios para las finalidades descritas o mientras exista una relación comercial, y después durante el tiempo que exija la ley.'],
      },
      {
        title: 'Cambios a esta política',
        paragraphs: ['Si cambiamos esta política publicaremos la nueva versión en esta página con su fecha de actualización.'],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    updatedLabel: 'Last updated',
    intro: `This policy explains how ${c.name} ("Napsi Tek") collects, uses and protects the personal data of people who visit napsitek.com or contact us, in accordance with Colombian Law 1581 of 2012 and Decree 1377 of 2013.`,
    sections: [
      {
        title: 'Data controller',
        bullets: [`Name: ${c.name}`, `ID: ${c.id}`, `Address: ${c.address}`, `Email: ${c.email}`, `Phone / WhatsApp: ${c.phone}`],
      },
      {
        title: 'What data we collect',
        paragraphs: ['When you book a video call on this site you give us your name, phone number, email address, the date and time you choose and, optionally, a description of what you need. If you message us on WhatsApp, we receive your number and your messages.'],
      },
      {
        title: 'How we use it',
        bullets: [
          'To schedule and hold the video call you requested and send you the invitation.',
          'To contact you to prepare, send and follow up on a service proposal.',
          'To deliver the services you hire us for and support you.',
        ],
        paragraphs: ['We do not sell or share your data with third parties for advertising.'],
      },
      {
        title: 'Where it is stored',
        paragraphs: ['Appointments are stored in Google Calendar (Google LLC), whose servers may be outside Colombia. By accepting this policy you authorize that transfer, which is made only for the purposes above.'],
      },
      {
        title: 'Your rights',
        paragraphs: ['As the data subject you may, at any time and free of charge:'],
        bullets: [
          'Access, update and correct your data.',
          'Request proof of the authorization you gave us.',
          'Know how your data has been used.',
          'Withdraw your authorization or ask us to delete your data, unless a legal or contractual duty requires us to keep it.',
          "File complaints with Colombia's Superintendence of Industry and Commerce (SIC).",
        ],
      },
      {
        title: 'How to exercise them',
        paragraphs: [
          `Email us at ${c.email} with your name, your request and a way to reply. We answer inquiries within 10 business days and claims within 15 business days, as set by Law 1581 of 2012.`,
        ],
      },
      ...(GA_ID
        ? [
            {
              title: 'Website analytics',
              paragraphs: [
                'We use Google Analytics (Google LLC) to understand how many people visit the site, where they come from and which pages they view. Google Analytics uses cookies and collects technical data such as browser type, approximate country and pages visited; we do not use it to identify you. You can block these cookies in your browser.',
              ],
            },
          ]
        : []),
      {
        title: 'How long we keep it',
        paragraphs: ['We keep your data while it is needed for the purposes above or while we have a business relationship, and afterwards for as long as the law requires.'],
      },
      {
        title: 'Changes to this policy',
        paragraphs: ['If we change this policy we will publish the new version on this page with its update date.'],
      },
    ],
  },
}
