import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  deleteLocalProject,
  getLocalProjectById,
  updateLocalProject,
} from '@/lib/local-projects'
import { projectSchema } from '@/lib/validators'

type Context = { params: Promise<{ id: string }> }

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params
  if (prisma) {
    try {
      const project = await prisma.project.findUnique({ where: { id } })
      if (project) return NextResponse.json(project)
    } catch (err) {
      console.warn('GET /api/projects/[id] fallback:', err instanceof Error ? err.message : err)
    }
  }
  const project = await getLocalProjectById(id)
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(project)
}

export async function PUT(request: Request, context: Context) {
  const { id } = await context.params
  const body = await request.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Invalid body' }, { status: 400 })

  const parsed = projectSchema.innerType().partial().safeParse(body)
  if (!parsed.success) {
    const err = parsed.error.flatten().formErrors.join(', ')
    return NextResponse.json({ error: err || 'Validation failed' }, { status: 400 })
  }

  const data = parsed.data

  if (prisma) {
    try {
      const updated = await prisma.project.update({
        where: { id },
        data: {
          ...(data.title !== undefined ? { title: data.title } : {}),
          ...(data.slug !== undefined ? { slug: data.slug } : {}),
          ...(data.description !== undefined ? { description: data.description } : {}),
          ...(data.category !== undefined ? { category: data.category } : {}),
          ...(data.tags !== undefined ? { tags: data.tags } : {}),
          ...(data.thumbnailUrl !== undefined || data.thumbnail !== undefined
            ? { thumbnailUrl: data.thumbnailUrl ?? data.thumbnail ?? '' }
            : {}),
          ...(data.videoUrl !== undefined ? { videoUrl: data.videoUrl } : {}),
          ...(data.cloudinaryPublicId !== undefined || data.cloudinaryId !== undefined
            ? { cloudinaryPublicId: data.cloudinaryPublicId ?? data.cloudinaryId ?? null }
            : {}),
          ...(data.duration !== undefined ? { duration: data.duration } : {}),
          ...(data.featured !== undefined ? { featured: data.featured } : {}),
          ...(data.order !== undefined ? { order: data.order } : {}),
        },
      })
      return NextResponse.json(updated)
    } catch (err) {
      console.warn('PUT /api/projects/[id] fallback:', err instanceof Error ? err.message : err)
    }
  }

  const updated = await updateLocalProject(id, {
    ...(data.title !== undefined ? { title: data.title } : {}),
    ...(data.slug !== undefined ? { slug: data.slug } : {}),
    ...(data.description !== undefined ? { description: data.description } : {}),
    ...(data.category !== undefined ? { category: data.category } : {}),
    ...(data.tags !== undefined ? { tags: data.tags } : {}),
    ...(data.thumbnailUrl !== undefined || data.thumbnail !== undefined
      ? { thumbnailUrl: data.thumbnailUrl ?? data.thumbnail ?? '' }
      : {}),
    ...(data.videoUrl !== undefined ? { videoUrl: data.videoUrl } : {}),
    ...(data.featured !== undefined ? { featured: data.featured } : {}),
    ...(data.order !== undefined ? { order: data.order } : {}),
  })
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(updated)
}

export async function DELETE(_request: Request, context: Context) {
  const { id } = await context.params
  if (prisma) {
    try {
      await prisma.project.delete({ where: { id } })
      return NextResponse.json({ success: true })
    } catch (err) {
      console.warn('DELETE /api/projects/[id] fallback:', err instanceof Error ? err.message : err)
    }
  }
  const deleted = await deleteLocalProject(id)
  if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ success: true })
}
