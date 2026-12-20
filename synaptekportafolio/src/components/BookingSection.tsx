import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar, CheckCircle, MessageSquare, Loader2 } from 'lucide-react'
import { useCalendar } from '../lib/useCalendar'
import { toDateString } from '../lib/storeTime'
import { fetchAvailability, createBooking, type TimeSlot } from '../services/bookingApi'
import { Link } from 'react-router-dom'
import { waLink as buildWaLink } from '../i18n/translations'
import { trackEvent } from '../analytics'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * Las horas del backend son de Colombia (UTC-5, sin horario de verano).
 * Devuelve la misma hora en la zona del visitante, o null si coincide con Colombia.
 */
function localTimeHint(dateStr: string, time: string, locale: string): string | null {
  try {
    const visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone
    const [h, m] = time.split(':').map(Number)
    const [y, mo, d] = dateStr.split('-').map(Number)
    const instant = new Date(Date.UTC(y, mo - 1, d, h + 5, m))
    const fmt = (tz: string) =>
      new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(instant)
    const local = fmt(visitorTz)
    return local === fmt('America/Bogota') ? null : local
  } catch {
    return null
  }
}

/**
 * El calendario depende de la fecha y zona horaria del visitante, así que no se
 * prerenderiza: en el HTML estático va un espacio reservado del mismo tamaño y el
 * calendario real aparece al cargar el JavaScript (evita errores de hidratación).
 */
export function BookingSection() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) {
    return (
      <div
        aria-busy="true"
        className="w-full max-w-5xl mx-auto bg-[var(--ink-900)] border border-white/20 rounded-xl shadow-2xl min-h-[560px]"
      />
    )
  }
  return <BookingWidget />
}

