import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminToken } from '@/lib/utils/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('admin-token')?.value

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    const isValid = await verifyAdminToken(token)

    if (!isValid) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    return NextResponse.json({ authenticated: true }, { status: 200 })
  } catch (error) {
    console.error('Verification error:', error)
    return NextResponse.json({ authenticated: false }, { status: 500 })
  }
}
