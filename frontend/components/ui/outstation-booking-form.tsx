'use client'

import React, { useState, useTransition } from 'react'
import { submitLead } from '@/lib/actions/lead'
import { ArrowRight, CheckCircle, ShieldCheck, Phone, User, MessageSquare } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface OutstationBookingFormProps {
  destinations?: string[]
  defaultDestination?: string
  pageSource?: string
}

interface SubmittedData {
  name: string
  phone: string
  description: string
  waUrl: string
}

export function OutstationBookingForm({
  defaultDestination = 'Vijayawada'
}: OutstationBookingFormProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]> | undefined>(undefined)
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setFieldErrors(undefined)

    const form = e.currentTarget
    const formData = new FormData(form)

    const name = (formData.get('name') as string || '').trim()
    const rawPhone = (formData.get('phone') as string || '').trim()
    const description = (formData.get('description') as string || '').trim()

    // Validation
    const cleanPhone = rawPhone.replace(/[\s\-\(\)]/g, '')
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!name || name.length < 2) {
      setError('Please enter your full name (at least 2 characters).')
      return
    }

    const tripDetails = description || `Outstation Cab Inquiry to ${defaultDestination}`
    const waText = `*New Outstation Cab Inquiry - Apna Car Rental* 🚖\n\n👤 *Customer Name:* ${name}\n📞 *Phone:* ${rawPhone}\n🛣️ *Trip Details:* ${tripDetails}\n\n_Sent via apnacarrental.in outstation booking form._`
    const waUrl = `https://wa.me/919988123444?text=${encodeURIComponent(waText)}`

    startTransition(async () => {
      try {
        const res = await submitLead({}, formData)
        if (res.error || res.fieldErrors) {
          setError(res.error || 'Please check your input.')
          setFieldErrors(res.fieldErrors)
          return
        }

        trackEvent({ action: 'generate_lead', category: 'lead', form_type: 'outstation_unique_booking' })
        setSubmittedData({ name, phone: rawPhone, description: tripDetails, waUrl })

        if (typeof window !== 'undefined') {
          window.open(waUrl, '_blank')
        }
      } catch (err) {
        console.error('Lead error:', err)
        setSubmittedData({ name, phone: rawPhone, description: tripDetails, waUrl })
        if (typeof window !== 'undefined') {
          window.open(waUrl, '_blank')
        }
      }
    })
  }

  if (submittedData) {
    return (
      <div 
        id="book"
        className="mx-auto max-w-3xl rounded-2xl border border-emerald-200 bg-white p-8 sm:p-10 text-center shadow-xl animate-in fade-in zoom-in-95 duration-200"
        style={{ scrollMarginTop: '100px' }}
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle size={36} />
        </div>
        <h3 className="mb-2 text-2xl font-serif font-medium text-neutral-900">
          Outstation Trip Inquiry Registered!
        </h3>
        <p className="mx-auto mb-6 max-w-md text-sm text-[var(--soft)] leading-relaxed">
          Thank you, <strong className="text-neutral-900">{submittedData.name}</strong>. Your itinerary has been registered in our system and forwarded to our Hyderabad travel desk.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
          <a
            href={submittedData.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-bold uppercase tracking-wider text-white hover:bg-[#20ba59] transition-colors shadow-md text-xs"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span>Open WhatsApp Chat Directly</span>
          </a>
          <a
            href="tel:+919988123444"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 font-bold uppercase tracking-wider text-white hover:bg-black transition-colors text-xs border border-slate-800"
            style={{ color: '#ffffff', backgroundColor: '#0f172a' }}
            title="Call Apna Car Rental at 099881 23444"
          >
            <Phone size={14} style={{ color: '#fbbf24' }} />
            <span style={{ color: '#ffffff' }}>Call 099881 23444</span>
          </a>
        </div>
      </div>
    )
  }

  return (
    <div 
      id="book"
      className="mx-auto max-w-5xl rounded-2xl border border-[var(--line)] bg-white p-8 shadow-xl lg:p-12"
      style={{ scrollMarginTop: '100px' }}
    >
      <div className="mb-8 border-b border-[var(--line)] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Instant Quotation System</p>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-neutral-900 m-0">
            Book your outstation <em>journey.</em>
          </h2>
        </div>
        <p className="text-xs text-[var(--soft)] max-w-xs m-0">
          Direct inquiry to our 24/7 central desk. All leads registered in our verified dispatch panel.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Hidden Honeypot */}
        <input type="text" name="_website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Full Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="outstation-name" className="text-xs font-bold uppercase tracking-wider text-neutral-800 flex items-center gap-1.5">
              <User size={14} className="text-neutral-600" />
              <span>1. Full Name *</span>
            </label>
            <input
              id="outstation-name"
              type="text"
              name="name"
              required
              placeholder="e.g. Ramesh Kumar"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm outline-none transition-colors focus:border-neutral-900 focus:bg-white"
            />
            {fieldErrors?.name && (
              <span className="text-[11px] text-red-600">{fieldErrors.name[0]}</span>
            )}
          </div>

          {/* 2. Phone / WhatsApp */}
          <div className="flex flex-col gap-2">
            <label htmlFor="outstation-phone" className="text-xs font-bold uppercase tracking-wider text-neutral-800 flex items-center gap-1.5">
              <Phone size={14} className="text-neutral-600" />
              <span>2. Mobile / WhatsApp *</span>
            </label>
            <input
              id="outstation-phone"
              type="tel"
              name="phone"
              required
              placeholder="e.g. 099881 23444 or 9876543210"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm outline-none transition-colors focus:border-neutral-900 focus:bg-white font-mono"
            />
            {fieldErrors?.phone && (
              <span className="text-[11px] text-red-600">{fieldErrors.phone[0]}</span>
            )}
          </div>
        </div>

        {/* 3. Description */}
        <div className="flex flex-col gap-2">
          <label htmlFor="outstation-desc" className="text-xs font-bold uppercase tracking-wider text-neutral-800 flex items-center gap-1.5">
            <span>3. Description (No. of passengers and where you want to go) *</span>
          </label>
          <textarea
            id="outstation-desc"
            name="description"
            required
            rows={3}
            defaultValue={defaultDestination ? `Need cab to ${defaultDestination}` : ''}
            placeholder="e.g. 5 passengers travelling to Srisailam / Vijayawada this Saturday, 2-day round trip. Need Ertiga or Crysta."
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm outline-none transition-colors focus:border-neutral-900 focus:bg-white leading-relaxed"
          />
          <p className="text-[11px] text-neutral-500">Mention passenger count, destination city, travel dates, or any special car requests.</p>
        </div>

        {/* Form Action Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[var(--line)]">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span>Guaranteed privacy &bull; WhatsApp direct forward &bull; Fast callback</span>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-200 hover:bg-black hover:gap-3 disabled:opacity-50 cursor-pointer"
            style={{ color: '#ffffff', background: '#111111' }}
          >
            <span style={{ color: '#ffffff' }}>{isPending ? 'Registering & Connecting...' : 'Request Instant Quote'}</span>
            <ArrowRight size={15} className="text-white" />
          </button>
        </div>
      </form>
    </div>
  )
}
