'use client'

import React, { useState, useTransition } from 'react'
import { submitLead } from '@/lib/actions/lead'
import { ArrowRight, CheckCircle2, User, Phone, FileText, MessageSquare } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

export function InquiryForm({
  title = 'Direct Booking Inquiry',
  subtitle = 'Share your travel plan with our Hyderabad central dispatch team.',
  preselectedService = '',
  preselectedCar = ''
}: {
  title?: string,
  subtitle?: string,
  locations?: { id: string, name: string }[],
  services?: { id: string, title: string }[],
  cars?: { id: string, name: string }[],
  preselectedService?: string,
  preselectedCar?: string
}) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]> | undefined>(undefined)
  const [submittedData, setSubmittedData] = useState<{ name: string, phone: string, waUrl: string } | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setFieldErrors(undefined)

    const form = e.currentTarget
    const formData = new FormData(form)

    const name = (formData.get('name') as string || '').trim()
    const rawPhone = (formData.get('phone') as string || '').trim()
    const description = (formData.get('description') as string || '').trim()

    const cleanPhone = rawPhone.replace(/[\s\-\(\)]/g, '')
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!name || name.length < 2) {
      setError('Please enter your full name (at least 2 characters).')
      return
    }

    const waText = `*New Booking Inquiry - Apna Car Rental* 🚖\n\n👤 *Customer Name:* ${name}\n📞 *Phone:* ${rawPhone}\n📝 *Trip Details:* ${description}\n\n_Sent via apnacarrental.in website inquiry._`
    const waUrl = `https://wa.me/919988123444?text=${encodeURIComponent(waText)}`

    startTransition(async () => {
      try {
        const res = await submitLead({}, formData)
        if (res.error || res.fieldErrors) {
          setError(res.error || 'Please check your input.')
          setFieldErrors(res.fieldErrors)
          return
        }

        trackEvent({ action: 'generate_lead', category: 'lead', form_type: 'inquiry' })
        setSubmittedData({ name, phone: rawPhone, waUrl })

        if (typeof window !== 'undefined') {
          window.open(waUrl, '_blank')
        }
      } catch (err) {
        console.error('Lead error:', err)
        setSubmittedData({ name, phone: rawPhone, waUrl })
        if (typeof window !== 'undefined') {
          window.open(waUrl, '_blank')
        }
      }
    })
  }

  if (submittedData) {
    return (
      <div className="bg-emerald-50 text-emerald-900 p-8 rounded-2xl border border-emerald-200 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
        <CheckCircle2 size={44} className="text-emerald-600" />
        <h3 className="text-xl font-bold tracking-tight">Inquiry Received &amp; Sent!</h3>
        <p className="text-xs sm:text-sm text-emerald-800 max-w-sm">
          Thank you, <strong className="text-slate-900">{submittedData.name}</strong>. Your inquiry has been logged in our system and forwarded to our dispatch desk.
        </p>

        <a 
          href={submittedData.waUrl}
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold text-xs tracking-wide shadow-md transition-all"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
          <span>Open WhatsApp Chat Directly</span>
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-[var(--line)] space-y-5">
      <div>
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-800 p-3.5 rounded-xl text-xs border border-red-200 font-medium">
          {error}
        </div>
      )}

      {/* Honeypot */}
      <input type="text" name="_website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
      {preselectedService && <input type="hidden" name="service" value={preselectedService} />}
      {preselectedCar && <input type="hidden" name="vehicle" value={preselectedCar} />}

      <div className="space-y-4">
        {/* 1. Name */}
        <div>
          <label htmlFor="inquiry-name" className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-1.5 flex items-center gap-1.5">
            <User size={13} className="text-[#0A2540]" />
            <span>1. Full Name *</span>
          </label>
          <input 
            type="text" 
            name="name" 
            id="inquiry-name" 
            required 
            placeholder="Your name"
            className="block w-full rounded-xl border border-[var(--line)] bg-[var(--paper-subtle)] px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:bg-white focus:border-[#0A2540] focus:outline-none transition-colors" 
          />
          {fieldErrors?.name && <p className="mt-1 text-xs text-red-600">{fieldErrors.name[0]}</p>}
        </div>

        {/* 2. Phone Number */}
        <div>
          <label htmlFor="inquiry-phone" className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-1.5 flex items-center gap-1.5">
            <Phone size={13} className="text-[#0A2540]" />
            <span>2. Mobile / WhatsApp Number *</span>
          </label>
          <input 
            type="tel" 
            name="phone" 
            id="inquiry-phone" 
            placeholder="099881 23444 or 9876543210" 
            required 
            className="block w-full rounded-xl border border-[var(--line)] bg-[var(--paper-subtle)] px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:bg-white focus:border-[#0A2540] focus:outline-none transition-colors font-mono" 
          />
          {fieldErrors?.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone[0]}</p>}
        </div>

        {/* 3. Description */}
        <div>
          <label htmlFor="inquiry-desc" className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-1.5 flex items-center gap-1.5">
            <FileText size={13} className="text-[#0A2540]" />
            <span>3. Description (No. of passengers and where you want to go) *</span>
          </label>
          <textarea 
            name="description" 
            id="inquiry-desc" 
            rows={3} 
            required 
            placeholder="e.g. 6 passengers travelling to Vijayawada / Need Innova Crysta for full day city tour" 
            className="block w-full rounded-xl border border-[var(--line)] bg-[var(--paper-subtle)] px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:bg-white focus:border-[#0A2540] focus:outline-none transition-colors leading-relaxed"
          />
          <p className="text-[11px] text-slate-400 mt-1">Include number of passengers, pickup &amp; drop destination, and dates.</p>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isPending} 
        className="w-full flex items-center justify-center gap-2 bg-[#ECA00A] hover:bg-[#d89006] text-[#0F172A] py-3.5 px-5 rounded-xl font-black text-sm tracking-wide transition-all shadow-md active:scale-98 disabled:opacity-50 cursor-pointer"
      >
        <span>{isPending ? 'Sending Request & Connecting WhatsApp...' : 'Get Instant Quote'}</span>
        <ArrowRight size={16} />
      </button>
    </form>
  )
}
