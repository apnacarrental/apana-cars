'use server'

import { requireAdmin } from '@/lib/admin-auth'
import { saveHeroSettings } from '@/lib/data/hero'
import { uploadToCloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import fs from 'fs'
import path from 'path'

async function handleHeroImageUpload(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  // 1. If Cloudinary is configured, upload to Cloudinary
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    try {
      const uploadRes = await uploadToCloudinary(buffer, file.type)
      return uploadRes.secure_url
    } catch (err) {
      console.warn('Cloudinary upload warning, trying local storage:', err)
    }
  }

  // 2. Try saving to local public/images/uploads/
  try {
    const uploadsDir = path.join(process.cwd(), 'public', 'images', 'uploads')
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true })
    }
    const ext = path.extname(file.name) || '.png'
    const fileName = `hero_${Date.now()}${ext}`
    const targetPath = path.join(uploadsDir, fileName)
    fs.writeFileSync(targetPath, new Uint8Array(arrayBuffer))
    return `/images/uploads/${fileName}`
  } catch (fsErr) {
    console.warn('Local file write skipped (e.g. serverless readonly), using base64 data URL:', fsErr)
  }

  // 3. Fallback for serverless environments: Base64 data URL
  return `data:${file.type};base64,${buffer.toString('base64')}`
}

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
  
  let imageUrl = (formData.get('imageUrl') as string)?.trim() || ''

  // Check if a direct file was uploaded
  const uploadedFile = formData.get('heroImageFile') as File | null
  if (uploadedFile && uploadedFile.size > 0 && uploadedFile.type.startsWith('image/')) {
    try {
      imageUrl = await handleHeroImageUpload(uploadedFile)
    } catch (uploadErr) {
      console.error('Failed to handle uploaded image:', uploadErr)
    }
  }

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
