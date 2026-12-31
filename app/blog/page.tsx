'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import GridSkeleton from '@/components/GridSkeleton'
import { fetchPosts, fetchCategories, fetchKeywords, BlogPost, PaginationMeta } from '@/lib/api'

export default function BlogListingPage() {
  const searchParams = useSearchParams()

  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState<PaginationMeta | null>(null)
  const [page, setPage] = useState(1)
  const [categories, setCategories] = useState<string[]>([])
  const [keywords, setKeywords] = useState<string[]>([])
  const [activeCategory, setActiveCategory] = useState('')
  const [activeKeyword, setActiveKeyword] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [featuredOnly, setFeaturedOnly] = useState(false)

  // Initialize from URL params
  useEffect(() => {
    const cat = searchParams?.get('category') || ''
    const kw = searchParams?.get('keyword') || ''
    const q = searchParams?.get('search') || ''
    setFeaturedOnly(searchParams?.get('featured') === 'true')
    setActiveCategory(cat)
    setActiveKeyword(kw)
    setSearchQuery(q)
    setSearchInput(q)
  }, [searchParams])

  useEffect(() => {
    fetchCategories().then(setCategories)
    fetchKeywords().then(setKeywords)
  }, [])

  const loadPosts = useCallback(async () => {
    setLoading(true)
    const data = await fetchPosts({
      page,
      limit: 12,
      category: activeCategory,
      keyword: activeKeyword,
      search: searchQuery,
      featured: featuredOnly,
    })
    setPosts(data.posts)
    setPagination(data.pagination)
    setLoading(false)
  }, [page, activeCategory, activeKeyword, searchQuery, featuredOnly])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchQuery(searchInput)
    setPage(1)
  }

  const clearFilters = () => {
    setActiveCategory('')
    setActiveKeyword('')
    setSearchQuery('')
    setSearchInput('')
    setFeaturedOnly(false)
    setPage(1)
  }

  const hasFilters = activeCategory || activeKeyword || searchQuery || featuredOnly

  const chip = (active: boolean) =>
    `px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
      active ? 'bg-ink text-white border-ink' : 'bg-white text-ink/70 border-line hover:border-ink hover:text-ink'
    }`

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-32 md:pt-40 pb-10 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
          >
            <div className="max-w-2xl">
              <p className="eyebrow">All articles</p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] tracking-tightest text-ink">
                Read, learn, <span className="serif-italic text-primary">glow.</span>
              </h1>
              <p className="mt-4 text-lg text-ink/60">
                Every guide and story on beauty, wellness and growing a beauty business.
              </p>
            </div>

            <form onSubmit={handleSearch} className="w-full lg:w-[380px]" role="search">
              <label htmlFor="search" className="sr-only">Search articles</label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-5.2-5.2m2.2-5.3a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" />
                </svg>
                <input
                  id="search"
                  type="search"
                  placeholder="Search articles"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="field !rounded-full pl-11 pr-24"
                />
                <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 btn-pill btn-primary text-sm px-4 py-2">
                  Search
                </button>
              </div>
            </form>
          </motion.div>

          {/* Categories */}
          {categories.length > 0 && (
            <div className="mt-10 pt-8 border-t border-line flex flex-wrap gap-2">
              <button onClick={() => { setActiveCategory(''); setPage(1) }} className={chip(!activeCategory)}>
                All topics
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(activeCategory === cat ? '' : cat); setPage(1) }}
                  className={chip(activeCategory === cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Keywords */}
          {keywords.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {keywords.slice(0, 16).map((kw) => (
                <button
                  key={kw}
                  onClick={() => { setActiveKeyword(activeKeyword === kw ? '' : kw); setPage(1) }}
                  className={`text-xs transition-colors ${activeKeyword === kw ? 'text-primary font-semibold' : 'text-ink/50 hover:text-ink'}`}
                >
                  #{kw}
                </button>
              ))}
            </div>
          )}

          {/* Active filters */}
          {hasFilters && (
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-ink/50">Showing:</span>
              {featuredOnly && (
                <FilterTag label="Featured" onClear={() => { setFeaturedOnly(false); setPage(1) }} />
              )}
              {activeCategory && (
                <FilterTag label={activeCategory} onClear={() => { setActiveCategory(''); setPage(1) }} />
              )}
              {activeKeyword && (
                <FilterTag label={`#${activeKeyword}`} onClear={() => { setActiveKeyword(''); setPage(1) }} />
              )}
              {searchQuery && (
                <FilterTag label={`“${searchQuery}”`} onClear={() => { setSearchQuery(''); setSearchInput(''); setPage(1) }} />
              )}
              <button onClick={clearFilters} className="text-ink/50 hover:text-primary ml-1 ulink">Clear all</button>
            </div>
          )}
        </div>
      </section>

      {/* Posts */}
      <section className="pb-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <GridSkeleton />
          ) : posts.length === 0 ? (
            <div className="text-center py-24 border-t border-line">
              <p className="font-display text-2xl text-ink">No articles found</p>
              <p className="mt-2 text-ink/60">Try a different search or topic.</p>
              {hasFilters && (
                <button onClick={clearFilters} className="mt-6 btn-pill btn-ghost text-sm px-5 py-2.5">
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <>
              {pagination && (
                <p className="text-sm text-ink/50 mb-8">
                  {pagination.totalItems} {pagination.totalItems === 1 ? 'article' : 'articles'}
                </p>
              )}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                {posts.map((post, index) => (
                  <PostCard key={post._id} post={post} index={index} />
                ))}
              </div>
              {pagination && (
                <Pagination
                  pagination={pagination}
                  currentPage={page}
                  onPageChange={(p) => {
                    setPage(p)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                />
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}

function FilterTag({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-canvas-sand text-ink px-3 py-1 rounded-full">
      {label}
      <button onClick={onClear} aria-label={`Remove ${label}`} className="text-ink/50 hover:text-ink">×</button>
    </span>
  )
}
