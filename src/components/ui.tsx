'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'
import { forwardRef } from 'react'

type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number
}

export const Reveal = forwardRef<HTMLDivElement, RevealProps>(
  ({ children, delay = 0, className, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  ),
)

Reveal.displayName = 'Reveal'

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
      {children}
    </span>
  )
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-semibold text-white md:text-4xl md:leading-[48px]">
      {children}
    </h2>
  )
}

export function PrimaryButton({
  children,
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`rounded-lg bg-primary-container px-7 py-3.5 font-semibold text-on-primary-fixed shadow-[0_8px_24px_-6px_rgba(82,183,136,0.35)] transition-all duration-300 hover:bg-primary hover:-translate-y-0.5 active:translate-y-0 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export function GhostButton({
  children,
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`rounded-lg border border-primary/30 bg-primary/5 px-7 py-3.5 font-semibold text-primary transition-all duration-300 hover:border-primary/60 hover:bg-primary/10 hover:-translate-y-0.5 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
