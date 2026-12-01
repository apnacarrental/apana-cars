import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Phone,
  Clock,
  Star,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Car,
  ArrowRight,
  MessageCircle,
  HelpCircle,
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Cabs in Hyderabad | 24x7 Taxi from ₹1,199 — Apna Car Rental',
  description:
    'Book trusted cabs in Hyderabad with Apna Car Rental. Airport cabs ₹1,199, local, outstation & one-way trips. 4.9★ rated, 1,610 reviews. Call 099881 23444.',
  alternates: {
    canonical: 'https://www.apnacarrental.in/cabs-in-hyderabad',
  },
  openGraph: {
    title: 'Cabs in Hyderabad | 24x7 Taxi from ₹1,199 — Apna Car Rental',
    description:
      'Book trusted cabs in Hyderabad with Apna Car Rental. Airport cabs ₹1,199, local, outstation & one-way trips. 4.9★ rated, 1,610 reviews. Call 099881 23444.',
    url: 'https://www.apnacarrental.in/cabs-in-hyderabad',
    siteName: 'Apna Car Rental',
    locale: 'en_IN',
    type: 'website',
  },
}

const SERVICES_LIST = [
  {
    service: 'Local cabs in Hyderabad',
    bestFor:
      'City rides, shopping, office work, hospital and family visits across Hyderabad and Secunderabad',
    href: '/hourly-cabs',
  },
  {
    service: 'Airport cabs — ₹1,199 fixed',
    bestFor:
      'Pickups and drops for Rajiv Gandhi International Airport, Shamshabad, at any hour',
    href: '/airport-cabs',
  },
  {
    service: 'Outstation cabs',
    bestFor:
      'Full-day and multi-day trips from Hyderabad with an experienced highway driver',
    href: '/outstation-cabs',
  },
  {
    service: 'One-way cabs',
    bestFor:
      'Pay only for the one-way trip — Vijayawada, Tirupati, Srisailam and other routes',
    href: '/outstation-cabs',
  },
  {
    service: 'Hourly packages',
    bestFor:
      'Multiple stops in one booking — meetings, errands, city tours and events',
    href: '/hourly-cabs',
  },
  {
    service: 'Wedding cabs',
    bestFor:
      'Decorated and premium cars for the wedding family and guests, on your schedule',
    href: '/contact',
  },
  {
    service: 'Corporate cabs',
    bestFor:
      'Regular office travel, guest pickups and employee trips with proper billing support — ask on call',
    href: '/contact',
  },
  {
    service: 'Tempo Traveller & Urbania',
    bestFor:
      'Group travel, family functions, temple trips and tours for larger groups',
    href: '/force-urbania-rent-in-hyderabad',
  },
]

const POPULAR_ROUTES = [
  {
    route: 'Hyderabad Airport cab',
    price: '₹1,199',
    details: 'Fixed price for airport services — pickup or drop',
    href: '/airport-cabs',
  },
  {
    route: 'Hyderabad to Vijayawada',
    price: '₹5,499',
    details: 'Sedan, one-way',
    href: '/outstation-cabs',
  },
  {
    route: 'Hyderabad to Tirupati',
    price: '₹10,999',
    details: 'Sedan, one-way',
    href: '/outstation-cabs',
  },
  {
    route: 'Hyderabad to Srisailam',
    price: '₹6,800',
    details: 'As listed in our Google products — confirm car type on call',
    href: '/srisailam-cabs',
  },
]

const FLEET_RATES = [
  { car: 'Maruti Baleno', goodFor: 'City rides, 3–4 people', rate: '₹12/km' },
  { car: 'Swift Dzire', goodFor: 'City + outstation, 3–4 people', rate: '₹13/km' },
  { car: 'Toyota Innova Crysta', goodFor: 'Family trips, 6–7 people, extra comfort', rate: '₹20/km' },
  { car: 'Toyota Hycross', goodFor: 'Premium family and corporate travel', rate: '₹25/km' },
  { car: 'Tempo Traveller', goodFor: 'Group trips and functions', rate: '₹26/km' },
  { car: 'Luxury Urbania — 12 Seater', goodFor: 'Large groups, weddings and tours', rate: '₹38/km' },
]

const AREAS_COVERED = [
  'Miyapur',
  'Manikonda',
  'Vanasthalipuram',
  'Abids',
  'Uppal',
  'Nallagandla',
  'Ameerpet',
  'Nizampet',
  'Shaikpet',
  'Gachibowli',
  'Kowkoor',
  'Kukatpally',
  'Mehdipatnam',
  'Banjara Hills',
  'Jubilee Hills',
  'Shamshabad',
  'Dammaiguda',
  'Ramachandrapuram (BHEL Township)',
]

