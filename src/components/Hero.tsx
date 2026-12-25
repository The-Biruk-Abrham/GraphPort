'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { heroImage as defaultHeroImage } from '../data/content'
import { GhostButton, PrimaryButton, Reveal, SectionLabel } from './ui'
import { AnimatedCounter } from './ui/AnimatedCounter'

interface HeroProps {
  heroTitle?: string
  heroSubtitle?: string
  heroImage?: string
  heroCtaText?: string | null
  heroCtaLink?: string | null
  heroSecondaryCtaText?: string | null
  heroSecondaryCtaLink?: string | null
  projectsCompleted?: number | null
}

export function Hero({
  heroTitle,
  heroSubtitle,
  heroImage,
  heroCtaText,
  heroCtaLink,
  heroSecondaryCtaText,
  heroSecondaryCtaLink,
  projectsCompleted,
}: HeroProps) {
  const bannerImage = heroImage ?? defaultHeroImage

  return (
    <header
      id="home"
      className="hero-grid relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(116,198,157,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(82,183,136,0.08),transparent_45%)]" />
        <div className="cinematic-overlay absolute inset-0" />
      </div>

      <div className="container-main relative z-10 grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
        <Reveal className="space-y-8">
          <SectionLabel>Graphic Designer · Visual Studio</SectionLabel>
          <h1 className="font-display text-[44px] font-bold leading-[1.08] tracking-[-0.02em] text-white md:text-[64px] md:leading-[1.06]">
            {heroTitle ?? 'Graphic Designer & Visual Brand Architect'}
          </h1>
          <p className="max-w-lg text-lg leading-7 text-on-surface-variant">
            {heroSubtitle ??
              'I craft memorable brand identities, editorial layouts, packaging, and digital visuals that help businesses stand out with clarity and style.'}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href={heroCtaLink || '#work'} className="group">
              <PrimaryButton className="green-glow flex items-center gap-2">
                {heroCtaText || 'Explore Products'}
                <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </PrimaryButton>
            </a>
            <a href={heroSecondaryCtaLink || '#contact'}>
              <GhostButton>{heroSecondaryCtaText || 'Get in Touch'}</GhostButton>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative mt-10 md:mt-0 w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[390px] mx-auto">
          {/* Breathing faded-green ambient glow */}
          <motion.div
            animate={{ opacity: [0.35, 0.6, 0.35], scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-6 rounded-[36px] bg-primary/20 blur-3xl"
          />

          {/* Offset layered graphic-design accent frame */}
          <div className="pointer-events-none absolute inset-0 -rotate-3 rounded-[28px] border border-primary/25 bg-primary/[0.04]" />

          {/* Main Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[4/5] overflow-hidden rounded-[28px] border border-primary/40 bg-surface-container shadow-[0_28px_70px_-15px_rgba(0,0,0,0.9),0_0_50px_-12px_rgba(116,198,157,0.3)]"
          >
            <Image
              src={bannerImage}
              alt="Biruk Abrham — Graphic Designer"
              fill
              priority
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-white/75">
              <span>PORTFOLIO // 2026</span>
              <span className="text-primary">ADDIS ABABA</span>
            </div>
          </motion.div>

          {/* Top-right floating status pill */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -right-3 -top-3 flex items-center gap-2 rounded-full border border-primary/35 px-4 py-2 shadow-xl"
          >
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-white">
              Available
            </span>
          </motion.div>

          {/* Bottom-left floating studio badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -bottom-5 -left-5 rounded-2xl border border-primary/30 p-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-container text-on-primary-fixed shadow-[0_6px_18px_-4px_rgba(82,183,136,0.5)]">
                <span className="material-symbols-outlined">palette</span>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  Design Focus
                </div>
                <div className="font-display text-lg font-semibold text-white">
                  {projectsCompleted ? <AnimatedCounter value={projectsCompleted} /> : 'Brand & Print'}
                </div>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </header>
  )
}

export function SupportBar() {
  const items = [
    'BRAND IDENTITY',
    'PRINT & PACKAGING',
    'EDITORIAL LAYOUT',
    'SOCIAL & DIGITAL GRAPHICS',
  ]

  return (
    <div className="border-y border-primary/10 bg-surface-container-lowest py-8">
      <div className="container-main flex flex-wrap items-center justify-between gap-6 text-primary/70">
        {items.map((item) => (
          <span key={item} className="font-mono text-xs tracking-[0.2em]">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
