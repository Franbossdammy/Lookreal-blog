'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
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

  return (
    <main className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-60" />

      <Navbar />

      <section className="relative pt-32 pb-8 px-6">
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <span className="inline-block text-primary text-sm font-semibold mb-4 bg-primary/10 px-4 py-1.5 rounded-full">
              Category
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {category}
            </h1>
            <p className="text-lg text-slate-300">
              {pagination ? `${pagination.totalItems} articles` : 'Loading...'}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative pb-20 px-6">
        <div className="container mx-auto max-w-7xl relative z-10">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-xl font-bold mb-2">No articles in this category</h3>
              <p className="text-slate-400">Check back soon for new content.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
