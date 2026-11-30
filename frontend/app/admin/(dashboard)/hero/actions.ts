'use server'

import { requireAdmin } from '@/lib/admin-auth'
import { saveHeroSettings } from '@/lib/data/hero'
import { revalidatePath } from 'next/cache'

export async function updateHeroAction(formData: FormData) {
  await requireAdmin()

  const eyebrow = (formData.get('eyebrow') as string)?.trim() || ''
  const titleLine1 = (formData.get('titleLine1') as string)?.trim() || ''
  const titleHighlight = (formData.get('titleHighlight') as string)?.trim() || ''
  const titleLine2 = (formData.get('titleLine2') as string)?.trim() || ''
  const subtitle = (formData.get('subtitle') as string)?.trim() || ''
  const reviewCountText = (formData.get('reviewCountText') as string)?.trim() || ''
  const reviewSubtext = (formData.get('reviewSubtext') as string)?.trim() || ''
  const ratingValue = (formData.get('ratingValue') as string)?.trim() || ''
  const gmbUrl = (formData.get('gmbUrl') as string)?.trim() || ''
  const imageUrl = (formData.get('imageUrl') as string)?.trim() || ''

  await saveHeroSettings({
    eyebrow,
    titleLine1,
    titleHighlight,
    titleLine2,
    subtitle,
    reviewCountText,
    reviewSubtext,
    ratingValue,
    gmbUrl,
    imageUrl: imageUrl || '/images/hero_charminar_perfect.png'
  })

  revalidatePath('/')
  revalidatePath('/admin/hero')
}
