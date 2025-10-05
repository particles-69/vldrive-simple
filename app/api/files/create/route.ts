import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import FileLink from '@/lib/db/models/FileLink'
import { verifyAdminToken } from '@/lib/utils/auth'
import { generateUniqueId, extractDriveFileId, isDriveUrl } from '@/lib/utils/helpers'

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('admin-token')?.value

    if (!token || !(await verifyAdminToken(token))) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { title, description, links } = await request.json()

    if (!title || !links || !Array.isArray(links) || links.length === 0) {
      return NextResponse.json(
        { error: 'Title and at least one link are required' },
        { status: 400 }
      )
    }

    await connectDB()

    // Process links to extract file IDs and types
    const processedLinks = links.map((link: any) => {
      const isDrive = isDriveUrl(link.url)
      const fileId = isDrive ? extractDriveFileId(link.url) : null

      return {
        url: link.url,
        name: link.name || 'Unnamed File',
        fileId,
        type: isDrive ? 'drive' : 'other',
      }
    })

    // Generate unique ID for the page
    let uniqueId = generateUniqueId(8)
    let exists = await FileLink.findOne({ uniqueId })

    // Ensure uniqueness
    while (exists) {
      uniqueId = generateUniqueId(8)
      exists = await FileLink.findOne({ uniqueId })
    }

    const fileLink = await FileLink.create({
      uniqueId,
      title,
      description,
      links: processedLinks,
      createdBy: 'admin',
      isPublic: true,
    })

    return NextResponse.json(
      {
        success: true,
        uniqueId,
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/share/${uniqueId}`,
        data: fileLink,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create file link error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
