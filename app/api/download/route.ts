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
      max: 100,
    })

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': '100',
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
      // FALLBACK 1: Try direct download URL
      const directUrl = `https://drive.google.com/uc?export=download&id=${fileId}`
      return NextResponse.redirect(directUrl)
    }

    try {
      const drive = google.drive({ version: 'v3', auth: API_KEY })

      // Check if it's a Google Workspace file
      if (isGoogleWorkspaceFile(metadata.mimeType)) {
        const exportMimeType = EXPORT_MIME_TYPES[metadata.mimeType]
        if (!exportMimeType) {
          // FALLBACK 2: Redirect to Google Drive export
          const exportUrl = `https://docs.google.com/document/d/${fileId}/export?format=pdf`
          return NextResponse.redirect(exportUrl)
        }

        // Try to export - redirect instead of streaming
        const exportUrl = `https://www.googleapis.com/drive/v3/files/${fileId}/export?mimeType=${encodeURIComponent(exportMimeType)}&key=${API_KEY}`
        return NextResponse.redirect(exportUrl)
      } else {
        // Regular file - try multiple methods
        try {
          // METHOD 1: Try webContentLink first
          if (metadata.webContentLink) {
            return NextResponse.redirect(metadata.webContentLink)
          }

          // METHOD 2: Try API download - redirect
          const apiUrl = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${API_KEY}`
          return NextResponse.redirect(apiUrl)
        } catch (apiError) {
          // FALLBACK 3: Direct Google Drive download URL
          const fallbackUrl = `https://drive.google.com/uc?export=download&id=${fileId}&confirm=t`
          return NextResponse.redirect(fallbackUrl)
        }
      }
    } catch (driveError: any) {
      console.error('Drive API error:', driveError)

      // FALLBACK 4: Final fallback - Google Drive viewer with download
      const finalFallback = `https://drive.google.com/file/d/${fileId}/view`
      return NextResponse.redirect(finalFallback)
    }
  } catch (error: any) {
    console.error('Download error:', error)

    // ULTIMATE FALLBACK: Return error with download link
    const fileId = new URL(request.url).searchParams.get('fileId')
    if (fileId) {
      const emergencyUrl = `https://drive.google.com/uc?export=download&id=${fileId}`
      return NextResponse.redirect(emergencyUrl)
    }

    return NextResponse.json(
      { error: 'Download failed. Please try again.' },
      { status: 500 }
    )
  }
}
