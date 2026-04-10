import { getPayload } from 'payload'

import config from '../src/payload.config'

const filenamesToDelete = [
  'delivery-driver-package.jpg',
  'delivery-operations.jpg',
  'restaurant-delivery.jpg',
]

async function main() {
  const payload = await getPayload({ config })

  for (const filename of filenamesToDelete) {
    const result = await payload.find({
      collection: 'media',
      limit: 1,
      where: {
        filename: {
          equals: filename,
        },
      },
    })

    const doc = result.docs[0]

    if (!doc) {
      console.log(`Media already absent: ${filename}`)
      continue
    }

    await payload.delete({
      collection: 'media',
      id: doc.id,
    })

    console.log(`Deleted media ${filename} (#${doc.id})`)
  }
}

void main()