const FAQS = [
  {
    q: 'How much does a cab cost in Hyderabad?',
    a: 'It depends on the car and distance. Our airport cab is a fixed ₹1,199. For local and hourly trips, call 099881 23444 with your pickup and drop points and we will confirm the full price before you book.',
  },
  {
    q: 'How much is a cab from Hyderabad airport to the city?',
    a: 'Airport services are ₹1,199 fixed with Apna Car Rental. Book before you land and your driver will be ready when you arrive at Rajiv Gandhi International Airport.',
  },
  {
    q: 'Do you provide cabs at night and early in the morning?',
    a: 'Yes. We are open 24 hours, all 7 days, including early-morning airport drops and late-night pickups.',
  },
  {
    q: 'Can I book a cab from Delhi, Mumbai or Bengaluru before coming to Hyderabad?',
    a: 'Yes, that is very common. Call 099881 23444, confirm your flight time, pickup and drop, and your cab will be planned before you land.',
  },
  {
    q: 'What is the price for Hyderabad to Vijayawada by cab?',
    a: '₹5,499 for a sedan, one-way. For larger cars or a return trip, call us for the exact price.',
  },
  {
    q: 'What is the price for Hyderabad to Tirupati by cab?',
    a: '₹10,999 for a sedan, one-way. We can also plan your return and local travel in Tirupati — ask when you call.',
  },
  {
    q: 'Do you offer one-way cabs, or do I have to book a return trip?',
    a: 'We offer one-way cabs on popular routes including Vijayawada, Tirupati and Srisailam, so you pay only for the direction you travel.',
  },
  {
    q: 'Which car should I choose for a group or a wedding?',
    a: 'For groups, book a Tempo Traveller or the Luxury Urbania 12 Seater. For weddings and premium travel, ask for the Toyota Innova Crysta or Toyota Hycross.',
  },
  {
    q: 'How early should I book?',
    a: 'For airport and outstation trips, booking a day in advance is best. For urgent local rides, call us — if a car is available nearby, we will send it.',
  },
  {
    q: 'How do I book?',
    a: 'Call 099881 23444 or visit https://apnacarrental.in/. Tell us your pickup, destination and time, and we will confirm your car and price on the same call.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'TaxiService',
  name: 'Apna Car Rental',
  url: 'https://www.apnacarrental.in/cabs-in-hyderabad',
  telephone: '+91-99881-23444',
  priceRange: '₹12/km - ₹38/km',
  areaServed: {
    '@type': 'City',
    name: 'Hyderabad',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Flat no.403, 4th Floor, Saraswathi Kunj, opp. Krishna Kunj Gardens, Vimana Puri, Quthbullapur',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500055',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '1610',
  },
}

export default function CabsInHyderabadPage() {
  return (
    <>
      <Header />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />

      <main className="bg-[var(--paper-subtle)] min-h-screen pt-[130px] pb-24">
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl mb-12">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm border border-slate-200">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 text-amber-900 text-xs font-bold uppercase tracking-wider mb-5 border border-amber-200">
              <Star size={14} className="fill-amber-500 text-amber-500" />
              <span>4.9 Stars &bull; 1,610 Google Reviews &bull; Open 24x7</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.12] mb-5">
              Cabs in Hyderabad — Book a Trusted Cab, Any Time
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-4">
              Looking for reliable cabs in Hyderabad? Apna Car Rental gives you clean, well-maintained cars, experienced local drivers and clear prices — 24 hours a day, 7 days a week. Whether you need a quick ride across the city, an airport pickup at Rajiv Gandhi International Airport, or a long outstation trip, one call is enough.
            </p>

            <p className="text-base sm:text-lg text-slate-800 font-semibold leading-relaxed mb-8">
              Rated 4.9 stars by 1,610 customers on Google. Airport cabs at a fixed ₹1,199. No searching for a driver after you land, no last-minute price changes.
            </p>

            {/* Primary Callout Box */}
            <div className="bg-[#0A2540] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1.5">
                  Book now — Call 099881 23444 &bull; Open 24 hours &bull; apnacarrental.in
                </p>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                  Tell us your pickup point, destination and time. We will confirm your car and your price on the same call.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href="tel:+919988123444"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#ECA00A] hover:bg-[#d89006] text-slate-950 font-black text-sm tracking-wide transition-colors shadow-md"
                >
                  <Phone size={16} className="fill-current" />
                  <span>Call 099881 23444</span>
                </a>
                <a
                  href="https://wa.me/919988123444?text=Hi%20Apna%20Car%20Rental,%20I%20would%20like%20to%20book%20a%20cab%20in%20Hyderabad."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm transition-colors shadow-md"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-10">
          {/* New to Hyderabad */}
          <section className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              New to Hyderabad? We make your first ride easy
            </h2>
            <p className="text-slate-700 leading-relaxed mb-6 text-sm sm:text-base">
              Many of our customers book from Delhi, Mumbai, Bengaluru and other cities before they reach Hyderabad — for business meetings, hospital visits, weddings, family trips and sightseeing. If you are coming to Hyderabad for the first time, we help you plan the ride, not just send a car.
            </p>
            <ul className="space-y-3 text-slate-700 text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>Airport pickup with the driver waiting for you on arrival — fixed ₹1,199 for airport services.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>Hotel, office and hospital drops across Hyderabad and Secunderabad, with a driver who knows the city.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>Clear price confirmed before the trip starts, so you are not negotiating after a long flight.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>Cars for every group size — from a sedan for 2–3 people to a Tempo Traveller and a Luxury Urbania for a full group.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>Outstation trips planned in advance, including Vijayawada, Tirupati and Srisailam, with one-way options.</span>
              </li>
            </ul>
          </section>

          {/* All Cab Services */}
          <section className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-5">
              All cab services in Hyderabad, under one number
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                    <th className="p-3.5 sm:p-4">Service</th>
                    <th className="p-3.5 sm:p-4">Best for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {SERVICES_LIST.map((item) => (
                    <tr key={item.service} className="hover:bg-slate-50/60 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#0A2540] whitespace-nowrap">
                        <Link href={item.href} className="hover:underline inline-flex items-center gap-1.5">
                          <span>{item.service}</span>
                          <ArrowRight size={13} className="text-slate-400" />
                        </Link>
                      </td>
                      <td className="p-3.5 sm:p-4 leading-relaxed">{item.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Popular Routes */}
          <section className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Popular routes with fixed prices
            </h2>
            <p className="text-slate-700 text-sm sm:text-base mb-5">
              These are the prices customers ask for most. Confirm the car type and what is included when you call, so there are no surprises later.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                    <th className="p-3.5 sm:p-4">Route</th>
                    <th className="p-3.5 sm:p-4">Price</th>
                    <th className="p-3.5 sm:p-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {POPULAR_ROUTES.map((item) => (
                    <tr key={item.route} className="hover:bg-slate-50/60 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#0A2540]">
                        <Link href={item.href} className="hover:underline inline-flex items-center gap-1.5">
                          <span>{item.route}</span>
                          <ArrowRight size={13} className="text-slate-400" />
                        </Link>
                      </td>
                      <td className="p-3.5 sm:p-4 font-extrabold text-emerald-700 whitespace-nowrap">
                        {item.price}
                      </td>
                      <td className="p-3.5 sm:p-4">{item.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 font-medium">
              For other routes, larger cars and return trips, call{' '}
              <a href="tel:+919988123444" className="text-[#0A2540] font-bold hover:underline">
                099881 23444
              </a>{' '}
              and we will give you the full price before you book.
            </p>
          </section>

          {/* Fleet Rates */}
          <section className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3 flex items-center gap-2.5">
              <Car size={24} className="text-[#0A2540]" />
              <span>Choose the car that fits your trip</span>
            </h2>
            <p className="text-slate-700 text-sm sm:text-base mb-5">
              Prices below are the rates currently listed for our cars. The right car depends on your group size, luggage and distance — if you are unsure, tell us your plan and we will suggest the most sensible option, not the most expensive one.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-bold">
                    <th className="p-3.5 sm:p-4">Car</th>
                    <th className="p-3.5 sm:p-4">Good for</th>
                    <th className="p-3.5 sm:p-4">Listed rate*</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {FLEET_RATES.map((item) => (
                    <tr key={item.car} className="hover:bg-slate-50/60 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-slate-900">{item.car}</td>
                      <td className="p-3.5 sm:p-4">{item.goodFor}</td>
                      <td className="p-3.5 sm:p-4 font-extrabold text-[#0A2540] whitespace-nowrap">
                        {item.rate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              * Listed rate per km as shown in Apna Car Rental&apos;s Google products (Dec 2026). Confirm the total trip price on call before booking.
            </p>
          </section>

          {/* Areas We Cover */}
          <section className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4 flex items-center gap-2.5">
              <MapPin size={24} className="text-[#0A2540]" />
              <span>Areas we cover in Hyderabad</span>
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-5">
              Our office is in the Suchitra – Quthbullapur area, and we provide pickups across Hyderabad and Secunderabad, including{' '}
              {AREAS_COVERED.join(', ')}. If your area is not listed, call us — we will tell you honestly whether we can reach you on time.
            </p>
            <div className="flex flex-wrap gap-2">
              {AREAS_COVERED.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200"
                >
                  {area}
                </span>
              ))}
            </div>
          </section>

          {/* 3 Simple Steps + Why Choose Us */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-5 flex items-center gap-2">
                <Clock size={22} className="text-[#0A2540]" />
                <span>Booking a cab takes three simple steps</span>
              </h2>
              <ol className="space-y-4 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#0A2540] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <strong className="text-slate-900">Call or enquire —</strong> Call 099881 23444 any time, day or night. Tell us the pickup point, destination, date, time and number of people.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#0A2540] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <strong className="text-slate-900">Confirm car and price —</strong> We suggest the right car and confirm the full price before the trip. For airport and one-way routes, the fixed prices above apply.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#0A2540] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <strong className="text-slate-900">Ride comfortably —</strong> Your driver reaches the pickup point on time. Pay as agreed and keep our number saved for your next trip.
                  </div>
                </li>
              </ol>
            </section>

            <section className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-5 flex items-center gap-2">
                <ShieldCheck size={22} className="text-emerald-600" />
                <span>Why customers choose Apna Car Rental</span>
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-1" />
                  <span>4.9-star rating with 1,610 Google reviews — one of the most reviewed cab services in this part of Hyderabad.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-1" />
                  <span>Open 24 hours, all 7 days — early-morning flights and late-night arrivals are not a problem.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-1" />
                  <span>Fixed prices on the routes people book most: airport ₹1,199, Vijayawada ₹5,499 and Tirupati ₹10,999 (sedan, one-way).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-1" />
                  <span>Local drivers who know Hyderabad&apos;s areas, airport routes and outstation highways well.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-1" />
                  <span>One number for everything — local, airport, outstation, one-way, hourly, wedding, corporate and group travel.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-1" />
                  <span>Based in Suchitra, Hyderabad — a real local business you can call and speak to directly, not a call centre.</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Quick Internal Links Bar */}
          <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-amber-400 uppercase tracking-wider text-xs">
              Explore Our Dedicated Cab Pages
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/airport-cabs" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition-colors">
                Airport Taxi (₹1,199)
              </Link>
              <Link href="/hourly-cabs" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition-colors">
                Local Cab / Hourly Packages
              </Link>
              <Link href="/outstation-cabs" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition-colors">
                Outstation (Vijayawada &amp; Tirupati)
              </Link>
              <Link href="/srisailam-cabs" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition-colors">
                Hyderabad to Srisailam
              </Link>
              <Link href="/force-urbania-rent-in-hyderabad" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition-colors">
                Tempo Traveller &amp; Urbania
              </Link>
              <Link href="/contact" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition-colors">
                Contact Us
              </Link>
            </div>
          </section>

          {/* FAQs */}
          <section className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-6 flex items-center gap-2.5">
              <HelpCircle size={24} className="text-[#0A2540]" />
              <span>Frequently asked questions</span>
            </h2>
            <div className="divide-y divide-slate-100">
              {FAQS.map((item) => (
                <div key={item.q} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                    {item.q}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Closing CTA */}
          <section className="bg-gradient-to-r from-[#0A2540] to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg text-center">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 text-white">
              Ready to book your cab in Hyderabad? Call 099881 23444 — Open 24 hours
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto mb-6 leading-relaxed">
              Apna Car Rental, Flat no.403, 4th Floor, Saraswathi Kunj, opp. Krishna Kunj Gardens, Vimana Puri, Quthbullapur, Hyderabad 500055 &bull; https://apnacarrental.in/ &bull; 4.9 stars, 1,610 Google reviews
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+919988123444"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#ECA00A] hover:bg-[#d89006] text-slate-950 font-black text-sm tracking-wide transition-colors"
              >
                <Phone size={16} className="fill-current" />
                <span>Call 099881 23444</span>
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
              >
                <span>Contact &amp; Directions</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}
