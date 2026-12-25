import { promises as fs } from 'fs'
import path from 'path'

export interface LocalProject {
  id: string
  title: string
  slug: string
  description: string
  category: string
  tags: string[]
  thumbnailUrl: string
  videoUrl: string | null
  duration: number | null
  cloudinaryPublicId: string | null
  featured: boolean
  order: number
  createdAt: string
  updatedAt: string
}

const DATA_DIR = path.join(process.cwd(), 'data')
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json')

async function ensureFile(): Promise<LocalProject[]> {
  try {
    const raw = await fs.readFile(PROJECTS_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(PROJECTS_FILE, '[]', 'utf8')
    return []
  }
}

async function saveAll(items: LocalProject[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(PROJECTS_FILE, JSON.stringify(items, null, 2), 'utf8')
}

export async function listLocalProjects(): Promise<LocalProject[]> {
  const items = await ensureFile()
  return items.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1
    if (a.order !== b.order) return a.order - b.order
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}

export async function getLocalProjectById(id: string): Promise<LocalProject | null> {
  const items = await ensureFile()
  return items.find((item) => item.id === id) ?? null
}

export async function createLocalProject(
  input: Omit<LocalProject, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<LocalProject> {
  const items = await ensureFile()
  const now = new Date().toISOString()
  const created: LocalProject = {
    ...input,
    id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    updatedAt: now,
  }
  items.unshift(created)
  await saveAll(items)
  return created
}

export async function updateLocalProject(
  id: string,
  updates: Partial<Omit<LocalProject, 'id' | 'createdAt'>>,
): Promise<LocalProject | null> {
  const items = await ensureFile()
  const idx = items.findIndex((item) => item.id === id)
  if (idx === -1) return null
  const updated: LocalProject = {
    ...items[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  items[idx] = updated
  await saveAll(items)
  return updated
}

export async function deleteLocalProject(id: string): Promise<boolean> {
  const items = await ensureFile()
  const next = items.filter((item) => item.id !== id)
  if (next.length === items.length) return false
  await saveAll(next)
  return true
}
