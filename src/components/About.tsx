'use client'

import Image from 'next/image'
import { aboutFeatures, aboutImage as defaultAboutImage } from '../data/content'
import { PrimaryButton, Reveal, SectionLabel, SectionTitle } from './ui'

interface AboutProps {
  aboutText?: string
  aboutImage?: string
}

export function About({ aboutText, aboutImage }: AboutProps) {
  const imageSrc = aboutImage ?? defaultAboutImage

  return (
    <section id="about" className="py-[120px]">
      <div className="container-main grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-20">
        <Reveal className="relative">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-primary/20 bg-surface-container">
            <Image
              src={imageSrc}
              alt="Biruk Abrham — Graphic Design Studio"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-primary/10" />
          </div>
          <div className="absolute -right-6 -top-6 hidden h-32 w-32 rounded-tr-3xl border-r-2 border-t-2 border-primary/40 md:block" />
        </Reveal>

        <Reveal delay={0.1} className="space-y-5">
          <SectionLabel>About Biruk</SectionLabel>
          <SectionTitle>Design That Speaks With Clarity</SectionTitle>
          <p className="text-lg leading-relaxed text-on-surface-variant">
            {aboutText ??
              'I am Biruk Abrham, a graphic designer based in Addis Ababa, Ethiopia, blending structured visual thinking with modern aesthetics. From cohesive brand identities and logos to social campaigns and print-ready products, I turn ideas into crisp, purposeful design.'}
          </p>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/5 px-4 py-2 font-mono text-xs uppercase tracking-widest text-primary">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Addis Ababa, Ethiopia — Open to Remote
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4">
            {aboutFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-2.5 font-semibold text-white">
                <span className="material-symbols-outlined filled text-primary">check_circle</span>
                {feature}
              </div>
            ))}
          </div>

          <div className="pt-4">
            <a href="#work">
              <PrimaryButton className="px-8 py-3.5">View My Products</PrimaryButton>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
