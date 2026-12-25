import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createLocalProject, listLocalProjects } from '@/lib/local-projects'
import { projectSchema } from '@/lib/validators'

export async function GET() {
  if (!prisma) {
    const projects = await listLocalProjects()
    return NextResponse.json(projects, { status: 200 })
  }
  try {
    const projects = await prisma.project.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json(projects)
  } catch (err) {
    console.warn('GET /api/projects fallback to local:', err instanceof Error ? err.message : err)
    const projects = await listLocalProjects()
    return NextResponse.json(projects, { status: 200 })
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Invalid body' }, { status: 400 })

  const parsed = projectSchema.safeParse(body)
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    const firstFieldError = Object.entries(fieldErrors)
      .flatMap(([field, msgs]) => (msgs ? msgs.map((m) => `${field}: ${m}`) : []))
      .join(', ')
    const err = parsed.error.flatten().formErrors.join(', ') || firstFieldError
    return NextResponse.json({ error: err || 'Validation failed' }, { status: 400 })
  }

  const data = parsed.data

  if (prisma) {
    try {
      const created = await prisma.project.create({
        data: {
          title: data.title,
          slug: data.slug,
          description: data.description,
          category: data.category,
          tags: data.tags ?? [],
          thumbnailUrl: data.thumbnailUrl ?? data.thumbnail ?? '',
          videoUrl: data.videoUrl ?? null,
          cloudinaryPublicId: data.cloudinaryPublicId ?? data.cloudinaryId ?? null,
          duration: data.duration ?? null,
          featured: data.featured ?? false,
          order: data.order ?? 0,
        },
      })
      return NextResponse.json(created, { status: 201 })
    } catch (err) {
      console.warn('POST /api/projects fallback to local:', err instanceof Error ? err.message : err)
    }
  }

  const created = await createLocalProject({
    title: data.title,
    slug: data.slug,
    description: data.description,
    category: data.category,
    tags: data.tags ?? [],
    thumbnailUrl: data.thumbnailUrl ?? data.thumbnail ?? '',
    videoUrl: data.videoUrl ?? null,
    cloudinaryPublicId: data.cloudinaryPublicId ?? data.cloudinaryId ?? null,
    duration: data.duration ?? null,
    featured: data.featured ?? false,
    order: data.order ?? 0,
  })
  return NextResponse.json(created, { status: 201 })
}
