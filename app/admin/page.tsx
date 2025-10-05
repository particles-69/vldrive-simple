'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface FileLink {
  _id: string
  uniqueId: string
  title: string
  description?: string
  links: Array<{
    url: string
    name: string
    type: string
  }>
  views: number
  createdAt: string
}

export default function AdminDashboard() {
  const [fileLinks, setFileLinks] = useState<FileLink[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    fetchFileLinks()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/verify')
      if (!response.ok) {
        router.push('/admin/login')
      }
    } catch (error) {
      router.push('/admin/login')
    }
  }

  const fetchFileLinks = async () => {
    try {
      const response = await fetch('/api/files/list')
      if (response.ok) {
        const data = await response.json()
        setFileLinks(data.data)
      }
    } catch (error) {
      console.error('Failed to fetch file links:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      router.push('/admin/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const handleDelete = async (uniqueId: string) => {
    if (!confirm('Are you sure you want to delete this file link?')) return

    try {
      const response = await fetch(`/api/files/${uniqueId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setFileLinks(fileLinks.filter((fl) => fl.uniqueId !== uniqueId))
      }
    } catch (error) {
      console.error('Delete failed:', error)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              + Create New
            </button>
            <button
              onClick={handleLogout}
              className="bg-gray-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700">
            <div className="text-3xl font-bold text-white">{fileLinks.length}</div>
            <div className="text-gray-400">Total Links</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700">
            <div className="text-3xl font-bold text-white">
              {fileLinks.reduce((sum, fl) => sum + fl.views, 0)}
            </div>
            <div className="text-gray-400">Total Views</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700">
            <div className="text-3xl font-bold text-white">
              {fileLinks.reduce((sum, fl) => sum + fl.links.length, 0)}
            </div>
            <div className="text-gray-400">Total Files</div>
          </div>
        </div>

        {/* File Links Table */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Files
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Views
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-gray-400">
                      Loading...
                    </td>
                  </tr>
                ) : fileLinks.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-gray-400">
                      No file links yet. Create your first one!
                    </td>
                  </tr>
                ) : (
                  fileLinks.map((fileLink) => (
                    <tr key={fileLink._id} className="hover:bg-gray-700/30">
                      <td className="px-6 py-4">
                        <div className="text-white font-medium">{fileLink.title}</div>
                        {fileLink.description && (
                          <div className="text-sm text-gray-400">{fileLink.description}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-300">{fileLink.links.length}</td>
                      <td className="px-6 py-4 text-gray-300">{fileLink.views}</td>
                      <td className="px-6 py-4 text-gray-300">
                        {new Date(fileLink.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              copyToClipboard(
                                `${process.env.NEXT_PUBLIC_BASE_URL || window.location.origin}/share/${fileLink.uniqueId}`
                              )
                            }
                            className="text-blue-400 hover:text-blue-300 text-sm"
                          >
                            Copy Link
                          </button>
                          <button
                            onClick={() => window.open(`/share/${fileLink.uniqueId}`, '_blank')}
                            className="text-green-400 hover:text-green-300 text-sm"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleDelete(fileLink.uniqueId)}
                            className="text-red-400 hover:text-red-300 text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <CreateModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false)
            fetchFileLinks()
          }}
        />
      )}
    </div>
  )
}

function CreateModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void
  onSuccess: () => void
}) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [links, setLinks] = useState<Array<{ url: string; name: string }>>([
    { url: '', name: '' },
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const addLink = () => {
    setLinks([...links, { url: '', name: '' }])
  }

  const updateLink = (index: number, field: 'url' | 'name', value: string) => {
    const newLinks = [...links]
    newLinks[index][field] = value
    setLinks(newLinks)
  }

  const removeLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/files/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
          links: links.filter((l) => l.url && l.name),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create file link')
      }

      alert(`File link created! URL: ${data.url}`)
      onSuccess()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Create New File Link</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Files/Links *
            </label>
            <div className="space-y-3">
              {links.map((link, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="File name"
                    value={link.name}
                    onChange={(e) => updateLink(index, 'name', e.target.value)}
                    className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                  <input
                    type="url"
                    placeholder="URL (Drive link or any URL)"
                    value={link.url}
                    onChange={(e) => updateLink(index, 'url', e.target.value)}
                    className="flex-[2] px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                  {links.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeLink(index)}
                      className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addLink}
              className="mt-2 text-blue-400 hover:text-blue-300 text-sm"
            >
              + Add Another Link
            </button>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
