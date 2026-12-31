'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'

const MAIN_SITE = process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://lookreal.beauty'

const LINKS: Array<{ href: string; label: string; external?: boolean }> = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'All articles' },
  { href: MAIN_SITE, label: 'LookReal app', external: true },
  { href: `${MAIN_SITE}/contact`, label: 'Contact', external: true },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 12))

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'bg-white/85 backdrop-blur-xl border-b border-line'
            : 'bg-white/0 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="LookReal Blog home">
            <img
              src="/assets/logo.png"
              alt="LookReal"
              width={36}
              height={36}
              className="w-9 h-9 rounded-xl transition-transform group-hover:scale-105"
            />
            <span className="font-display text-[1.4rem] font-semibold tracking-tight text-ink">lookreal</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50 border border-line rounded-full px-2 py-0.5">
              Blog
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noopener noreferrer' : undefined}
                className="text-[0.92rem] text-ink/70 hover:text-ink transition-colors ulink"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <a href={`${MAIN_SITE}/#download`} className="btn-pill btn-primary text-[0.9rem] px-5 py-2.5">
              Get the app
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="lg:hidden w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              {open ? <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" /> : <path d="M4 8h16M4 16h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 300 }}
              className="fixed top-0 inset-x-0 z-40 bg-white border-b border-line lg:hidden pt-20 pb-8 px-6"
            >
              <nav className="flex flex-col">
                {LINKS.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setOpen(false)}
                    className="py-4 border-b border-line/70 text-xl font-display text-ink"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <a href={`${MAIN_SITE}/#download`} className="btn-pill btn-primary w-full mt-6">
                Get the app
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
