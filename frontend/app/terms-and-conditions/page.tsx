import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { FileText, CheckCircle2, AlertCircle, Phone, Mail, ShieldAlert } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function generateMetadata(): Promise<Metadata> {
  return await buildMetadata({
    fallbackTitle: 'Terms & Conditions | Apna Car Rental Hyderabad',
    fallbackDescription: 'Read the official booking terms and conditions for Apna Car Rental in Hyderabad. Clear, transparent guidelines for local, airport, and outstation taxi services.',
    path: '/terms-and-conditions',
  })
}

export default function TermsAndConditionsPage() {
  const lastUpdated = 'November 30, 2026'

  return (
    <>
      <Header />
      <main className="bg-[var(--paper-subtle)] min-h-screen pt-[140px] pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Header */}
          <div className="mb-10 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 border border-slate-300">
              <FileText size={14} className="text-[#0A2540]" />
              <span>Service Agreement &amp; Rental Terms</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Last Updated: {lastUpdated} &bull; Apna Car Rental Hyderabad
            </p>
          </div>

          {/* Content Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
            
            {/* Section 1 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">1</span>
                <span>Booking &amp; Reservation Policy</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>
                  All trip bookings placed through <code>apnacarrental.in</code>, WhatsApp, or telephonic conversation are confirmed subject to vehicle and chauffeur availability.
                </li>
                <li>
                  Chauffeur contact details, vehicle registration numbers, and exact pickup timings will be shared with the customer via WhatsApp/SMS prior to the trip departure.
                </li>
                <li>
                  Customers are requested to ensure their mobile numbers are reachable at the time of pickup to avoid delays.
                </li>
              </ul>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">2</span>
                <span>Tariffs, Fare Structure &amp; Inclusions</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>
                  <strong className="text-slate-800">Local &amp; Hourly Rentals:</strong> Packages include designated base kilometers and hours (e.g. 8 Hours / 80 Kms). Any excess kilometers or additional hours will be billed at the standard rate specified in your booking quotation.
                </li>
                <li>
                  <strong className="text-slate-800">Toll, Parking &amp; State Permits:</strong> Toll booth charges, airport/mall parking fees, and interstate border entry taxes (for journeys outside Telangana) are payable as per actuals unless explicitly booked under an all-inclusive package.
                </li>
                <li>
                  <strong className="text-slate-800">Night Driver Allowance:</strong> For trips operating between 10:00 PM and 6:00 AM, a standard nominal night chauffeur allowance applies.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">3</span>
                <span>Passenger Safety &amp; Vehicle Code</span>
              </h2>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2">
                <p>
                  <strong>Cleanliness &amp; Substance Prohibition:</strong> In accordance with safety regulations, smoking, consumption of illicit substances, or alcohol is strictly prohibited inside the cabs.
                </p>
                <p>
                  <strong>Seating &amp; Luggage Limit:</strong> Passengers must adhere to the legal vehicle seating capacities (Dzire: 4 passengers; Ertiga: 6 passengers; Innova Crysta: 6-7 passengers; Urbania: 12-16 passengers). Chauffeurs reserve the right to decline overloaded luggage that compromises travel safety.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">4</span>
                <span>Punctuality &amp; Unforeseen Delays</span>
              </h2>
              <p>
                We take pride in our 24/7 on-time dispatch record. However, Apna Car Rental cannot be held financially liable for unavoidable transit delays resulting from extreme traffic gridlocks, severe monsoon weather, highway road diversions, or natural calamities. In the rare event of a mechanical breakdown, our central dispatch will mobilize an immediate replacement cab.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">5</span>
                <span>Cancellation &amp; Refund Policy</span>
              </h2>
              <p>
                Cancellations and booking modifications are governed by our dedicated{' '}
                <Link href="/cancellation-policy" className="text-[#0A2540] font-bold underline underline-offset-2">
                  Cancellation Policy
                </Link>
                , featuring <strong>100% Full Refund</strong> when cancelled 1 week prior to travel, and <strong>50% Refund</strong> up to 24 hours before pickup.
              </p>
            </div>

            {/* Section 6 */}
            <div className="pt-6 border-t border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">6</span>
                <span>Jurisdiction</span>
              </h2>
              <p className="text-slate-600 mb-4">
                Any legal disputes or claims arising in connection with services provided by Apna Car Rental shall be governed under the exclusive jurisdiction of the competent courts in Hyderabad, Telangana, India.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                <a href="tel:+919988123444" className="flex items-center gap-1.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 hover:bg-slate-100">
                  <Phone size={14} className="text-[#0A2540]" />
                  <span>Helpline: 099881 23444</span>
                </a>
                <a href="mailto:hello@apnacarrental.com" className="flex items-center gap-1.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 hover:bg-slate-100">
                  <Mail size={14} className="text-[#0A2540]" />
                  <span>Support: hello@apnacarrental.com</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
