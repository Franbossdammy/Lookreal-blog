'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard, { CoverImage, AuthorLine } from '@/components/PostCard'
import { fetchPosts, fetchCategories, BlogPost } from '@/lib/api'
import { formatDate, readingTime } from '@/lib/utils'

const MAIN_SITE = process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://lookreal.beauty'
const ease = [0.22, 1, 0.36, 1] as const

export default function HomePage() {
  const [featured, setFeatured] = useState<BlogPost[]>([])
  const [latest, setLatest] = useState<BlogPost[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchPosts({ limit: 3, featured: true }), fetchPosts({ limit: 12 }), fetchCategories()])
      .then(([f, l, c]) => {
        setFeatured(f.posts)
        setLatest(l.posts)
        setCategories(c)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  // One card per title (some articles were published twice), featured first.
  // Stories with a cover photo lead the page; the rest follow in order.
  const seen = new Set<string>()
  const pool = [...featured, ...latest].filter((p) => {
    const key = p.title.trim().toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  const withCover = pool.filter((p) => p.coverImage)
  const top = [...withCover, ...pool.filter((p) => !p.coverImage)].slice(0, 3)
  const lead = top[0]
  const side = top.slice(1, 3)
  const shownIds = new Set(top.map((p) => p._id))
  const rest = pool.filter((p) => !shownIds.has(p._id)).slice(0, 6)

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Masthead */}
      <section className="pt-32 md:pt-40 pb-12 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-3xl"
          >
            <p className="eyebrow">The LookReal Blog</p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1.02] tracking-tightest text-ink">
              Beauty, wellness <span className="serif-italic text-primary">&amp;</span> the people behind them.
            </h1>
            <p className="mt-6 text-lg text-ink/60 max-w-xl leading-relaxed">
              Practical guides, honest stories and business advice for clients and beauty professionals across Nigeria.
            </p>
          </motion.div>
        </div>
      </section>

      {loading && <HomeSkeleton />}

      {/* Lead + side stories */}
      {!loading && lead && (
        <section className="px-6 lg:px-10 pb-20">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 border-t border-line pt-12">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="group lg:col-span-8"
            >
              <Link href={`/blog/${lead.slug}`} className="block">
                <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-canvas-soft">
                  <CoverImage post={lead} />
                </div>
                <p className="eyebrow !text-primary mt-6">{lead.category}</p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.75rem)] leading-[1.1] tracking-tight text-ink group-hover:text-primary transition-colors">
                  {lead.title}
                </h2>
                <p className="mt-4 text-lg text-ink/60 leading-relaxed line-clamp-3 max-w-2xl">{lead.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 text-sm text-ink/50">
                  <AuthorLine post={lead} size="md" />
                  <span>·</span>
                  <span>{formatDate(lead.publishedAt)}</span>
                  <span className="hidden sm:inline">· {readingTime(lead.content || lead.excerpt)}</span>
                </div>
              </Link>
            </motion.article>

            <div className="lg:col-span-4 flex flex-col gap-10 lg:border-l lg:border-line lg:pl-12">
              {side.map((p, i) => (
                <motion.article
                  key={p._id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.1 }}
                  className="group"
                >
                  <Link href={`/blog/${p.slug}`} className="block">
                    <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-canvas-soft">
                      <CoverImage post={p} />
                    </div>
                    <p className="eyebrow !text-primary mt-4">{p.category}</p>
                    <h3 className="mt-2 font-display text-xl leading-snug tracking-tight text-ink line-clamp-3 group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-xs text-ink/50">
                      {formatDate(p.publishedAt)} · {readingTime(p.content || p.excerpt)}
                    </p>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Topics */}
      {!loading && categories.length > 0 && (
        <section className="px-6 lg:px-10 py-14 bg-canvas-soft border-y border-line">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <p className="font-display text-2xl text-ink shrink-0">Browse by topic</p>
            <div className="flex flex-wrap gap-2.5">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/category/${encodeURIComponent(cat)}`}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-line text-ink/80 hover:bg-ink hover:text-white hover:border-ink transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest */}
      {!loading && rest.length > 0 && (
        <section className="px-6 lg:px-10 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10 gap-6">
              <div>
                <p className="eyebrow">Latest</p>
                <h2 className="mt-3 font-display text-4xl tracking-tight text-ink">Fresh from the blog</h2>
              </div>
              <Link href="/blog" className="hidden md:inline-flex btn-pill btn-ghost text-sm px-5 py-2.5">
                All articles →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {rest.map((post, i) => (
                <PostCard key={post._id} post={post} index={i} />
              ))}
            </div>
            <div className="mt-14 md:hidden">
              <Link href="/blog" className="btn-pill btn-ghost w-full">All articles →</Link>
            </div>
          </div>
        </section>
      )}

      {!loading && !lead && (
        <section className="px-6 lg:px-10 pb-24">
          <div className="max-w-7xl mx-auto border-t border-line pt-16 text-center">
            <p className="font-display text-2xl text-ink">New articles are on the way.</p>
            <p className="mt-2 text-ink/60">Check back soon.</p>
          </div>
        </section>
      )}

      {/* App CTA */}
      <section className="px-6 lg:px-10 pb-24">
        <div className="max-w-7xl mx-auto rounded-[2rem] bg-ink text-white px-8 py-14 md:px-16 md:py-20 grid md:grid-cols-12 gap-8 items-center overflow-hidden relative">
          <div className="md:col-span-8 relative">
            <p className="eyebrow !text-white/50">The LookReal app</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-tight">
              Book trusted beauty pros <span className="serif-italic text-primary-light">near you.</span>
            </h2>
            <p className="mt-4 text-white/60 max-w-lg">
              Verified vendors, secure payments held until your service is done, and chat built in.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right relative">
            <a href={`${MAIN_SITE}/#download`} className="btn-pill btn-accent">
              Download LookReal
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function HomeSkeleton() {
  return (
    <section className="px-6 lg:px-10 pb-20" aria-hidden>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 border-t border-line pt-12 animate-pulse">
        <div className="lg:col-span-8">
          <div className="aspect-[16/9] rounded-3xl bg-canvas-sand" />
          <div className="mt-6 h-3 w-24 rounded bg-canvas-sand" />
          <div className="mt-4 h-8 w-3/4 rounded bg-canvas-sand" />
          <div className="mt-3 h-4 w-2/3 rounded bg-canvas-sand" />
        </div>
        <div className="lg:col-span-4 flex flex-col gap-10">
          {[0, 1].map((i) => (
            <div key={i}>
              <div className="aspect-[16/10] rounded-2xl bg-canvas-sand" />
              <div className="mt-4 h-5 w-5/6 rounded bg-canvas-sand" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
