import { NextRequest, NextResponse } from 'next/server'
import { getDriveFileMetadata, checkFilePublicAccess } from '@/lib/google/drive'
import { generateDownloadToken } from '@/lib/utils/jwt'
import { checkRateLimit } from '@/lib/utils/rateLimit'

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimit = await checkRateLimit(request, '/api/files/metadata', {
      windowMs: 15 * 60 * 1000,
      max: 100,
    })

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      )
    }

    const { fileId } = await request.json()

    if (!fileId) {
      return NextResponse.json(
        { error: 'File ID is required' },
        { status: 400 }
      )
    }

    // Get file metadata
    const metadata = await getDriveFileMetadata(fileId)

    if (!metadata) {
      return NextResponse.json(
        { error: 'File not found or not accessible' },
        { status: 404 }
      )
    }

    // Check if file is publicly accessible
    const isPublic = await checkFilePublicAccess(fileId)

    // Generate download token
    const downloadToken = await generateDownloadToken(fileId)

    return NextResponse.json(
      {
        success: true,
        metadata: {
          id: metadata.id,
          name: metadata.name,
          mimeType: metadata.mimeType,
          size: metadata.size,
          thumbnailLink: metadata.thumbnailLink,
        },
        isPublic,
        downloadUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/api/download?fileId=${fileId}&t=${downloadToken}`,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, max-age=300', // Cache for 5 minutes
        },
      }
    )
  } catch (error) {
    console.error('Metadata fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch file metadata' },
      { status: 500 }
    )
  }
}
