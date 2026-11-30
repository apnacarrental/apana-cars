'use client'

import React from 'react'
import { MapPin, Navigation, Phone, ExternalLink } from 'lucide-react'

interface GoogleMapEmbedProps {
  className?: string
  height?: string
  showCard?: boolean
  title?: string
  subtitle?: string
}

export const APNA_MAP_DIRECTIONS_URL = 
  'https://www.google.com/maps/dir//Apna+Car+Rental,+Flat+no.403,+4th+Floor,+saraswathi+kunj,+opp.+Krishna+Kunj+Gardens,+Vimana+Puri,+Quthbullapur,+Hyderabad,+Telangana+500055/@17.8247606,78.5441017,9.79z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bcb9175a3d05953:0xdac588728fba249e!2m2!1d78.4599242!2d17.5071216?entry=ttu'

export const APNA_MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.158145115291!2d78.45734927595782!3d17.50712158339893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9175a3d05953%3A0xdac588728fba249e!2sApna%20Car%20Rental!5e0!3m2!1sen!2sin!4v1717000000000!5m2!1sen!2sin'

export function GoogleMapEmbed({
  className = '',
  height = '420px',
  showCard = true,
  title = 'Visit Apna Car Rental Office & Dispatch Hub',
  subtitle = 'Flat no.403, 4th Floor, Saraswathi Kunj, Opp. Krishna Kunj Gardens, Vimana Puri, Quthbullapur, Hyderabad, Telangana 500055'
}: GoogleMapEmbedProps) {
  return (
    <div className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md ${className}`}>
      {showCard && (
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0A2540] bg-slate-100 px-2.5 py-0.5 rounded-full">
              <MapPin size={12} className="text-[#ECA00A]" />
              <span>Verified Google Maps Location</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={APNA_MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#123659] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <Navigation size={14} className="text-[#ECA00A]" />
              <span>Get Directions</span>
              <ExternalLink size={12} className="opacity-70" />
            </a>
            <a
              href="tel:+919988123444"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
            >
              <Phone size={14} className="text-[#0A2540]" />
              <span>099881 23444</span>
            </a>
          </div>
        </div>
      )}

      {/* Google Maps iFrame */}
      <div className="relative w-full bg-slate-100 overflow-hidden" style={{ height }}>
        <iframe
          title="Apna Car Rental Hyderabad Office Location"
          src={APNA_MAP_EMBED_SRC}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      </div>
    </div>
  )
}
