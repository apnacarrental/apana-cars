import { requireAdmin } from '@/lib/admin-auth'
import { getHeroSettings } from '@/lib/data/hero'
import { updateHeroAction } from './actions'
import { Sparkles, Save, Eye, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default async function AdminHeroSettingsPage() {
  await requireAdmin()
  const hero = await getHeroSettings()

  return (
    <div className="max-w-4xl pb-16">
      {/* Top Breadcrumb & Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link href="/admin" className="text-xs font-semibold text-gray-500 hover:text-black flex items-center gap-1 mb-2">
            <ArrowLeft size={13} />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <Sparkles className="text-amber-500" size={26} />
            <span>Homepage Hero Section</span>
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Update headlines, gold highlights, descriptions, Google ratings, and imagery shown on the live homepage hero.
          </p>
        </div>

        <a 
          href="/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-lg transition-colors"
        >
          <Eye size={14} />
          <span>View Live Site</span>
        </a>
      </div>

      <form action={updateHeroAction} className="space-y-6">
        {/* Card 1: Headline & Content */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-5">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">
            1. Main Headline &amp; Subtitle
          </h2>

          {/* Eyebrow */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Top Eyebrow Text
            </label>
            <input
              type="text"
              name="eyebrow"
              defaultValue={hero.eyebrow}
              placeholder="e.g. HYDERABAD'S MOST TRUSTED"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-medium"
            />
            <p className="text-[11px] text-gray-500 mt-1">Small badge text directly above the main headline.</p>
          </div>

          {/* 3-part Kinetic Headline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Headline Line 1 (Dark)
              </label>
              <input
                type="text"
                name="titleLine1"
                defaultValue={hero.titleLine1}
                placeholder="e.g. Chauffeur-Driven"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
                Headline Highlight (Gold Text)
              </label>
              <input
                type="text"
                name="titleHighlight"
                defaultValue={hero.titleHighlight}
                placeholder="e.g. Taxi Service"
                className="w-full px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50/40 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none text-sm font-bold text-amber-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Headline Line 2 (Dark)
              </label>
              <input
                type="text"
                name="titleLine2"
                defaultValue={hero.titleLine2}
                placeholder="e.g. in Hyderabad"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-bold"
              />
            </div>
          </div>

          {/* Subtitle */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Subtitle / Description
            </label>
            <textarea
              name="subtitle"
              rows={3}
              defaultValue={hero.subtitle}
              placeholder="e.g. Apna Car Rental: Best Cab service in Hyderabad | Outstation Cabs in Hyderabad..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm leading-relaxed"
            />
            <p className="text-[11px] text-gray-500 mt-1">Paragraph text displayed beneath the kinetic headline.</p>
          </div>
        </div>

        {/* Card 2: Reviews & Trust Badges */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-5">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">
            2. Google Rating &amp; Review Badges
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Review Count (e.g. 1609)
              </label>
              <input
                type="text"
                name="reviewCountText"
                defaultValue={hero.reviewCountText}
                placeholder="1609"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Review Subtext
              </label>
              <input
                type="text"
                name="reviewSubtext"
                defaultValue={hero.reviewSubtext}
                placeholder="Genuine Reviews"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Rating Value (e.g. 4.9/5)
              </label>
              <input
                type="text"
                name="ratingValue"
                defaultValue={hero.ratingValue}
                placeholder="4.9/5"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-bold text-amber-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Google Maps Reviews URL
            </label>
            <input
              type="url"
              name="gmbUrl"
              defaultValue={hero.gmbUrl}
              placeholder="https://share.google/..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-mono"
            />
            <p className="text-[11px] text-gray-500 mt-1">Direct link that opens when visitors click the Google Review badge.</p>
          </div>
        </div>

        {/* Card 3: Hero Imagery */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-5">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">
            3. Right-Side Hero Image
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Image Path or URL
            </label>
            <input
              type="text"
              name="imageUrl"
              defaultValue={hero.imageUrl}
              placeholder="/images/hero_charminar_perfect.png"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-mono"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Default: <code>/images/hero_charminar_perfect.png</code>. The left side is automatically blended smoothly with the background.
            </p>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-between pt-2">
          <Link href="/admin" className="text-xs font-semibold text-gray-600 hover:underline">
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-black hover:bg-gray-800 text-white font-bold text-sm tracking-wide shadow-md transition-all active:scale-[0.99] cursor-pointer"
          >
            <Save size={16} />
            <span>Save Hero Section</span>
          </button>
        </div>
      </form>
    </div>
  )
}
