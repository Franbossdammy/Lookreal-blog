'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const MAIN_SITE = process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://lookreal.beauty'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-primary/20"
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-7xl">
        <Link href="/" className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="LookReal" className="w-10 h-10 rounded-xl" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-display font-bold">LookReal</span>
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Blog</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className="hover:text-primary transition-colors font-medium">Home</Link>
          <Link href="/blog" className="hover:text-primary transition-colors font-medium">Articles</Link>
          <a href={MAIN_SITE} className="hover:text-primary transition-colors font-medium">Main Site</a>
          <motion.a
            href={`${MAIN_SITE}/#download`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary to-primary-light px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all text-sm"
          >
            Get the App
          </motion.a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              <Link href="/" onClick={() => setMobileOpen(false)} className="hover:text-primary transition-colors font-medium py-2">Home</Link>
              <Link href="/blog" onClick={() => setMobileOpen(false)} className="hover:text-primary transition-colors font-medium py-2">Articles</Link>
              <a href={MAIN_SITE} className="hover:text-primary transition-colors font-medium py-2">Main Site</a>
              <a
                href={`${MAIN_SITE}/#download`}
                className="bg-gradient-to-r from-primary to-primary-light px-6 py-2.5 rounded-full font-semibold text-center text-sm"
              >
                Get the App
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
