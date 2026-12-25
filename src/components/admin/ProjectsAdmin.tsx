'use client'

import { useState } from 'react'
import { projectFilters } from '@/src/data/content'

interface ProjectItem {
  id: string
  title: string
  slug?: string
  description?: string
  category?: string
  tags?: string[]
  thumbnailUrl?: string
  videoUrl?: string | null
  duration?: number | null
  featured?: boolean
  order?: number
}

const CATEGORIES = projectFilters.filter((f) => f !== 'All Work')

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function Projects({ initialProjects }: { initialProjects: ProjectItem[] }) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects || [])
  const [creating, setCreating] = useState(false)
  const [titleValue, setTitleValue] = useState('')
  const [slugValue, setSlugValue] = useState('')
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setUploadError(null)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: fd,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Upload failed')
      }
      setThumbnailUrl(data.url)
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const fd = new FormData(form)
    const videoUrl = fd.get('videoUrl')?.toString().trim()
    const payload = {
      title: fd.get('title')?.toString() ?? '',
      slug: fd.get('slug')?.toString() ?? '',
      description: fd.get('description')?.toString() ?? '',
      category: fd.get('category')?.toString() ?? 'Brand Identity',
      thumbnailUrl: thumbnailUrl.trim(),
      videoUrl: videoUrl ? videoUrl : null,
      tags: fd
        .get('tags')
        ?.toString()
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      featured: fd.get('featured') === 'on',
      order: fd.get('order') ? Number(fd.get('order')) : 0,
    }

    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      const created = await res.json()
      setProjects((p) => [created, ...p])
      form.reset()
      setTitleValue('')
      setSlugValue('')
      setThumbnailUrl('')
      setUploadError(null)
      setCreating(false)
    } else {
      const body = await res.json().catch(() => ({}))
      alert(body.error || 'Unable to create project')
    }
  }

  async function remove(id: string) {
    if (!confirm('Delete this project?')) return
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    if (res.ok) setProjects((p) => p.filter((x) => x.id !== id))
    else alert('Delete failed')
  }

  async function update(id: string, updates: Partial<ProjectItem>) {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
    if (res.ok) {
      const upd = await res.json()
      setProjects((p) => p.map((x) => (x.id === id ? upd : x)))
    } else {
      alert('Update failed')
    }
  }

  const inputClass =
    'w-full rounded-lg border border-white/10 bg-black/60 px-3.5 py-2.5 text-sm text-white outline-none focus:border-primary'

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-on-surface-variant">
          Every product or design project you publish here automatically appears in the portfolio grid.
        </p>
        <button
          className="rounded-lg bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary-fixed transition-colors hover:bg-primary"
          onClick={() => setCreating((c) => !c)}
        >
          {creating ? 'Cancel' : '+ New Product / Project'}
        </button>
      </div>

      {creating && (
        <form onSubmit={create} className="glass-panel mb-8 space-y-4 rounded-2xl p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              name="title"
              placeholder="Project / Product Title"
              required
              value={titleValue}
              onChange={(e) => {
                setTitleValue(e.target.value)
                setSlugValue(toSlug(e.target.value))
              }}
              className={inputClass}
            />
            <input
              name="slug"
              placeholder="url-friendly-slug"
              required
              value={slugValue}
              onChange={(e) => setSlugValue(e.target.value)}
              className={inputClass}
            />
            <select name="category" required className={inputClass} defaultValue={CATEGORIES[0]}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-surface-container text-white">
                  {cat}
                </option>
              ))}
            </select>
            <input
              name="order"
              placeholder="Display order (0, 1, 2...)"
              type="number"
              defaultValue={0}
              className={inputClass}
            />

            <div className="md:col-span-2 rounded-xl border border-dashed border-primary/35 bg-black/40 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">Upload Local Design Image</div>
                  <div className="text-xs text-on-surface-variant">
                    PNG, JPG, WEBP, GIF, or SVG (max 10 MB) — or paste an image URL below
                  </div>
                </div>
                <label className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-primary-container px-4 py-2 text-xs font-semibold text-on-primary-fixed transition-colors hover:bg-primary">
                  {uploading ? 'Uploading...' : 'Choose Image File'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                </label>
              </div>
              {uploadError ? <p className="mt-2 text-xs text-red-400">{uploadError}</p> : null}
              {thumbnailUrl ? (
                <div className="mt-3 flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbnailUrl}
                    alt="Uploaded preview"
                    className="h-14 w-20 rounded border border-white/15 object-cover"
                  />
                  <span className="truncate font-mono text-xs text-primary">{thumbnailUrl}</span>
                </div>
              ) : null}
            </div>

            <input
              name="thumbnailUrl"
              type="text"
              placeholder="Design Image URL or /uploads/... path"
              required
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              className={inputClass}
            />
            <input
              name="videoUrl"
              type="url"
              placeholder="Optional Motion/Video URL (https://...)"
              className={inputClass}
            />
            <input
              name="tags"
              placeholder="Tags (e.g. Branding, Print, Illustrator)"
              className={`${inputClass} md:col-span-2`}
            />
            <label className="flex items-center gap-2 text-sm text-on-surface-variant">
              <input name="featured" type="checkbox" className="accent-primary-container" />
              Featured in grid
            </label>
          </div>
          <textarea
            name="description"
            placeholder="Project description (min 10 characters)"
            required
            rows={3}
            className={inputClass}
          />
          <div>
            <button
              type="submit"
              disabled={uploading}
              className="rounded-lg bg-primary-container px-5 py-2.5 text-sm font-semibold text-on-primary-fixed hover:bg-primary disabled:opacity-60"
            >
              Publish to Grid
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-3">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="glass-panel flex items-center justify-between rounded-xl p-4"
          >
            <div>
              <div className="font-semibold text-white">{proj.title}</div>
              <div className="font-mono text-xs text-primary">
                {proj.category} • {proj.slug}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const newTitle = prompt('Title', proj.title) || proj.title
                  update(proj.id, { title: newTitle })
                }}
                className="rounded border border-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:border-primary/40 hover:text-primary"
              >
                Edit
              </button>
              <button
                onClick={() => remove(proj.id)}
                className="rounded border border-red-400/20 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-400/10"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
