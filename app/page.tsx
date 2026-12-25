import type { Metadata } from 'next'
import { Navbar } from '../src/components/Navbar'
import { Hero, SupportBar } from '../src/components/Hero'
import { About } from '../src/components/About'
import { Services } from '../src/components/Services'
import { Projects } from '../src/components/Projects'
import { Skills } from '../src/components/Skills'
import { Testimonials } from '../src/components/Testimonials'
import { Contact } from '../src/components/Contact'
import { Footer } from '../src/components/Footer'
import { heroImage as defaultHeroImage } from '../src/data/content'
import { getProjects, getServices, getSkills, getSiteSettings, getTestimonials } from '@/lib/data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Biruk Abrham — Graphic Designer Portfolio',
  description: 'Brand identity, visual systems, packaging, and digital design by Biruk Abrham',
}

export default async function HomePage() {
  const siteSettings = await getSiteSettings()
  const services = await getServices()
  const projects = await getProjects()
  const skills = await getSkills()
  const testimonials = await getTestimonials()

  const projectCards = projects.map((project) => ({
    id: project.id,
    title: project.title,
    category: project.category,
    description: project.description,
    tags: project.tags,
    image: project.thumbnailUrl || project.videoUrl || '',
  }))

  return (
    <>
      <Navbar />
      <main>
        <Hero
          heroTitle={siteSettings?.heroTitle ?? 'Graphic Designer & Visual Brand Architect'}
          heroSubtitle={
            siteSettings?.heroSubtitle ??
            'I craft memorable brand identities, editorial layouts, packaging, and digital visuals that help businesses stand out with clarity and style.'
          }
          heroImage={siteSettings?.heroImage ?? defaultHeroImage}
          heroCtaText={siteSettings?.heroCtaText}
          heroCtaLink={siteSettings?.heroCtaLink}
          heroSecondaryCtaText={siteSettings?.heroSecondaryCtaText}
          heroSecondaryCtaLink={siteSettings?.heroSecondaryCtaLink}
          projectsCompleted={siteSettings?.projectsCompleted}
        />
        <SupportBar />
        <About
          aboutText={
            siteSettings?.aboutText ??
            'I am Biruk Abrham, a graphic designer based in Addis Ababa, Ethiopia, blending structured visual thinking with modern aesthetics. From cohesive brand identities and logos to social campaigns and print-ready products, I turn ideas into crisp, purposeful design.'
          }
          aboutImage={siteSettings?.aboutImage ?? undefined}
        />
        <Services services={services} />
        <Projects projects={projectCards} />
        <Skills skills={skills} />
        <Testimonials testimonials={testimonials} />
        <Contact
          email={siteSettings?.email ?? 'birukabrhamet@gmail.com'}
          phone={siteSettings?.phone ?? ''}
          whatsapp={siteSettings?.whatsapp ?? ''}
        />
      </main>
      <Footer
        footerText={siteSettings?.footerText ?? 'Designing Visuals That Communicate and Endure'}
        email={siteSettings?.email ?? 'birukabrhamet@gmail.com'}
        phone={siteSettings?.phone ?? ''}
        brandName={siteSettings?.brandName ?? 'BIRUK ABRHAM'}
      />
    </>
  )
}
