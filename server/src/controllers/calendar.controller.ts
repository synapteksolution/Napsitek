import { Request, Response } from 'express'
import { CalendarService } from '../services/calendar.service.js'
import { BookingRequest } from '../types/calendar.types.js'

const calendarService = new CalendarService()

export class CalendarController {
  async getAvailability(req: Request, res: Response): Promise<void> {
    try {
      const date = req.query.date as string
      if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        res.status(400).json({ error: 'Formato de fecha inválido. Usar YYYY-MM-DD' })
        return
      }

      const slots = await calendarService.getAvailability(date)
      res.json({ date, slots })
    } catch (error) {
      console.error('[CalendarController] Error en getAvailability:', error)
      res.status(500).json({ error: 'Error al consultar disponibilidad' })
    }
  }

  async createBooking(req: Request, res: Response): Promise<void> {
    try {
      const { nombre, telefono, email, mensaje, idioma, consentimiento, date, time }: BookingRequest = req.body ?? {}

      if (!nombre || !telefono || !email || !date || !time) {
        res.status(400).json({ error: 'Todos los campos (nombre, telefono, email, date, time) son obligatorios' })
        return
      }

      // Ley 1581 de 2012: sin autorización expresa no se pueden tratar los datos.
      if (consentimiento !== true) {
        res.status(400).json({ error: 'Debes autorizar el tratamiento de tus datos personales para agendar.' })
        return
      }

      const isText = (v: unknown, max: number) => typeof v === 'string' && v.trim().length > 0 && v.length <= max
      if (
        !isText(nombre, 120) ||
        !isText(telefono, 40) ||
        !isText(email, 160) ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !/^\d{2}:\d{2}$/.test(time) ||
        (mensaje !== undefined && (typeof mensaje !== 'string' || mensaje.length > 1000))
      ) {
        res.status(400).json({ error: 'Revisa los datos del formulario: hay campos con un formato inválido.' })
        return
      }

      const result = await calendarService.createBooking({
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        email: email.trim(),
        mensaje: mensaje?.trim() || undefined,
        idioma: idioma === 'en' ? 'en' : 'es',
        consentimiento: true,
        consentimientoFecha: new Date().toISOString(),
        date,
        time,
      })
      if (!result.success) {
        res.status(400).json(result)
        return
      }

      res.status(201).json(result)
    } catch (error) {
      console.error('[CalendarController] Error en createBooking:', error)
      res.status(500).json({ error: 'Error interno al procesar la reserva' })
    }
  }
}
