'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import GridSkeleton from '@/components/GridSkeleton'
import { fetchPosts, BlogPost, PaginationMeta } from '@/lib/api'

export default function CategoryPage() {
  const params = useParams()
  const category = decodeURIComponent(params?.slug as string)

  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState<PaginationMeta | null>(null)
  const [page, setPage] = useState(1)

  const loadPosts = useCallback(async () => {
    setLoading(true)
    const data = await fetchPosts({ page, limit: 12, category })
    setPosts(data.posts)
    setPagination(data.pagination)
    setLoading(false)
  }, [page, category])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  useEffect(() => {
    document.title = `${category} | LookReal Blog`
  }, [category])

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-32 md:pt-40 pb-12 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-ink/50 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="ulink hover:text-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="ulink hover:text-ink">Articles</Link>
          </nav>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-line pb-10"
          >
            <p className="eyebrow">Topic</p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] tracking-tightest text-ink">
              {category}
            </h1>
            <p className="mt-3 text-ink/60">
              {pagination ? `${pagination.totalItems} ${pagination.totalItems === 1 ? 'article' : 'articles'}` : '\u00a0'}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <GridSkeleton />
          ) : posts.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-display text-2xl text-ink">No articles on this topic yet</p>
              <p className="mt-2 text-ink/60">Check back soon for new content.</p>
              <Link href="/blog" className="mt-6 inline-flex btn-pill btn-ghost text-sm px-5 py-2.5">
                Browse all articles
              </Link>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                {posts.map((post, i) => (
                  <PostCard key={post._id} post={post} index={i} />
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
