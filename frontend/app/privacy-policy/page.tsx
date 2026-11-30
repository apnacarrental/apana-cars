import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ShieldCheck, Lock, Eye, FileText, Phone, Mail, MapPin } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function generateMetadata(): Promise<Metadata> {
  return await buildMetadata({
    fallbackTitle: 'Privacy Policy | Apna Car Rental Hyderabad',
    fallbackDescription: 'Read our transparent privacy policy. Learn how Apna Car Rental protects customer data, booking information, and ensures complete passenger privacy.',
    path: '/privacy-policy',
  })
}

export default function PrivacyPolicyPage() {
  const lastUpdated = 'November 30, 2026'

  return (
    <>
      <Header />
      <main className="bg-[var(--paper-subtle)] min-h-screen pt-[140px] pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Header */}
          <div className="mb-10 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>Customer Privacy &amp; Data Protection</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
              Privacy Policy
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
                <span>Introduction</span>
              </h2>
              <p>
                At <strong>Apna Car Rental</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), operating via{' '}
                <Link href="/" className="text-[#0A2540] font-semibold underline underline-offset-2">
                  apnacarrental.in
                </Link>
                , we are deeply committed to safeguarding the privacy and security of our passengers, website visitors, and corporate clients across Hyderabad and Telangana. This Privacy Policy details the types of information we collect, how it is used, and the steps we take to protect your personal details.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">2</span>
                <span>Information We Collect</span>
              </h2>
              <p className="mb-3">
                To provide safe, punctual chauffeur-driven cab bookings and instant fare estimates, we collect necessary contact and travel information when you fill out forms, contact our dispatch desk, or message us on WhatsApp:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>
                  <strong className="text-slate-800">Contact Details:</strong> Your full name, telephone / mobile number, WhatsApp contact number, and email address (if provided).
                </li>
                <li>
                  <strong className="text-slate-800">Trip &amp; Itinerary Data:</strong> Pickup address/landmark, drop destination city, date and preferred pickup time, passenger count, luggage requirements, and vehicle preference (Sedan, Ertiga, Innova Crysta, Urbania).
                </li>
                <li>
                  <strong className="text-slate-800">Technical Device Data:</strong> Standard server logs, IP addresses, browser type, and anonymous usage cookies collected to prevent fraudulent spam inquiries and monitor website performance.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">3</span>
                <span>How We Use Your Information</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>To allocate an appropriate vehicle and verified chauffeur for your scheduled travel.</li>
                <li>To send trip confirmations, driver contact information, car registration numbers, and live fare quotes via WhatsApp, SMS, or phone.</li>
                <li>To coordinate punctual airport pickups with flight delay tracking at Rajiv Gandhi International Airport (RGIA).</li>
                <li>To process billing invoices and address customer feedback or support queries.</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">4</span>
                <span>No Third-Party Data Selling</span>
              </h2>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm font-medium">
                <p>
                  <strong>Our Privacy Guarantee:</strong> We <strong>never</strong> sell, rent, monetize, or trade your personal contact details or travel histories to third-party advertising companies, telemarketers, or external data brokers.
                </p>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Information is strictly shared with assigned professional chauffeurs only to the extent necessary to arrive at your pickup location and complete your trip.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">5</span>
                <span>Data Security</span>
              </h2>
              <p>
                We employ standard SSL encryption across <code>apnacarrental.in</code> and enforce strict role-based access controls on our dispatch database to protect customer records against unauthorized access, alteration, or disclosure.
              </p>
            </div>

            {/* Section 6 */}
            <div className="pt-6 border-t border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">6</span>
                <span>Contact Our Privacy Desk</span>
              </h2>
              <p className="mb-4">
                If you have questions regarding this Privacy Policy or wish to request data deletion, contact our Hyderabad operations team:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <a href="tel:+919988123444" className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors">
                  <Phone size={14} className="text-[#0A2540]" />
                  <span>Call: 099881 23444</span>
                </a>
                <a href="mailto:hello@apnacarrental.com" className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors">
                  <Mail size={14} className="text-[#0A2540]" />
                  <span>Email: hello@apnacarrental.com</span>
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