function BookingWidget() {
  const { t, lang, lp } = useLanguage()
  const b = t.booking
  const MONTHS = b.months
  const WEEKDAYS = b.weekdays
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [slots, setSlots] = useState<TimeSlot[]>([])
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false)
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Estado del formulario
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [consentimiento, setConsentimiento] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const {
    currentYear,
    currentMonth,
    currentMonthDays,
    prevMonthDays,
    isPastDay,
    handlePrevMonth,
    handleNextMonth,
    showMonthOf,
  } = useCalendar(selectedDate)

  useEffect(() => {
    showMonthOf(selectedDate)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate])

  // Cargar franjas horarias reales desde el backend cuando cambia la fecha seleccionada
  useEffect(() => {
    const loadSlots = async () => {
      setLoadingSlots(true)
      setErrorMessage(null)
      const year = selectedDate.getFullYear()
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
      const day = String(selectedDate.getDate()).padStart(2, '0')
      const formattedDate = `${year}-${month}-${day}`

      const fetchedSlots = await fetchAvailability(formattedDate)
      setSlots(fetchedSlots)
      setLoadingSlots(false)
    }

    loadSlots()
  }, [selectedDate])

  const activeMonthLabel = `${MONTHS[currentMonth]} ${currentYear}`

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedTime) {
      setErrorMessage(b.selectTimeError)
      return
    }

    setSubmitting(true)
    setErrorMessage(null)

    const year = selectedDate.getFullYear()
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
    const day = String(selectedDate.getDate()).padStart(2, '0')
    const formattedDate = `${year}-${month}-${day}`

    const res = await createBooking({
      nombre,
      telefono,
      email,
      mensaje: mensaje.trim() || undefined,
      idioma: lang,
      consentimiento,
      date: formattedDate,
      time: selectedTime,
    })

    setSubmitting(false)

    if (res.success) {
      trackEvent('generate_lead', { method: 'booking_form', language: lang })
      setSubmitted(true)
    } else {
      // Los mensajes del backend están en español; en inglés mostramos uno genérico.
      setErrorMessage(lang === 'es' ? res.message || b.genericError : b.genericError)
    }
  }

  const resetForm = () => {
    setSubmitted(false)
    setNombre('')
    setTelefono('')
    setEmail('')
    setMensaje('')
    setConsentimiento(false)
    setSelectedTime('')
    setErrorMessage(null)
  }

  const waMsg = b.waMessage(selectedDate.getDate(), MONTHS[selectedDate.getMonth()], selectedTime, nombre)
  // Antes apuntaba a un número de prueba (573000000000) y los clientes no podían confirmar.
  const waLink = buildWaLink(waMsg)

  return (
    <div className="w-full max-w-5xl mx-auto bg-[var(--ink-900)] border border-white/20 rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
      
      {/* LADO IZQUIERDO: CALENDARIO Y HORAS */}
      <div className="w-full md:w-1/2 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <h4 className="text-xl text-white font-bold tracking-tight flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[var(--moss)]" />
            {b.availability}
          </h4>
          <div className="flex gap-2 items-center">
            <button type="button" aria-label={b.prevMonth} onClick={handlePrevMonth} className="text-gray-400 hover:text-white transition-colors p-1">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs tracking-widest uppercase font-bold text-gray-200 py-2 w-32 text-center select-none">
              {activeMonthLabel}
            </span>
            <button type="button" aria-label={b.nextMonth} onClick={handleNextMonth} className="text-gray-400 hover:text-white transition-colors p-1">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Grid Calendario */}
        <div className="grid grid-cols-7 gap-2 text-center mb-8">
          {WEEKDAYS.map((day) => (
            <div key={day} className="text-[10px] text-gray-500 mb-2 tracking-wider font-semibold">
              {day}
            </div>
          ))}

          {prevMonthDays.map((d, index) => (
            <div key={`prev-${index}`} className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 mx-auto text-gray-600 text-sm select-none">
              {d}
            </div>
          ))}

          {currentMonthDays.map((d) => {
            const isSelected =
              selectedDate.getDate() === d &&
              selectedDate.getMonth() === currentMonth &&
              selectedDate.getFullYear() === currentYear
            const disabled = isPastDay(d)
            
            return (
              <button
                type="button"
                key={`day-${d}`}
                disabled={disabled}
                aria-pressed={isSelected}
                aria-label={b.dayLabel(d, MONTHS[currentMonth], currentYear)}
                onClick={() => {
                  if (!disabled) {
                    setSelectedDate(new Date(currentYear, currentMonth, d))
                    setSelectedTime('') // Resetear la hora al cambiar de día
                  }
                }}
                className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 mx-auto text-sm rounded-full cursor-pointer transition-all duration-200 ${
                  disabled
                    ? 'text-gray-600 cursor-not-allowed opacity-50'
                    : isSelected
                      ? 'font-bold bg-[var(--moss)] text-[var(--ink-900)] shadow-lg scale-110'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {d}
              </button>
            )
          })}
        </div>

        {/* Horas disponibles */}
        <div className="border-t border-gray-800 pt-6">
          <h5 className="text-xs text-gray-400 uppercase tracking-widest mb-1 font-semibold">
            {b.availableTimes}
          </h5>
          <p className="text-[11px] text-gray-500 mb-4">{b.timezoneNote}</p>
          {loadingSlots ? (
            <div className="flex items-center gap-2 text-xs text-gray-400 py-4">
              <Loader2 className="w-4 h-4 animate-spin text-[var(--moss)]" />
              <span>{b.loadingSlots}</span>
            </div>
          ) : slots.length === 0 ? (
            <p className="text-xs text-gray-500 py-2">{b.noSlots}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {slots.map((slot) => {
                const isSelected = selectedTime === slot.time
                if (!slot.available) {
                  return (
                    <button
                      key={slot.time}
                      disabled
                      className="px-4 py-2 border border-gray-800 text-gray-600 cursor-not-allowed text-xs line-through rounded-full"
                    >
                      {slot.time}
                    </button>
                  )
                }
                return (
                  <button
                    type="button"
                    key={slot.time}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`px-4 py-2 border text-xs rounded-full transition-all duration-200 ${
                      isSelected
                        ? 'border-white bg-[var(--moss)] text-[var(--ink-900)] font-bold'
                        : 'border-white/20 text-gray-400 hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {slot.time}
                    {(() => {
                      const hint = localTimeHint(toDateString(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()), slot.time, lang)
                      return hint ? <span className="ml-1 opacity-70">({hint} {b.yourTime})</span> : null
                    })()}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* LADO DERECHO: FORMULARIO */}
      <div className="w-full md:w-1/2 p-6 md:p-8 bg-[var(--ink-800)]">
        <h4 className="text-xl text-white font-bold tracking-tight mb-8">
          {b.contactDetails}
        </h4>

        {submitted ? (
          <div className="flex flex-col items-center justify-center text-center h-full pb-10 space-y-6">
            <CheckCircle className="text-[var(--moss)] w-16 h-16" />
            <p className="text-xl text-white font-bold">{b.successTitle}</p>
            <p className="text-sm text-gray-400 max-w-xs">
              {b.successText(selectedDate.getDate(), MONTHS[selectedDate.getMonth()], selectedTime)}
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--moss)] hover:bg-[#86bb5e] text-black font-bold text-sm rounded transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              {b.confirmWhatsapp}
            </a>
            <button onClick={resetForm} className="text-xs text-gray-500 hover:text-white underline mt-4">
              {b.bookAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 flex flex-col">
            {errorMessage && (
              <div role="alert" className="p-3 bg-red-950/80 border border-red-500/50 rounded text-red-200 text-xs">
                {errorMessage}
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="booking-nombre" className="text-xs text-gray-400 font-semibold tracking-wider uppercase">{b.nameLabel}</label>
              <input
                id="booking-nombre"
                required
                type="text"
                autoComplete="name"
                placeholder={b.namePlaceholder}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full bg-[var(--ink-900)] border border-white/20 rounded px-4 py-3 text-white focus:outline-none focus:border-white transition-colors text-sm"
              />
            </div>
            
            <div className="space-y-1">
              <label htmlFor="booking-telefono" className="text-xs text-gray-400 font-semibold tracking-wider uppercase">{b.phoneLabel}</label>
              <input
                id="booking-telefono"
                required
                type="tel"
                autoComplete="tel"
                placeholder={b.phonePlaceholder}
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className="w-full bg-[var(--ink-900)] border border-white/20 rounded px-4 py-3 text-white focus:outline-none focus:border-white transition-colors text-sm"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="booking-email" className="text-xs text-gray-400 font-semibold tracking-wider uppercase">{b.emailLabel}</label>
              <input
                id="booking-email"
                required
                type="email"
                autoComplete="email"
                placeholder={b.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[var(--ink-900)] border border-white/20 rounded px-4 py-3 text-white focus:outline-none focus:border-white transition-colors text-sm"
              />
            </div>
            
            <div className="space-y-1">
              <label htmlFor="booking-mensaje" className="text-xs text-gray-400 font-semibold tracking-wider uppercase">{b.messageLabel}</label>
              <textarea
                id="booking-mensaje"
                rows={3}
                maxLength={1000}
                placeholder={b.messagePlaceholder}
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                className="w-full bg-[var(--ink-900)] border border-white/20 rounded px-4 py-3 text-white focus:outline-none focus:border-white transition-colors text-sm resize-y"
              />
            </div>

            <div className="space-y-1 pt-2">
              <span className="text-xs text-gray-400 font-semibold tracking-wider uppercase">{b.selectedDate}</span>
              <div className="w-full bg-[var(--ink-900)]/50 border border-white/20 rounded px-4 py-3 text-gray-300 text-sm flex justify-between items-center">
                <span>{toDateString(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate())}</span>
                <span className={selectedTime ? 'text-[var(--moss)] font-bold' : 'text-gray-600'}>
                  {selectedTime || b.selectTime}
                </span>
              </div>
            </div>

            <label htmlFor="booking-consent" className="flex items-start gap-3 text-sm text-gray-300 cursor-pointer">
              <input
                id="booking-consent"
                type="checkbox"
                required
                checked={consentimiento}
                onChange={(e) => setConsentimiento(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--moss)]"
              />
              <span>
                {b.consentPrefix}
                <Link to={lp('privacy')} target="_blank" className="underline hover:text-white">{b.consentLink}</Link>.
              </span>
            </label>

            <div className="mt-6 pt-2">
              <button
                type="submit"
                disabled={submitting || !selectedTime}
                className={`w-full py-4 text-sm font-bold flex items-center justify-center gap-2 transition-all rounded-full ${
                  selectedTime && !submitting
                    ? 'bg-[var(--moss)] text-[var(--ink-900)] hover:opacity-90 cursor-pointer shadow-[0_0_15px_rgba(151,208,107,0.3)]' 
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[var(--ink-900)]" />
                    <span>{b.submitting}</span>
                  </>
                ) : (
                  <>
                    {b.submit} <CheckCircle className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

