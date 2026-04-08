'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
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

  // Initialize from URL params
  useEffect(() => {
    const cat = searchParams?.get('category') || ''
    const kw = searchParams?.get('keyword') || ''
    const q = searchParams?.get('search') || ''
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
    })
    setPosts(data.posts)
    setPagination(data.pagination)
    setLoading(false)
  }, [page, activeCategory, activeKeyword, searchQuery])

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
    setPage(1)
  }

  const hasFilters = activeCategory || activeKeyword || searchQuery

  return (
    <main className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-60" />
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-primary-light/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <Navbar />

      {/* Header */}
      <section className="relative pt-32 pb-8 px-6">
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              All <span className="text-gradient">Articles</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Explore our collection of articles on beauty, wellness, services, and entrepreneurship.
            </p>
          </motion.div>

          {/* Search */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-xl mx-auto mb-8"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-full px-6 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary/20 hover:bg-primary/30 rounded-full p-2.5 transition-colors">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </motion.form>

          {/* Categories */}
          {categories.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2 justify-center mb-6"
            >
              <button
                onClick={() => { setActiveCategory(''); setPage(1) }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  !activeCategory
                    ? 'bg-primary text-white'
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(activeCategory === cat ? '' : cat); setPage(1) }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          )}

          {/* Keywords */}
          {keywords.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="flex flex-wrap gap-2 justify-center mb-8"
            >
              {keywords.slice(0, 20).map((kw) => (
                <button
                  key={kw}
                  onClick={() => {
                    setActiveKeyword(activeKeyword === kw ? '' : kw)
                    setPage(1)
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                    activeKeyword === kw
                      ? 'border-primary text-primary bg-primary/10'
                      : 'border-slate-700 text-slate-400 hover:border-slate-500'
                  }`}
                >
                  #{kw}
                </button>
              ))}
            </motion.div>
          )}

          {/* Active filters */}
          {hasFilters && (
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-sm text-slate-400">Filters:</span>
              {activeCategory && (
                <span className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {activeCategory}
                  <button onClick={() => { setActiveCategory(''); setPage(1) }} className="hover:text-white">&times;</button>
                </span>
              )}
              {activeKeyword && (
                <span className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                  #{activeKeyword}
                  <button onClick={() => { setActiveKeyword(''); setPage(1) }} className="hover:text-white">&times;</button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                  &ldquo;{searchQuery}&rdquo;
                  <button onClick={() => { setSearchQuery(''); setSearchInput(''); setPage(1) }} className="hover:text-white">&times;</button>
                </span>
              )}
              <button onClick={clearFilters} className="text-xs text-slate-500 hover:text-primary ml-2">
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Posts Grid */}
      <section className="relative pb-20 px-6">
        <div className="container mx-auto max-w-7xl relative z-10">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20">
              <svg className="w-16 h-16 text-slate-700 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <h3 className="text-xl font-bold mb-2">No articles found</h3>
              <p className="text-slate-400 mb-6">Try adjusting your search or filters.</p>
              {hasFilters && (
                <button onClick={clearFilters} className="text-primary hover:underline font-medium">
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <>
              {pagination && (
                <p className="text-sm text-slate-500 mb-6">
                  Showing {posts.length} of {pagination.totalItems} articles
                </p>
              )}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
