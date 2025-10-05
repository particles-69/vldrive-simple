'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'

interface FileInfo {
  url: string
  name: string
  fileId?: string
  mimeType?: string
  size?: number
  type: 'drive' | 'other'
  metadata?: {
    id: string
    name: string
    mimeType: string
    size?: number
    thumbnailLink?: string
  }
  downloadUrl?: string
}

interface FileLinkData {
  uniqueId: string
  title: string
  description?: string
  links: FileInfo[]
  views: number
  createdAt: string
}

export default function SharePage() {
  const params = useParams()
  const id = params.id as string

  const [data, setData] = useState<FileLinkData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [loadingMetadata, setLoadingMetadata] = useState<Set<number>>(new Set())

  useEffect(() => {
    if (id) {
      fetchFileLink()
    }
  }, [id])

  const fetchFileLink = async () => {
    try {
      const response = await fetch(`/api/files/${id}`)
      if (!response.ok) {
        throw new Error('File link not found')
      }

      const result = await response.json()
      setData(result.data)

      // Fetch metadata for Drive files
      const driveLinks = result.data.links.filter((link: FileInfo) => link.type === 'drive' && link.fileId)
      for (let i = 0; i < result.data.links.length; i++) {
        const link = result.data.links[i]
        if (link.type === 'drive' && link.fileId) {
          fetchMetadata(i, link.fileId)
        }
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchMetadata = async (index: number, fileId: string) => {
    setLoadingMetadata((prev) => new Set(prev).add(index))

    try {
      const response = await fetch('/api/files/metadata', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fileId }),
      })

      if (response.ok) {
        const result = await response.json()
        setData((prevData) => {
          if (!prevData) return null

          const newLinks = [...prevData.links]
          newLinks[index] = {
            ...newLinks[index],
            metadata: result.metadata,
            downloadUrl: result.downloadUrl,
          }

          return {
            ...prevData,
            links: newLinks,
          }
        })
      }
    } catch (err) {
      console.error('Failed to fetch metadata:', err)
    } finally {
      setLoadingMetadata((prev) => {
        const newSet = new Set(prev)
        newSet.delete(index)
        return newSet
      })
    }
  }

  const handleDownload = (link: FileInfo) => {
    if (link.downloadUrl) {
      window.open(link.downloadUrl, '_blank')
    } else {
      window.open(link.url, '_blank')
    }
  }

  const handleCopyToDrive = async (fileId: string, fileName: string) => {
    try {
      // First, get authorization
      const authResponse = await fetch('/api/oauth/authorize')
      const authData = await authResponse.json()

      // Open OAuth in popup
      const popup = window.open(authData.authUrl, 'Google Auth', 'width=500,height=600')

      // Wait for OAuth completion
      const checkAuth = setInterval(async () => {
        try {
          if (popup?.closed) {
            clearInterval(checkAuth)

            // Try to copy file
            const copyResponse = await fetch('/api/oauth/copy', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ fileId, fileName }),
            })

            const copyData = await copyResponse.json()

            if (copyResponse.ok) {
              alert(`File copied to your Drive! ${copyData.viewUrl}`)
              window.open(copyData.viewUrl, '_blank')
            } else {
              alert(`Failed to copy file: ${copyData.error}`)
            }
          }
        } catch (err) {
          console.error('Copy error:', err)
        }
      }, 1000)
    } catch (err) {
      console.error('OAuth error:', err)
      alert('Failed to authorize with Google')
    }
  }

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown size'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">{error || 'File link not found'}</div>
          <a href="/" className="text-blue-400 hover:text-blue-300">
            Go back home
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4">
      <div className="max-w-4xl mx-auto py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-white mb-4">{data.title}</h1>
          {data.description && (
            <p className="text-gray-400 text-lg">{data.description}</p>
          )}
          <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
            <span>{data.views} views</span>
            <span>•</span>
            <span>Created {new Date(data.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Files List */}
        <div className="space-y-4">
          {data.links.map((link, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-all animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {link.metadata?.thumbnailLink && (
                      <img
                        src={link.metadata.thumbnailLink}
                        alt={link.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                    )}
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {link.metadata?.name || link.name}
                      </h3>
                      {link.type === 'drive' && (
                        <div className="text-sm text-gray-400 flex items-center gap-2">
                          <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded text-xs">
                            Google Drive
                          </span>
                          {loadingMetadata.has(index) && (
                            <span className="text-xs">Loading metadata...</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {link.metadata && (
                    <div className="text-sm text-gray-400 mt-2">
                      <div>Type: {link.metadata.mimeType}</div>
                      <div>Size: {formatFileSize(link.metadata.size)}</div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <button
                    onClick={() => handleDownload(link)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all whitespace-nowrap"
                  >
                    Download
                  </button>

                  {link.type === 'drive' && link.fileId && (
                    <button
                      onClick={() => handleCopyToDrive(link.fileId!, link.metadata?.name || link.name)}
                      className="bg-gray-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-all whitespace-nowrap text-sm"
                    >
                      Copy to My Drive
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500">
          <p>
            Powered by{' '}
            <a href="/" className="text-blue-400 hover:text-blue-300">
              VL Drive
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
