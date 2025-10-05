'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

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
  const [downloading, setDownloading] = useState<Set<number>>(new Set())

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

  const handleDownload = (index: number, link: FileInfo) => {
    setDownloading((prev) => new Set(prev).add(index))

    setTimeout(() => {
      if (link.downloadUrl) {
        window.open(link.downloadUrl, '_blank')
      } else {
        window.open(link.url, '_blank')
      }
      setDownloading((prev) => {
        const newSet = new Set(prev)
        newSet.delete(index)
        return newSet
      })
    }, 500)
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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-400 text-lg">Loading your files...</p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="text-6xl mb-4">😔</div>
          <h1 className="text-3xl font-bold text-white">Oops!</h1>
          <p className="text-red-400 text-xl">{error || 'File link not found'}</p>
          <Link
            href="/"
            className="inline-block mt-6 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-500 hover:to-purple-500 transition-all"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-black to-purple-950 opacity-50" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="relative z-10 max-w-5xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="mb-12 text-center space-y-4 animate-fade-in">
          <Link href="/" className="inline-block mb-6 text-gray-500 hover:text-gray-400 transition-colors">
            ← Back to VL Drive
          </Link>
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            {data.title}
          </h1>
          {data.description && (
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">{data.description}</p>
          )}
          <div className="flex items-center justify-center gap-6 text-sm text-gray-600 pt-4">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
              </svg>
              {data.views} views
            </span>
            <span>•</span>
            <span>{new Date(data.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        {/* Files Grid */}
        <div className="grid grid-cols-1 gap-6">
          {data.links.map((link, index) => (
            <div
              key={index}
              className="group relative animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />

              {/* Card */}
              <div className="relative bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
                <div className="flex items-center gap-6">
                  {/* Thumbnail/Icon */}
                  <div className="flex-shrink-0">
                    {link.metadata?.thumbnailLink ? (
                      <img
                        src={link.metadata.thumbnailLink}
                        alt={link.name}
                        className="w-20 h-20 object-cover rounded-xl border border-white/10"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-4xl">
                        📄
                      </div>
                    )}
                  </div>

                  {/* File Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl font-bold text-white mb-2 truncate">
                      {link.metadata?.name || link.name}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      {link.type === 'drive' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
                          </svg>
                          Google Drive
                        </span>
                      )}

                      {link.metadata?.size && (
                        <span className="text-gray-500">
                          {formatFileSize(link.metadata.size)}
                        </span>
                      )}

                      {link.metadata?.mimeType && (
                        <span className="text-gray-600 text-xs truncate max-w-xs">
                          {link.metadata.mimeType.split('/').pop()?.toUpperCase()}
                        </span>
                      )}

                      {loadingMetadata.has(index) && (
                        <span className="text-yellow-500 text-xs animate-pulse">
                          Loading metadata...
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Download Button */}
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => handleDownload(index, link)}
                      disabled={downloading.has(index)}
                      className="group/btn relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                      <span className="relative flex items-center gap-2">
                        {downloading.has(index) ? (
                          <>
                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                            </svg>
                            Starting...
                          </>
                        ) : (
                          <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                            </svg>
                            Download
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-gray-600">
            Powered by{' '}
            <a
              href="https://veelscp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 font-bold hover:from-blue-300 hover:to-purple-400 transition-all"
            >
              Veel Scenepacks
            </a>
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-2 text-sm text-gray-500 hover:text-white border border-gray-700 rounded-lg hover:border-gray-500 transition-all"
          >
            Create Your Own Share Link →
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out both;
        }
      `}</style>
    </div>
  )
}
