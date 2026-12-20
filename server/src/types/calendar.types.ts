export interface BookingRequest {
  nombre: string
  telefono: string
  email: string
  mensaje?: string // Qué quiere resolver el prospecto (opcional)
  idioma?: 'es' | 'en' // Idioma del sitio desde el que reservó
  consentimiento?: boolean // Autorizó el tratamiento de datos (Ley 1581 de 2012)
  consentimientoFecha?: string // ISO, la pone el servidor como prueba de la autorización
  date: string // YYYY-MM-DD
  time: string // HH:mm (e.g. "10:00")
  timeZone?: string // e.g. "America/Bogota"
}

export interface TimeSlot {
  time: string // "09:00"
  available: boolean
}

export interface AvailabilityResponse {
  date: string
  slots: TimeSlot[]
}

export interface BookingResponse {
  success: boolean
  message: string
  eventId?: string
  htmlLink?: string
}
