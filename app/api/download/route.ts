import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import { verifyDownloadToken } from '@/lib/utils/jwt'
import { getDriveFileMetadata, isGoogleWorkspaceFile, EXPORT_MIME_TYPES } from '@/lib/google/drive'
import { checkRateLimit } from '@/lib/utils/rateLimit'

const API_KEY = process.env.API_KEY!

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimit = await checkRateLimit(request, '/api/download', {
      windowMs: 15 * 60 * 1000,
      max: 50,
    })

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': '50',
            'X-RateLimit-Remaining': rateLimit.remaining.toString(),
            'X-RateLimit-Reset': rateLimit.resetAt.toISOString(),
          },
        }
      )
    }

    const { searchParams } = new URL(request.url)
    const fileId = searchParams.get('fileId')
    const token = searchParams.get('t')

    if (!fileId || !token) {
      return NextResponse.json(
        { error: 'Missing fileId or token parameter' },
        { status: 400 }
      )
    }

    // Verify download token
    const verifiedFileId = await verifyDownloadToken(token)
    if (!verifiedFileId || verifiedFileId !== fileId) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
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

    const drive = google.drive({ version: 'v3', auth: API_KEY })

    let downloadStream: any
    let contentType = metadata.mimeType
    let fileName = metadata.name

    // Handle Google Workspace files (need export)
    if (isGoogleWorkspaceFile(metadata.mimeType)) {
      const exportMimeType = EXPORT_MIME_TYPES[metadata.mimeType]
      if (!exportMimeType) {
        return NextResponse.json(
          { error: 'This file type cannot be downloaded directly' },
          { status: 400 }
        )
      }

      downloadStream = await drive.files.export(
        {
          fileId,
          mimeType: exportMimeType,
        },
        { responseType: 'stream' }
      )

      contentType = exportMimeType

      // Update filename extension based on export type
      if (exportMimeType === 'application/pdf' && !fileName.endsWith('.pdf')) {
        fileName += '.pdf'
      } else if (exportMimeType.includes('spreadsheetml') && !fileName.endsWith('.xlsx')) {
        fileName += '.xlsx'
      } else if (exportMimeType.includes('presentationml') && !fileName.endsWith('.pptx')) {
        fileName += '.pptx'
      }
    } else {
      // Regular file download
      downloadStream = await drive.files.get(
        {
          fileId,
          alt: 'media',
          supportsAllDrives: true,
        },
        { responseType: 'stream' }
      )
    }

    // Create headers for download
    const headers = new Headers()
    headers.set('Content-Type', contentType)
    headers.set('Content-Disposition', `attachment; filename="${encodeURIComponent(fileName)}"`)
    headers.set('Cache-Control', 'public, max-age=3600')

    if (metadata.size) {
      headers.set('Content-Length', metadata.size.toString())
    }

    // Stream the file
    const stream = downloadStream.data

    return new NextResponse(stream, {
      status: 200,
      headers,
    })
  } catch (error: any) {
    console.error('Download error:', error)

    if (error.code === 403) {
      return NextResponse.json(
        { error: 'Access denied. File may not be publicly accessible.' },
        { status: 403 }
      )
    }

    if (error.code === 404) {
      return NextResponse.json(
        { error: 'File not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to download file' },
      { status: 500 }
    )
  }
}
