'use server'

import { requireAdmin } from '@/lib/admin-auth'
import { saveHeroSettings } from '@/lib/data/hero'
import { uploadToCloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'

async function handleHeroImageUpload(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  // 1. If Cloudinary is configured, upload to Cloudinary
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    try {
      const uploadRes = await uploadToCloudinary(buffer, file.type)
      return uploadRes.secure_url
    } catch (err) {
      console.warn('Cloudinary upload warning:', err)
    }
  }

  // 2. Base64 data URL - universally persistent in PostgreSQL database
  return `data:${file.type};base64,${buffer.toString('base64')}`
}

export async function updateHeroAction(formData: FormData): Promise<{ success: boolean; imageUrl?: string; error?: string }> {
  try {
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
    
    let imageUrl = (formData.get('imageUrl') as string)?.trim() || ''

    // Check if a direct file was uploaded
    const uploadedFile = formData.get('heroImageFile') as File | null
    if (uploadedFile && uploadedFile.size > 0 && uploadedFile.type.startsWith('image/')) {
      try {
        imageUrl = await handleHeroImageUpload(uploadedFile)
      } catch (uploadErr: any) {
        console.error('Failed to handle uploaded image:', uploadErr)
        return { success: false, error: 'Failed to process uploaded image: ' + uploadErr.message }
      }
    }

    const saved = await saveHeroSettings({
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

    return { success: true, imageUrl: saved.imageUrl }
  } catch (err: any) {
    console.error('updateHeroAction error:', err)
    return { success: false, error: err.message || 'Failed to save hero section' }
  }
}
