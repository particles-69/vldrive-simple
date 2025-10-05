import { NextRequest, NextResponse } from 'next/server'
import { copyFileToDrive } from '@/lib/google/oauth'

export async function POST(request: NextRequest) {
  try {
    const accessToken = request.cookies.get('access-token')?.value

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Not authenticated. Please authorize with Google first.' },
        { status: 401 }
      )
    }

    const { fileId, fileName } = await request.json()

    if (!fileId) {
      return NextResponse.json(
        { error: 'File ID is required' },
        { status: 400 }
      )
    }

    const copiedFileId = await copyFileToDrive(fileId, accessToken, fileName)

    if (!copiedFileId) {
      return NextResponse.json(
        { error: 'Failed to copy file to your Drive' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: 'File copied to your Drive successfully',
        fileId: copiedFileId,
        viewUrl: `https://drive.google.com/file/d/${copiedFileId}/view`,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Copy file error:', error)
    return NextResponse.json(
      { error: 'Failed to copy file' },
      { status: 500 }
    )
  }
}
