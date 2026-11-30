'use client'

import React, { useState, useTransition } from 'react'
import { submitLead } from '@/lib/actions/lead'
import { ArrowRight, CheckCircle, Phone, User, FileText, Clock, Check, MessageSquare } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface BookingFormProps {
  initialTab?: string
  initialCarType?: string
  initialPassengers?: string
  className?: string
  heading?: string
  subheading?: string
}

interface SubmittedData {
  name: string
  phone: string
  description: string
  waUrl: string
}

export function BookingForm({ 
  initialTab,
  initialCarType,
  initialPassengers,
  className = '',
  heading,
  subheading
}: BookingFormProps = {}) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]> | undefined>(undefined)
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null)

  // Smart default description if redirected from a specific car or service
  const defaultDesc = initialCarType 
    ? `Looking for ${initialCarType} (${initialPassengers || 'Passenger travel'})`
    : initialPassengers 
    ? `Need cab for ${initialPassengers}`
    : ''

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

    // Build pre-filled WhatsApp message for client desk (919988123444)
    const tripDetails = description || (initialTab ? `Trip Type: ${initialTab}` : 'Cab Booking Inquiry')
    const waText = `*New Booking Inquiry - Apna Car Rental* 🚖\n\n👤 *Customer Name:* ${name}\n📞 *Phone:* ${rawPhone}\n📝 *Trip Details:* ${tripDetails}\n\n_Sent via apnacarrental.in website inquiry form._`
    const waUrl = `https://wa.me/919988123444?text=${encodeURIComponent(waText)}`

    startTransition(async () => {
      try {
        // 1. Submit lead to database / admin panel
        const res = await submitLead({}, formData)
        if (res.error || res.fieldErrors) {
          setError(res.error || 'Please check your input.')
          setFieldErrors(res.fieldErrors)
          return
        }

        // 2. Track analytics event
        trackEvent({ action: 'generate_lead', category: 'lead', form_type: 'quick_booking' })

        // 3. Set success state with pre-filled WhatsApp link
        setSubmittedData({ name, phone: rawPhone, description: tripDetails, waUrl })

        // 4. Automatically open WhatsApp in a new tab so client immediately gets the lead
        if (typeof window !== 'undefined') {
          window.open(waUrl, '_blank')
        }
      } catch (err) {
        console.error('Lead submission error:', err)
        // Even if database has network glitch, forward lead to WhatsApp so client never misses it
        setSubmittedData({ name, phone: rawPhone, description: tripDetails, waUrl })
        if (typeof window !== 'undefined') {
          window.open(waUrl, '_blank')
        }
      }
    })
  }

  if (submittedData) {
    return (
      <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-xl border border-emerald-200 text-center max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-xs">
          <CheckCircle size={36} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Inquiry Received &amp; Sent!</h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed mb-6">
          Thank you, <strong className="text-slate-900">{submittedData.name}</strong>! Your inquiry has been registered in our system and forwarded to our Hyderabad dispatch desk.
        </p>

        {/* WhatsApp Direct Action Button */}
        <div className="mb-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a 
            href={submittedData.waUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold text-sm tracking-wide shadow-md hover:shadow-lg transition-all active:scale-[0.99]"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span>Open WhatsApp Chat Directly</span>
          </a>
          <a 
            href="tel:+919988123444" 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-sm transition-colors"
          >
            <Phone size={15} />
            <span>Call 099881 23444</span>
          </a>
        </div>
        <p className="text-xs text-slate-500">
          Didn&apos;t open automatically? Tap <strong>Open WhatsApp Chat Directly</strong> above to message us with 1-tap.
        </p>
      </div>
    )
  }

  return (
    <div className={`w-full max-w-4xl mx-auto ${className}`}>
      <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-200/90 relative overflow-hidden">
        {/* Accent top gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0A2540] via-[#ECA00A] to-[#0A2540]" />

        {/* Form Header */}
        <div className="mb-6 sm:mb-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-extrabold text-[#0A2540] bg-slate-100 px-3 py-1 rounded-full mb-2">
            <Clock size={12} className="text-[#ECA00A]" />
            <span>Quick Booking &amp; Instant Fare Quote</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {heading || 'Book Your Cab / Get Instant Quote'}
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-xl">
            {subheading || 'Enter your contact details and trip requirements below. We will reach out immediately with vehicle availability and best rates.'}
          </p>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="text-red-700 text-sm p-3.5 bg-red-50 rounded-xl border border-red-200 font-medium">
              {error}
            </div>
          )}

          {/* Honeypot anti-spam */}
          <input type="text" name="_website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
          {initialTab && <input type="hidden" name="tripType" value={initialTab} />}

          {/* Row 1: Name and Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* 1. Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <User size={14} className="text-[#0A2540]" />
                <span>1. Your Name *</span>
              </label>
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FBF9F5] focus:bg-white focus:border-[#0A2540] focus:ring-2 focus:ring-slate-200 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
              {fieldErrors?.name && (
                <span className="text-xs text-red-600 font-medium">{fieldErrors.name[0]}</span>
              )}
            </div>

            {/* 2. Phone Number */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Phone size={14} className="text-[#0A2540]" />
                <span>2. Phone Number / WhatsApp *</span>
              </label>
              <div className="relative">
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. 099881 23444 or 9876543210"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FBF9F5] focus:bg-white focus:border-[#0A2540] focus:ring-2 focus:ring-slate-200 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 font-medium font-mono"
                />
              </div>
              {fieldErrors?.phone && (
                <span className="text-xs text-red-600 font-medium">{fieldErrors.phone[0]}</span>
              )}
            </div>
          </div>

          {/* Row 2: Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <FileText size={14} className="text-[#0A2540]" />
              <span>3. Description (No. of passengers and where you want to go) *</span>
            </label>
            <div className="relative">
              <textarea
                id="description"
                name="description"
                required
                rows={3}
                defaultValue={defaultDesc}
                placeholder="e.g. 4 passengers travelling to Srisailam on Saturday morning, returning Sunday evening. Need Dzire or Ertiga."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FBF9F5] focus:bg-white focus:border-[#0A2540] focus:ring-2 focus:ring-slate-200 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 font-medium resize-y leading-relaxed"
              />
            </div>
            <span className="text-[11px] text-slate-500 font-medium">
              💡 Please include no. of passengers, pickup location, destination, and travel dates/times.
            </span>
            {fieldErrors?.message && (
              <span className="text-xs text-red-600 font-medium">{fieldErrors.message[0]}</span>
            )}
          </div>

          {/* Row 3: Submit Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="w-full py-4 px-8 rounded-xl bg-[#ECA00A] hover:bg-[#d89006] text-[#0F172A] font-black text-base tracking-wide flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-[0.99] cursor-pointer disabled:opacity-70"
            >
              <span>{isPending ? 'Sending Inquiry & Connecting WhatsApp...' : 'Check Availability & Get Fare Quote'}</span>
              <ArrowRight size={18} />
            </button>
            <div className="flex items-center justify-center gap-1.5 mt-2 text-xs font-semibold text-emerald-700">
              <MessageSquare size={13} className="text-[#25D366]" />
              <span>Logs in Admin Leads &amp; Connects Directly to Client WhatsApp (099881 23444)</span>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs text-slate-500 font-semibold">
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <Check size={14} className="text-emerald-600 stroke-[3]" />
              Zero Cancellation Fee
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <Check size={14} className="text-emerald-600 stroke-[3]" />
              Verified Professional Chauffeur
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <Check size={14} className="text-emerald-600 stroke-[3]" />
              24/7 Instant Confirmation
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}
