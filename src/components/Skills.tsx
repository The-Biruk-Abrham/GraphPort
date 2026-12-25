'use client'

import { motion } from 'framer-motion'
import { skills as defaultSkills, software } from '../data/content'
import { Reveal, SectionLabel, SectionTitle } from './ui'

interface SkillItem {
  id: string
  name: string
  percentage: number
}

interface SkillsProps {
  skills?: SkillItem[]
}

export function Skills({ skills }: SkillsProps) {
  const visibleSkills =
    skills?.length ? skills : defaultSkills.map((skill) => ({ id: skill.name, name: skill.name, percentage: skill.value }))

  return (
    <section id="skills" className="bg-surface-container py-[120px]">
      <div className="container-main grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-20">
        <Reveal className="space-y-4">
          <SectionLabel>Creative Toolkit</SectionLabel>
          <SectionTitle>Design &amp; Software Mastery</SectionTitle>
          <p className="text-on-surface-variant">
            Combining industry-standard design software with strong grid systems, typography, and
            brand strategy to deliver pixel-sharp digital and print-ready artwork.
          </p>

          <div className="space-y-7 pt-6">
            {visibleSkills.map((skill, i) => (
              <div key={skill.name}>
                <div className="mb-2 flex justify-between font-mono text-xs uppercase tracking-widest">
                  <span className="text-on-surface">{skill.name}</span>
                  <span className="text-primary">{skill.percentage}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: [0.65, 0, 0.35, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-primary-container to-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-2 gap-5">
          {software.map((item) => (
            <div
              key={item.name}
              className={`glass-panel group rounded-2xl p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 ${'offset' in item && item.offset ? 'mt-8' : ''}`}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 font-display text-xl font-bold text-primary transition-colors group-hover:bg-primary-container group-hover:text-on-primary-fixed">
                {item.code}
              </div>
              <div className="font-mono text-xs font-semibold tracking-widest text-white">
                {item.name}
              </div>
              <div className="mt-1 text-xs text-on-surface-variant">{item.subtitle}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
