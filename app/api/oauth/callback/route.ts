import { NextRequest, NextResponse } from 'next/server'
import { getTokensFromCode } from '@/lib/google/oauth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')
    const state = searchParams.get('state')
    const error = searchParams.get('error')

    if (error) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_BASE_URL}/oauth/error?error=${error}`
      )
    }

    if (!code) {
      return NextResponse.json(
        { error: 'Authorization code not found' },
        { status: 400 }
      )
    }

    const tokens = await getTokensFromCode(code)

    // Store tokens in a session or return to client
    const response = NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_BASE_URL}/oauth/success`
    )

    response.cookies.set('access-token', tokens.access_token || '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 3600, // 1 hour
      path: '/',
    })

    if (tokens.refresh_token) {
      response.cookies.set('refresh-token', tokens.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: '/',
      })
    }

    return response
  } catch (error) {
    console.error('OAuth callback error:', error)
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_BASE_URL}/oauth/error?error=callback_failed`
    )
  }
}
