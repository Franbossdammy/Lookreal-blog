'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard from '@/components/PostCard'
import { fetchPosts, fetchCategories, BlogPost } from '@/lib/api'

export default function HomePage() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([])
  const [latestPosts, setLatestPosts] = useState<BlogPost[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [featuredData, latestData, cats] = await Promise.all([
        fetchPosts({ limit: 3, featured: true }),
        fetchPosts({ limit: 6 }),
        fetchCategories(),
      ])
      setFeaturedPosts(featuredData.posts)
      setLatestPosts(latestData.posts)
      setCategories(cats)
      setLoading(false)
    }
    load()
  }, [])

  return (
    <main className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
      {/* Background effects */}
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-60" />
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-primary-light/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-primary text-sm font-semibold mb-4 bg-primary/10 px-4 py-1.5 rounded-full">
              LookReal Blog
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              Insights for the{' '}
              <span className="text-gradient">Modern</span>{' '}
              Lifestyle
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Discover tips, stories, and expert advice on beauty, wellness, services,
              and building your brand. Powered by the LookReal community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/blog"
                  className="inline-block bg-gradient-to-r from-primary to-primary-light px-8 py-3.5 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  Browse Articles
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/blog?featured=true"
                  className="inline-block bg-slate-800/50 border border-slate-700 px-8 py-3.5 rounded-full font-semibold hover:border-primary/50 transition-all"
                >
                  Featured Stories
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="relative pb-16 px-6">
          <div className="container mx-auto max-w-7xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl font-display font-bold mb-2">Explore Topics</h2>
              <p className="text-slate-400">Find articles that match your interests</p>
            </motion.div>
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat, i) => (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/blog?category=${encodeURIComponent(cat)}`}
                    className="inline-block px-5 py-2.5 rounded-full text-sm font-medium bg-slate-800/50 border border-slate-700 hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all"
                  >
                    {cat}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Posts */}
      {!loading && featuredPosts.length > 0 && (
        <section className="relative py-16 px-6">
          <div className="container mx-auto max-w-7xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-10"
            >
              <div>
                <h2 className="text-3xl font-display font-bold">Featured Stories</h2>
                <p className="text-slate-400 mt-1">Handpicked articles from our editors</p>
              </div>
              <Link
                href="/blog?featured=true"
                className="hidden md:inline-block text-primary hover:underline font-medium text-sm"
              >
                View all featured &rarr;
              </Link>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, i) => (
                <PostCard key={post._id} post={post} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Posts */}
      {!loading && latestPosts.length > 0 && (
        <section className="relative py-16 px-6">
          <div className="container mx-auto max-w-7xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-10"
            >
              <div>
                <h2 className="text-3xl font-display font-bold">Latest Articles</h2>
                <p className="text-slate-400 mt-1">Fresh content from the community</p>
              </div>
              <Link
                href="/blog"
                className="hidden md:inline-block text-primary hover:underline font-medium text-sm"
              >
                View all articles &rarr;
              </Link>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post, i) => (
                <PostCard key={post._id} post={post} index={i} />
              ))}
            </div>
            <div className="text-center mt-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/blog"
                  className="inline-block bg-gradient-to-r from-primary to-primary-light px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  See All Articles
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Loading State */}
      {loading && (
        <section className="relative py-20 px-6">
          <div className="flex justify-center">
            <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        </section>
      )}

      {/* Newsletter / CTA */}
      <section className="relative py-20 px-6">
        <div className="container mx-auto max-w-3xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/20 to-primary-light/10 border border-primary/30 rounded-3xl p-10 md:p-14 text-center backdrop-blur-sm"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Never Miss a Story
            </h2>
            <p className="text-slate-300 mb-8 max-w-lg mx-auto">
              Download the LookReal app to get personalized content, book services,
              and shop from local vendors.
            </p>
            <motion.a
              href={`${process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://lookreal.beauty'}/#download`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-primary to-primary-light px-8 py-3.5 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              Download LookReal
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
