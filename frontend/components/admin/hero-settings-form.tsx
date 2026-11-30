'use client'

import React, { useState, useRef, useTransition } from 'react'
import Image from 'next/image'
import { updateHeroAction } from '@/app/admin/(dashboard)/hero/actions'
import { HeroSettings } from '@/lib/data/hero'
import { UploadCloud, Image as ImageIcon, Save, CheckCircle, RefreshCw, Sparkles, Star, Eye } from 'lucide-react'

interface HeroSettingsFormProps {
  initialSettings: HeroSettings
}

const PRESET_IMAGES = [
  { label: 'Charminar & Fleet (Default)', path: '/images/hero_charminar_perfect.png' },
  { label: 'Hyderabad Fleet Wide', path: '/images/hero_hyderabad_fleet.png' },
  { label: 'Hero SUV / Fleet Car', path: '/images/hero-car.png' },
]

export function HeroSettingsForm({ initialSettings }: HeroSettingsFormProps) {
  const [isPending, startTransition] = useTransition()
  const [savedSuccess, setSavedSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<string>(initialSettings.imageUrl || '/images/hero_charminar_perfect.png')
  const [previewFile, setPreviewFile] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const objectUrl = URL.createObjectURL(file)
      setPreviewFile(objectUrl)
      setSelectedImage('')
    }
  }

  function handleSelectPreset(presetPath: string) {
    setSelectedImage(presetPath)
    setPreviewFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  function handleSubmit(formData: FormData) {
    setSavedSuccess(false)
    setErrorMsg(null)
    startTransition(async () => {
      try {
        const res = await updateHeroAction(formData)
        if (res.success) {
          setSavedSuccess(true)
          if (res.imageUrl) {
            setSelectedImage(res.imageUrl)
            setPreviewFile(null)
          }
          setTimeout(() => setSavedSuccess(false), 5000)
        } else {
          setErrorMsg(res.error || 'Failed to save hero section')
        }
      } catch (err: any) {
        console.error('Save error:', err)
        setErrorMsg(err?.message || 'An unexpected error occurred while saving')
      }
    })
  }

  const currentPreviewSrc = previewFile || selectedImage || '/images/hero_charminar_perfect.png'

  return (
    <form action={handleSubmit} className="space-y-6">
      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm font-semibold animate-in fade-in">
          {errorMsg}
        </div>
      )}

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2 text-sm font-semibold animate-in fade-in">
          <CheckCircle size={18} className="text-emerald-600 shrink-0" />
          <span>Hero Section updated &amp; saved to database successfully! Live homepage has been refreshed.</span>
        </div>
      )}

      {/* SECTION 1: Right-Side Hero Image with Direct File Upload */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-6">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ImageIcon className="text-[#0A2540]" size={20} />
              <span>1. Right-Side Hero Graphic &amp; Direct Image Upload</span>
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Upload a new photo or select a verified preset. The left edge will automatically blend with the background.
            </p>
          </div>
        </div>

        {/* Live Visual Preview Box */}
        <div className="rounded-xl border border-dashed border-gray-300 p-4 bg-slate-50 flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-full sm:w-64 h-36 rounded-lg overflow-hidden bg-gradient-to-r from-white to-[#F5F1E8] border border-gray-200 shrink-0">
            <div className="relative w-full h-full [mask-image:linear-gradient(to_right,transparent_0%,black_35%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_35%)]">
              <Image
                src={currentPreviewSrc}
                alt="Hero Preview"
                fill
                className="object-contain object-right-bottom"
                unoptimized
              />
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none" />
            </div>
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <span className="text-xs font-bold text-gray-800 block">
              Active Hero Image:
            </span>
            <code className="text-xs text-gray-600 bg-white px-2.5 py-1 rounded border border-gray-200 block truncate max-w-md font-mono">
              {previewFile ? 'New File Selected (Ready to Save & Upload)' : selectedImage}
            </code>
            <p className="text-[11px] text-gray-500">
              💡 Tip: PNG with transparent background looks most natural.
            </p>
          </div>
        </div>

        {/* Upload Control */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
            Upload New Image from your Device
          </label>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <label className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-300 cursor-pointer transition-colors shadow-xs">
              <UploadCloud size={16} className="text-[#0A2540]" />
              <span>Choose Image File (JPG, PNG, WEBP)</span>
              <input
                ref={fileInputRef}
                type="file"
                name="heroImageFile"
                accept="image/png, image/jpeg, image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {previewFile && (
              <button
                type="button"
                onClick={() => {
                  setPreviewFile(null)
                  setSelectedImage(initialSettings.imageUrl || '/images/hero_charminar_perfect.png')
                  if (fileInputRef.current) fileInputRef.current.value = ''
                }}
                className="text-xs text-red-600 hover:underline font-semibold"
              >
                Reset to previous
              </button>
            )}
          </div>
        </div>

        {/* Preset Selectors */}
        <div className="space-y-2 pt-2 border-t border-gray-100">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
            Or Pick a Pre-Configured Image:
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESET_IMAGES.map((preset) => (
              <button
                key={preset.path}
                type="button"
                onClick={() => handleSelectPreset(preset.path)}
                className={`text-xs px-3.5 py-2 rounded-lg font-semibold border transition-all ${
                  selectedImage === preset.path && !previewFile
                    ? 'bg-black text-white border-black shadow-xs'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hidden/Custom URL input */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Manual Path or External Image URL (Optional)
          </label>
          <input
            type="text"
            name="imageUrl"
            value={selectedImage}
            onChange={(e) => {
              setSelectedImage(e.target.value)
              setPreviewFile(null)
            }}
            placeholder="/images/hero_charminar_perfect.png"
            className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-xs font-mono text-gray-700 outline-none focus:border-black"
          />
        </div>
      </div>

      {/* SECTION 2: Main Headline & Subtitle */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-5">
        <h2 className="text-lg font-bold text-gray-900 border-b pb-3 flex items-center gap-2">
          <Sparkles className="text-amber-500" size={18} />
          <span>2. Main Headline &amp; Subtitle Content</span>
        </h2>

        {/* Eyebrow */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
            Top Eyebrow Text
          </label>
          <input
            type="text"
            name="eyebrow"
            defaultValue={initialSettings.eyebrow}
            placeholder="e.g. HYDERABAD'S MOST TRUSTED"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-medium"
          />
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
              defaultValue={initialSettings.titleLine1}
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
              defaultValue={initialSettings.titleHighlight}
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
              defaultValue={initialSettings.titleLine2}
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
            defaultValue={initialSettings.subtitle}
            placeholder="e.g. Apna Car Rental: Best Cab service in Hyderabad..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm leading-relaxed"
          />
        </div>
      </div>

      {/* SECTION 3: Google Rating & Review Badges */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-5">
        <h2 className="text-lg font-bold text-gray-900 border-b pb-3 flex items-center gap-2">
          <Star className="text-amber-500" size={18} />
          <span>3. Google Rating &amp; Review Badges</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Review Count
            </label>
            <input
              type="text"
              name="reviewCountText"
              defaultValue={initialSettings.reviewCountText}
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
              defaultValue={initialSettings.reviewSubtext}
              placeholder="Genuine Reviews"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Rating Value
            </label>
            <input
              type="text"
              name="ratingValue"
              defaultValue={initialSettings.ratingValue}
              placeholder="4.9/5"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-bold text-amber-700"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
            Google Reviews Profile URL
          </label>
          <input
            type="url"
            name="gmbUrl"
            defaultValue={initialSettings.gmbUrl}
            placeholder="https://share.google/..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm font-mono"
          />
        </div>
      </div>

      {/* Save Action Strip */}
      <div className="flex items-center justify-between pt-2">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-black transition-colors"
        >
          <Eye size={14} />
          <span>Preview Live Homepage</span>
        </a>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-black hover:bg-gray-800 text-white font-bold text-sm tracking-wide shadow-md transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60"
        >
          {isPending ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
          <span>{isPending ? 'Saving & Uploading...' : 'Save Hero Section'}</span>
        </button>
      </div>
    </form>
  )
}
