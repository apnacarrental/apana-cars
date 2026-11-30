import { cache } from 'react'
import prisma from '@/lib/prisma'

export interface HeroSettings {
  eyebrow: string
  titleLine1: string
  titleHighlight: string
  titleLine2: string
  subtitle: string
  reviewCountText: string
  reviewSubtext: string
  ratingValue: string
  gmbUrl: string
  imageUrl: string
}

export const DEFAULT_HERO_SETTINGS: HeroSettings = {
  eyebrow: "HYDERABAD'S MOST TRUSTED",
  titleLine1: 'Chauffeur-Driven',
  titleHighlight: 'Taxi Service',
  titleLine2: 'in Hyderabad',
  subtitle: 'Apna Car Rental: Best Cab service in Hyderabad | Outstation Cabs in Hyderabad | Hyderabad to Srisailam Taxi Services.',
  reviewCountText: '1609',
  reviewSubtext: 'Genuine Reviews',
  ratingValue: '4.9/5',
  gmbUrl: 'https://share.google/z8cDjKFU53sT1UXHv',
  imageUrl: '/images/hero_charminar_perfect.png'
}

export const getHeroSettings = cache(async (): Promise<HeroSettings> => {
  try {
    const pageSeo = await prisma.pageSeo.findUnique({
      where: { path: '/' }
    })
    const seoSettings = await prisma.seoSettings.findFirst()

    if (pageSeo) {
      if (pageSeo.secondaryKeywords) {
        try {
          const parsed = JSON.parse(pageSeo.secondaryKeywords)
          if (parsed && typeof parsed === 'object') {
            return {
              ...DEFAULT_HERO_SETTINGS,
              ...parsed,
              reviewCountText: seoSettings?.reviewCountText || parsed.reviewCountText || DEFAULT_HERO_SETTINGS.reviewCountText,
              reviewSubtext: seoSettings?.reviewSubtext || parsed.reviewSubtext || DEFAULT_HERO_SETTINGS.reviewSubtext,
              ratingValue: seoSettings?.ratingValue || parsed.ratingValue || DEFAULT_HERO_SETTINGS.ratingValue,
              gmbUrl: seoSettings?.gmbUrl || parsed.gmbUrl || DEFAULT_HERO_SETTINGS.gmbUrl,
            }
          }
        } catch {
          // secondaryKeywords was not JSON
        }
      }

      return {
        ...DEFAULT_HERO_SETTINGS,
        eyebrow: pageSeo.focusKeyword || DEFAULT_HERO_SETTINGS.eyebrow,
        titleLine1: pageSeo.title || DEFAULT_HERO_SETTINGS.titleLine1,
        titleHighlight: pageSeo.h1 || DEFAULT_HERO_SETTINGS.titleHighlight,
        titleLine2: pageSeo.ogTitle || DEFAULT_HERO_SETTINGS.titleLine2,
        subtitle: pageSeo.description || DEFAULT_HERO_SETTINGS.subtitle,
        imageUrl: pageSeo.ogDescription || DEFAULT_HERO_SETTINGS.imageUrl,
        reviewCountText: seoSettings?.reviewCountText || DEFAULT_HERO_SETTINGS.reviewCountText,
        reviewSubtext: seoSettings?.reviewSubtext || DEFAULT_HERO_SETTINGS.reviewSubtext,
        ratingValue: seoSettings?.ratingValue || DEFAULT_HERO_SETTINGS.ratingValue,
        gmbUrl: seoSettings?.gmbUrl || DEFAULT_HERO_SETTINGS.gmbUrl,
      }
    }
  } catch (err) {
    console.warn('getHeroSettings DB read error, using fallback:', err)
  }

  return DEFAULT_HERO_SETTINGS
})

export async function saveHeroSettings(settings: Partial<HeroSettings>): Promise<HeroSettings> {
  const current = await getHeroSettings()
  const updated: HeroSettings = {
    ...current,
    ...settings
  }

  const jsonPayload = JSON.stringify(updated)

  // 1. Save directly to PostgreSQL PageSeo (persists across all Vercel Lambdas)
  await prisma.pageSeo.upsert({
    where: { path: '/' },
    update: {
      focusKeyword: updated.eyebrow,
      title: updated.titleLine1,
      h1: updated.titleHighlight,
      ogTitle: updated.titleLine2,
      description: updated.subtitle,
      ogDescription: updated.imageUrl,
      secondaryKeywords: jsonPayload,
      isActive: true,
    },
    create: {
      path: '/',
      focusKeyword: updated.eyebrow,
      title: updated.titleLine1,
      h1: updated.titleHighlight,
      ogTitle: updated.titleLine2,
      description: updated.subtitle,
      ogDescription: updated.imageUrl,
      secondaryKeywords: jsonPayload,
      isActive: true,
    }
  })

  // 2. Sync review settings to SeoSettings
  try {
    const existingSeo = await prisma.seoSettings.findFirst()
    if (existingSeo) {
      await prisma.seoSettings.update({
        where: { id: existingSeo.id },
        data: {
          reviewCountText: updated.reviewCountText,
          reviewSubtext: updated.reviewSubtext,
          ratingValue: updated.ratingValue,
          gmbUrl: updated.gmbUrl,
          defaultOgImageId: updated.imageUrl,
        }
      })
    }
  } catch (err) {
    // Silently continue
  }

  return updated
}
