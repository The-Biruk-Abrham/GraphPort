'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Reveal, SectionLabel, SectionTitle } from './ui'
import { projectFilters } from '../data/content'

export interface ProjectItem {
  id: string
  title: string
  image: string
  category: string
  description?: string
  tags?: string[]
}

const PLACEHOLDER_SLOTS = [
  { slot: '01', label: 'Brand Identity Slot', category: 'Brand Identity' },
  { slot: '02', label: 'Poster & Print Slot', category: 'Posters & Print' },
  { slot: '03', label: 'Packaging Design Slot', category: 'Packaging' },
  { slot: '04', label: 'Social Campaign Slot', category: 'Social Media' },
  { slot: '05', label: 'UI & Web Visual Slot', category: 'UI & Web Graphics' },
  { slot: '06', label: 'Illustration & Logo Slot', category: 'Illustration' },
]

function isVideoSource(src: string) {
  return /\.(mp4|mov|webm|mkv|avi)(\?|#|$)/i.test(src)
}

interface ProjectsProps {
  projects?: ProjectItem[]
}

export function Projects({ projects = [] }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof projectFilters)[number]>('All Work')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filtered =
    activeFilter === 'All Work'
      ? projects
      : projects.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase())

  const remainingSlotsCount =
    activeFilter === 'All Work' ? Math.max(0, 6 - filtered.length) : 0
  const placeholderSlots = PLACEHOLDER_SLOTS.slice(
    filtered.length,
    filtered.length + remainingSlotsCount,
  )

  return (
    <section id="work" className="py-[120px]">
      <div className="container-main">
        <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <SectionLabel>Design Showcase</SectionLabel>
            <SectionTitle>Products &amp; Projects</SectionTitle>
            <p className="max-w-xl text-sm text-on-surface-variant">
              Selected graphic design work, brand systems, and visual products. New pieces added
              via the admin panel appear here automatically.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition-all ${
                  activeFilter === filter
                    ? 'bg-primary-container text-on-primary-fixed font-semibold shadow-[0_6px_18px_-4px_rgba(82,183,136,0.4)]'
                    : 'border border-white/10 bg-surface-container-low text-on-surface-variant hover:border-primary/40 hover:text-primary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                onClick={() => setSelectedProject(project)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-surface-container transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_24px_50px_-15px_rgba(82,183,136,0.2)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container-lowest">
                  {project.image && isVideoSource(project.image) ? (
                    <video
                      src={project.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-primary/40">
                      <span className="material-symbols-outlined text-5xl">image</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white opacity-0 backdrop-blur-md transition-all group-hover:opacity-100">
                    <span className="material-symbols-outlined text-lg">open_in_full</span>
                  </div>
                </div>

                <div className="p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  {project.description ? (
                    <p className="mt-2 line-clamp-2 text-sm text-on-surface-variant">
                      {project.description}
                    </p>
                  ) : null}
                </div>
              </motion.article>
            ))}

            {placeholderSlots.map((item, i) => (
              <motion.div
                key={`slot-${item.slot}`}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group relative flex aspect-[4/4.4] flex-col justify-between rounded-2xl border border-dashed border-primary/25 bg-surface-container-low/60 p-7 transition-all duration-300 hover:border-primary/50 hover:bg-surface-container/80"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-primary/70">
                    SLOT {item.slot}
                  </span>
                  <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                    Coming Soon
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 text-primary/70 transition-transform duration-300 group-hover:scale-110">
                    <span className="material-symbols-outlined text-3xl">add_photo_alternate</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white/90">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-on-surface-variant">
                    Reserved space for upcoming design product
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-4 font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                  <span>{item.category}</span>
                  <span className="text-primary/60">Admin Ready</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && activeFilter !== 'All Work' ? (
          <div className="mt-10 rounded-2xl border border-dashed border-primary/25 bg-surface-container-low/60 p-10 text-center">
            <p className="font-display text-lg text-white">
              No products in &ldquo;{activeFilter}&rdquo; yet
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              Upload a project under this category from the admin panel to display it here.
            </p>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-primary/30 bg-surface-container shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <div className="relative aspect-[16/10] w-full bg-black">
                {selectedProject.image && isVideoSource(selectedProject.image) ? (
                  <video
                    src={selectedProject.image}
                    controls
                    autoPlay
                    className="h-full w-full object-contain"
                  />
                ) : selectedProject.image ? (
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-contain"
                  />
                ) : null}
              </div>

              <div className="p-6 sm:p-8">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  {selectedProject.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                {selectedProject.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                    {selectedProject.description}
                  </p>
                ) : null}
                {selectedProject.tags?.length ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
