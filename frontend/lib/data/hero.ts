import fs from 'fs'
import path from 'path'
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

function getSettingsFilePath() {
  return path.join(process.cwd(), 'data', 'hero-settings.json')
}

export const getHeroSettings = cache(async (): Promise<HeroSettings> => {
  // 1. Try to read from filesystem storage
  try {
    const filePath = getSettingsFilePath()
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8')
      const parsed = JSON.parse(data)
      return { ...DEFAULT_HERO_SETTINGS, ...parsed }
    }
  } catch (err) {
    console.warn('Could not read hero-settings.json, falling back:', err)
  }

  // 2. Also check if SeoSettings has review badge overrides
  try {
    const seo = await prisma.seoSettings.findFirst({
      select: {
        reviewCountText: true,
        reviewSubtext: true,
        ratingValue: true,
        gmbUrl: true,
      }
    })
    if (seo) {
      return {
        ...DEFAULT_HERO_SETTINGS,
        reviewCountText: seo.reviewCountText || DEFAULT_HERO_SETTINGS.reviewCountText,
        reviewSubtext: seo.reviewSubtext || DEFAULT_HERO_SETTINGS.reviewSubtext,
        ratingValue: seo.ratingValue || DEFAULT_HERO_SETTINGS.ratingValue,
        gmbUrl: seo.gmbUrl || DEFAULT_HERO_SETTINGS.gmbUrl,
      }
    }
  } catch (err) {
    // Database fallback
  }

  return DEFAULT_HERO_SETTINGS
})

export async function saveHeroSettings(settings: Partial<HeroSettings>): Promise<HeroSettings> {
  const current = await getHeroSettings()
  const updated: HeroSettings = {
    ...current,
    ...settings
  }

  try {
    const filePath = getSettingsFilePath()
    const dir = path.dirname(filePath)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    fs.writeFileSync(filePath, JSON.stringify(updated, null, 2), 'utf-8')
  } catch (err) {
    console.error('Failed to write hero-settings.json:', err)
  }

  // Sync review settings to Prisma SeoSettings so review badges stay in sync
  try {
    const existing = await prisma.seoSettings.findFirst()
    if (existing) {
      await prisma.seoSettings.update({
        where: { id: existing.id },
        data: {
          reviewCountText: updated.reviewCountText,
          reviewSubtext: updated.reviewSubtext,
          ratingValue: updated.ratingValue,
          gmbUrl: updated.gmbUrl,
        }
      })
    }
  } catch (err) {
    // Silently continue
  }

  return updated
}
