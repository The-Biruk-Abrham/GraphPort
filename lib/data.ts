import { prisma } from './prisma'
import { listLocalProjects } from './local-projects'

export async function getSiteSettings() {
  if (!prisma) return null
  try {
    return await prisma.siteSettings.findFirst()
  } catch (err) {
    console.warn('getSiteSettings fallback:', err instanceof Error ? err.message : err)
    return null
  }
}

export async function getServices() {
  if (!prisma) return []
  try {
    return await prisma.service.findMany({ orderBy: [{ order: 'asc' }, { title: 'asc' }] })
  } catch (err) {
    console.warn('getServices fallback:', err instanceof Error ? err.message : err)
    return []
  }
}

export async function getProjects() {
  if (!prisma) return listLocalProjects()
  try {
    return await prisma.project.findMany({
      orderBy: [{ featured: 'desc' }, { order: 'asc' }, { createdAt: 'desc' }],
    })
  } catch (err) {
    console.warn('getProjects falling back to local store:', err instanceof Error ? err.message : err)
    return listLocalProjects()
  }
}

export async function getSkills() {
  if (!prisma) return []
  try {
    return await prisma.skill.findMany({ orderBy: [{ order: 'asc' }, { percentage: 'desc' }] })
  } catch (err) {
    console.warn('getSkills fallback:', err instanceof Error ? err.message : err)
    return []
  }
}

export async function getTestimonials() {
  if (!prisma) return []
  try {
    return await prisma.testimonial.findMany({ orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }] })
  } catch (err) {
    console.warn('getTestimonials fallback:', err instanceof Error ? err.message : err)
    return []
  }
}
