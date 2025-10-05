import { google } from 'googleapis'

const API_KEY = process.env.API_KEY!

export interface DriveFileMetadata {
  id: string
  name: string
  mimeType: string
  size?: number
  webContentLink?: string
  webViewLink?: string
  thumbnailLink?: string
  exportLinks?: Record<string, string>
}

export async function getDriveFileMetadata(fileId: string): Promise<DriveFileMetadata | null> {
  try {
    const drive = google.drive({ version: 'v3', auth: API_KEY })

    const response = await drive.files.get({
      fileId,
      fields: 'id, name, mimeType, size, webContentLink, webViewLink, thumbnailLink, exportLinks',
      supportsAllDrives: true,
    })

    return response.data as DriveFileMetadata
  } catch (error: any) {
    console.error('Error fetching Drive file metadata:', error.message)
    return null
  }
}

export async function checkFilePublicAccess(fileId: string): Promise<boolean> {
  try {
    const drive = google.drive({ version: 'v3', auth: API_KEY })

    const response = await drive.permissions.list({
      fileId,
      fields: 'permissions(type, role)',
      supportsAllDrives: true,
    })

    const permissions = response.data.permissions || []
    return permissions.some((p) => p.type === 'anyone')
  } catch (error) {
    console.error('Error checking file permissions:', error)
    return false
  }
}

export function getDirectDownloadUrl(fileId: string): string {
  return `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${API_KEY}`
}

export function getExportUrl(fileId: string, mimeType: string): string {
  return `https://www.googleapis.com/drive/v3/files/${fileId}/export?mimeType=${encodeURIComponent(
    mimeType
  )}&key=${API_KEY}`
}

// Export MIME type mappings for Google Workspace files
export const EXPORT_MIME_TYPES: Record<string, string> = {
  'application/vnd.google-apps.document': 'application/pdf',
  'application/vnd.google-apps.spreadsheet': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.google-apps.presentation': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.google-apps.drawing': 'application/pdf',
}

export function isGoogleWorkspaceFile(mimeType: string): boolean {
  return mimeType.startsWith('application/vnd.google-apps.')
}
