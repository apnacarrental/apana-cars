import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CheckCircle2, Clock, Phone, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function generateMetadata(): Promise<Metadata> {
  return await buildMetadata({
    fallbackTitle: 'Cancellation Policy & Fees | Apna Car Rental Hyderabad',
    fallbackDescription: 'Transparent cancellation policy at Apna Car Rental. Zero cancellation fee before 1 day (24 hours). Easy refunds and flexible travel rescheduling.',
    path: '/cancellation-policy',
  })
}

export default function CancellationPolicyPage() {
  const lastUpdated = 'November 30, 2026'

  return (
    <>
      <Header />
      <main className="bg-[var(--paper-subtle)] min-h-screen pt-[140px] pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Header */}
          <div className="mb-10 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
              <CheckCircle2 size={14} className="text-emerald-600" />
              <span>Customer-Friendly Cancellation Terms</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
              Cancellation &amp; Refund Policy
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Last Updated: {lastUpdated} &bull; Apna Car Rental Hyderabad
            </p>
          </div>

          {/* Highlight Banner: Zero Cancellation Fee */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-6 sm:p-8 shadow-lg mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-200 block mb-1">
                Risk-Free Booking Guarantee
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Zero Cancellation Fee (Before 1 Day)
              </h2>
              <p className="text-sm text-emerald-100 mt-1 max-w-xl">
                Cancel your cab booking 24 hours or more before scheduled pickup with absolutely no penalties.
              </p>
            </div>
            <a
              href="https://wa.me/919988123444?text=Hi%20Apna%20Cars,%20I%20would%20like%20to%20manage%20my%20booking."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-xs uppercase tracking-wider shrink-0 transition-colors shadow-sm"
            >
              <span>Manage on WhatsApp</span>
            </a>
          </div>

          {/* Content Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
            
            {/* Timeline Table */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock size={20} className="text-[#0A2540]" />
                <span>Cancellation Fee Schedule</span>
              </h3>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                      <th className="p-3.5 sm:p-4">Cancellation Notice Window</th>
                      <th className="p-3.5 sm:p-4">Cancellation Fee</th>
                      <th className="p-3.5 sm:p-4">Refund Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    <tr className="bg-emerald-50/50">
                      <td className="p-3.5 sm:p-4 font-bold text-emerald-900">
                        24+ Hours Before Pickup (Before 1 Day)
                      </td>
                      <td className="p-3.5 sm:p-4 text-emerald-700 font-bold">
                        ₹0 (Zero Cancellation Fee)
                      </td>
                      <td className="p-3.5 sm:p-4 text-emerald-800 font-bold">
                        100% Full Refund
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 sm:p-4">
                        6 to 24 Hours Before Pickup
                      </td>
                      <td className="p-3.5 sm:p-4 text-slate-800">
                        Free Rescheduling OR 10% Base Holding Fee
                      </td>
                      <td className="p-3.5 sm:p-4 text-slate-800">
                        90% Refund
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 sm:p-4">
                        Less than 6 Hours Before Pickup
                      </td>
                      <td className="p-3.5 sm:p-4 text-amber-900">
                        Minimum Chauffeur Mobilization Fee
                      </td>
                      <td className="p-3.5 sm:p-4 text-slate-600">
                        Balance Refunded
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 sm:p-4">
                        Driver At Pickup Location / Customer No-Show
                      </td>
                      <td className="p-3.5 sm:p-4 text-red-700">
                        Base Fare + Minimum Allowance
                      </td>
                      <td className="p-3.5 sm:p-4 text-slate-500">
                        Non-refundable
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Flexible Rescheduling */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <RefreshCw size={20} className="text-[#0A2540]" />
                <span>Free Rescheduling &amp; Date Changes</span>
              </h3>
              <p>
                Plans changed? You don&apos;t need to cancel. We allow <strong>100% free date and time modifications</strong> if informed at least 12 hours prior to scheduled departure, subject to vehicle category availability.
              </p>
            </div>

            {/* Refund Processing */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-[#0A2540] flex items-center justify-center text-xs font-black">₹</span>
                <span>Refund Processing Timeline</span>
              </h3>
              <p className="mb-2">
                All eligible refunds are initiated immediately upon cancellation approval:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs sm:text-sm">
                <li><strong>UPI / Google Pay / PhonePe:</strong> Credited within 24–48 hours.</li>
                <li><strong>Net Banking / Debit / Credit Cards:</strong> 3 to 5 business days, subject to your issuing bank&apos;s settlement schedule.</li>
              </ul>
            </div>

            {/* How to Cancel */}
            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                How to Cancel or Modify Your Cab
              </h3>
              <p className="mb-4">
                To cancel or update your booking, please reach out to our 24/7 Hyderabad dispatch desk with your phone number or customer name:
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="tel:+919988123444"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-black transition-colors"
                >
                  <Phone size={14} className="text-amber-400" />
                  <span>Call 099881 23444</span>
                </a>
                <a
                  href="https://wa.me/919988123444?text=Hi%20Apna%20Cars,%20I%20would%20like%20to%20cancel%20or%20reschedule%20my%20cab%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#20ba59] transition-colors"
                >
                  <span>Chat on WhatsApp (099881 23444)</span>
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
