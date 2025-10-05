import { NextRequest, NextResponse } from 'next/server'
import { getAuthUrl } from '@/lib/google/oauth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const state = searchParams.get('state') || ''

    const authUrl = getAuthUrl(state)

    return NextResponse.json(
      { authUrl },
      { status: 200 }
    )
  } catch (error) {
    console.error('OAuth authorize error:', error)
    return NextResponse.json(
      { error: 'Failed to generate authorization URL' },
      { status: 500 }
    )
  }
}
