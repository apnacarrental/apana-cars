import { requireAdmin } from '@/lib/admin-auth'
import { getHeroSettings } from '@/lib/data/hero'
import { HeroSettingsForm } from '@/components/admin/hero-settings-form'
import { Sparkles, ArrowLeft, Eye } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'
export const revalidate = 0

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
            <span>Homepage Hero Section Manager</span>
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Upload new imagery, customize headlines, highlight keywords, and manage live Google ratings.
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

      <HeroSettingsForm initialSettings={hero} />
    </div>
  )
}
