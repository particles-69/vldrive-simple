import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import FileLink from '@/lib/db/models/FileLink'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await connectDB()

    const fileLink = await FileLink.findOne({ uniqueId: id })

    if (!fileLink) {
      return NextResponse.json(
        { error: 'File link not found' },
        { status: 404 }
      )
    }

    // Increment view count
    fileLink.views += 1
    await fileLink.save()

    return NextResponse.json(
      {
        success: true,
        data: fileLink,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get file link error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const token = request.cookies.get('admin-token')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    await connectDB()

    const result = await FileLink.deleteOne({ uniqueId: id })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'File link not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: 'File link deleted successfully',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete file link error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
