import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import FileLink from '@/lib/db/models/FileLink'
import { verifyAdminToken } from '@/lib/utils/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('admin-token')?.value

    if (!token || !(await verifyAdminToken(token))) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    await connectDB()

    const fileLinks = await FileLink.find({})
      .sort({ createdAt: -1 })
      .select('-__v')

    return NextResponse.json(
      {
        success: true,
        data: fileLinks,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('List file links error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
