import { NextRequest, NextResponse } from 'next/server'

/**
 * GET /api/zip-lookup?zip=70801
 *
 * Resolves a US zip code to its city and state using the free
 * Zippopotam.us API (no key required). Always returns a "delivers: true"
 * response — UniHop covers all US cities.
 *
 * Response shape:
 *   200 { city: string, state: string, delivers: true, message: string }
 *   400 { error: "Please enter a valid 5-digit zip code." }
 *   404 { error: "We couldn't find that zip code. Try another one!" }
 */
export async function GET(request: NextRequest) {
  const zip = request.nextUrl.searchParams.get('zip')?.trim()

  // Basic format validation
  if (!zip || !/^\d{5}$/.test(zip)) {
    return NextResponse.json(
      { error: 'Please enter a valid 5-digit zip code.' },
      { status: 400 },
    )
  }

  try {
    const res = await fetch(`https://api.zippopotam.us/us/${zip}`, {
      // Cache for 7 days — zip → city mappings rarely change
      next: { revalidate: 604800 },
    })

    if (!res.ok) {
      return NextResponse.json(
        { error: "We couldn't find that zip code. Try a nearby zip!" },
        { status: 404 },
      )
    }

    const data = await res.json()
    const place = data?.places?.[0]

    if (!place) {
      return NextResponse.json(
        { error: "We couldn't find that zip code. Try a nearby zip!" },
        { status: 404 },
      )
    }

    const city: string = place['place name']
    const state: string = place['state']

    return NextResponse.json({
      city,
      state,
      delivers: true,
      message: `Yes! UniHop delivers in ${city}, ${state}.`,
    })
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 },
    )
  }
}
