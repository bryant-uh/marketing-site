import path from 'path'
import { fileURLToPath } from 'url'

import { getPayload } from 'payload'

import config from '../src/payload.config'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const mediaDir = path.resolve(__dirname, '..', 'media-staging')

type CityImageConfig = {
  alt: string
  fileName: string
}

const imageBySlug: Record<string, CityImageConfig> = {
  'new-orleans-louisiana': {
    fileName: 'new-orleans-skyline.jpg',
    alt: 'New Orleans skyline at dusk',
  },
  'atlanta-georgia': {
    fileName: 'atlanta-skyline.jpg',
    alt: 'Atlanta skyline with downtown traffic at night',
  },
  'chicago-illinois': {
    fileName: 'chicago-river-skyline.jpg',
    alt: 'Chicago skyline along the lakefront',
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
    const mediaDoc = await ensureMedia(payload, imageConfig.fileName, imageConfig.alt)

    const pages = await payload.find({
      collection: 'city-pages',
      limit: 1,
      where: {
        slug: {
          equals: slug,
        },
      },
    })

    const page = pages.docs[0]

    if (!page) {
      console.warn(`Missing city page for slug "${slug}"`)
      continue
    }

    await payload.update({
      collection: 'city-pages',
      id: page.id,
      data: {
        heroImage: mediaDoc.id,
      },
    })

    console.log(`Set ${slug} -> ${mediaDoc.filename} (#${mediaDoc.id})`)
  }
}

void main()
