import path from 'path'
import { fileURLToPath } from 'url'

import { getPayload } from 'payload'

import config from '../src/payload.config'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const mediaDir = path.resolve(__dirname, '..', 'media-staging')

type IndustryImageConfig = {
  alt?: string
  fileName?: string
}

const imageBySlug: Record<string, IndustryImageConfig> = {
  'catering-delivery': {
    fileName: 'catering-setup.jpg',
    alt: 'Catering setup with prepared dishes for event delivery',
  },
  'florist-delivery': {
  },
  'furniture-delivery': {
  },
  'grocery-delivery': {
  },
  'pharmacy-delivery': {
  },
  'restaurant-delivery': {
    fileName: 'restaurant-kitchen-prep.jpg',
    alt: 'Restaurant courier making a food delivery',
  },
  'retail-delivery': {
  },
}

async function ensureMedia(payload: Awaited<ReturnType<typeof getPayload>>, fileName: string, alt: string) {
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    where: {
      filename: {
        equals: fileName,
      },
    },
  })

  if (existing.docs[0]) {
    return existing.docs[0]
  }

  return payload.create({
    collection: 'media',
    data: { alt },
    filePath: path.join(mediaDir, fileName),
  })
}

async function main() {
  const payload = await getPayload({ config })

  for (const [slug, imageConfig] of Object.entries(imageBySlug)) {
    const pages = await payload.find({
      collection: 'industry-pages',
      limit: 1,
      where: {
        slug: {
          equals: slug,
        },
      },
    })

    const page = pages.docs[0]

    if (!page) {
      console.warn(`Missing industry page for slug "${slug}"`)
      continue
    }

    const mediaDoc =
      imageConfig.fileName && imageConfig.alt
        ? await ensureMedia(payload, imageConfig.fileName, imageConfig.alt)
        : null

    await payload.update({
      collection: 'industry-pages',
      id: page.id,
      data: {
        hero: {
          ...page.hero,
          heroImage: mediaDoc?.id ?? null,
        },
      },
    })

    if (mediaDoc) {
      console.log(`Set ${slug} -> ${mediaDoc.filename} (#${mediaDoc.id})`)
    } else {
      console.log(`Cleared hero image for ${slug}`)
    }
  }
}

void main()
