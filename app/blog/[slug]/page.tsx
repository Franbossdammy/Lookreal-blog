'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard from '@/components/PostCard'
import { fetchPostBySlug, fetchPosts, addReaction, addComment, BlogPost } from '@/lib/api'
import { formatDate, readingTime } from '@/lib/utils'

const reactionEmojis = {
  like: { emoji: '\ud83d\udc4d', label: 'Like' },
  love: { emoji: '\u2764\ufe0f', label: 'Love' },
  insightful: { emoji: '\ud83d\udca1', label: 'Insightful' },
  helpful: { emoji: '\ud83d\ude4c', label: 'Helpful' },
}

export default function BlogPostPage() {
  const params = useParams()
  const slug = params?.slug as string

  const [post, setPost] = useState<BlogPost | null>(null)
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [commentText, setCommentText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (slug) loadPost()
  }, [slug])

  const loadPost = async () => {
    setLoading(true)
    setError('')
    const data = await fetchPostBySlug(slug)
    if (data) {
      setPost(data)
      // Load related posts by same category
      const related = await fetchPosts({ category: data.category, limit: 3 })
      setRelatedPosts(related.posts.filter(p => p._id !== data._id).slice(0, 3))
    } else {
      setError('Post not found')
    }
    setLoading(false)
  }

  // Update page meta dynamically
  useEffect(() => {
    if (post) {
      document.title = post.metaTitle || `${post.title} | LookReal Blog`

      const setMeta = (attr: string, name: string, content: string) => {
        let el = document.querySelector(`meta[${attr}="${name}"]`)
        if (!el) {
          el = document.createElement('meta')
          el.setAttribute(attr, name)
          document.head.appendChild(el)
        }
        el.setAttribute('content', content)
      }

      setMeta('name', 'description', post.metaDescription || post.excerpt)
      setMeta('name', 'keywords', post.keywords.join(', '))
      setMeta('property', 'og:title', post.metaTitle || post.title)
      setMeta('property', 'og:description', post.metaDescription || post.excerpt)
      setMeta('property', 'og:type', 'article')
      if (post.coverImage) setMeta('property', 'og:image', post.coverImage)
      setMeta('name', 'twitter:card', 'summary_large_image')
      setMeta('name', 'twitter:title', post.metaTitle || post.title)
      setMeta('name', 'twitter:description', post.metaDescription || post.excerpt)
      setMeta('property', 'article:published_time', post.publishedAt)
      setMeta('property', 'article:section', post.category)
    }
  }, [post])

  const [commenterName, setCommenterName] = useState('')

  const handleReaction = async (type: string) => {
    if (!post) return
    const data = await addReaction(post._id, type)
    if (data.success) {
      setPost(prev => prev ? {
        ...prev,
        likesCount: data.data.likesCount,
        reactions: data.data.reactions,
      } : null)
    }
  }

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!post || !commentText.trim()) return

    setSubmitting(true)
    const data = await addComment(post._id, commentText, commenterName || undefined)
    if (data.success) {
      setPost(prev => prev ? {
        ...prev,
        comments: data.data.comments,
        commentsCount: data.data.commentsCount,
      } : null)
      setCommentText('')
    }
    setSubmitting(false)
  }

  const getReactionCount = (type: string) => {
    return post?.reactions.filter(r => r.type === type).length || 0
  }

  if (loading) {
    return (
      <main className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      </main>
    )
  }

  if (error || !post) {
    return (
      <main className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
            <p className="text-slate-400 mb-6">{error || 'The article you are looking for does not exist.'}</p>
            <Link href="/blog" className="text-primary hover:underline font-medium">
              &larr; Back to Articles
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-40" />

      <Navbar />

      <article className="relative pt-28 pb-16 px-6">
        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span>/</span>
            <Link href={`/blog?category=${encodeURIComponent(post.category)}`} className="hover:text-white transition-colors">
              {post.category}
            </Link>
          </nav>

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap gap-2 mb-4">
              {post.isFeatured && (
                <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  Featured
                </span>
              )}
              <span className="bg-slate-800/50 border border-slate-700 text-slate-300 text-xs px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="bg-slate-800/50 border border-slate-700 text-slate-300 text-xs px-3 py-1 rounded-full">
                {readingTime(post.content)}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                {post.author?.avatar ? (
                  <img src={post.author.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-primary/30" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    {post.author?.firstName?.[0] || 'S'}
                  </div>
                )}
                <div>
                  <span className="text-white font-medium block">
                    {post.author?.firstName} {post.author?.lastName}
                  </span>
                  <span className="text-xs">{formatDate(post.publishedAt)}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 ml-auto text-xs">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                  {post.views} views
                </span>
                <span>{post.likesCount} reactions</span>
                <span>{post.commentsCount} comments</span>
              </div>
            </div>

            {/* Cover Image */}
            {post.coverImage && (
              <div className="rounded-2xl overflow-hidden mb-10 border border-slate-800">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full max-h-[500px] object-cover"
                />
              </div>
            )}
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="blog-content text-lg mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags & Keywords */}
          <div className="border-t border-b border-slate-800 py-6 mb-10">
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?keyword=${encodeURIComponent(tag)}`}
                    className="text-sm text-primary/70 bg-primary/10 px-3 py-1 rounded-full hover:bg-primary/20 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
            {post.keywords.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.keywords.map((kw) => (
                  <Link
                    key={kw}
                    href={`/blog?keyword=${encodeURIComponent(kw)}`}
                    className="text-xs text-slate-500 border border-slate-700 px-2 py-0.5 rounded-full hover:border-slate-500 transition-colors"
                  >
                    {kw}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Share */}
          <div className="flex items-center gap-4 mb-10">
            <span className="text-sm font-medium text-slate-400">Share:</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center hover:border-primary/50 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center hover:border-primary/50 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <button
              onClick={() => {
                if (typeof navigator !== 'undefined') {
                  navigator.clipboard.writeText(window.location.href)
                  alert('Link copied!')
                }
              }}
              className="w-9 h-9 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center hover:border-primary/50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </button>
          </div>

          {/* Reactions */}
          <div className="mb-12">
            <h3 className="text-lg font-bold mb-4">React to this article</h3>
            <div className="flex flex-wrap gap-3">
              {(Object.keys(reactionEmojis) as Array<keyof typeof reactionEmojis>).map((type) => (
                <button
                  key={type}
                  onClick={() => handleReaction(type)}
                  className="flex items-center gap-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 hover:border-primary/30 rounded-full px-4 py-2 transition-all"
                >
                  <span className="text-lg">{reactionEmojis[type].emoji}</span>
                  <span className="text-sm font-medium">{reactionEmojis[type].label}</span>
                  <span className="text-xs text-slate-400 bg-slate-900/50 rounded-full px-2 py-0.5">
                    {getReactionCount(type)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-6">
              Comments ({post.commentsCount})
            </h3>

            <form onSubmit={handleComment} className="mb-8">
              <input
                type="text"
                value={commenterName}
                onChange={(e) => setCommenterName(e.target.value)}
                placeholder="Your name (optional)"
                maxLength={50}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 mb-3"
              />
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your thoughts..."
                rows={3}
                maxLength={2000}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 resize-none"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-slate-500">{commentText.length}/2000</span>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={!commentText.trim() || submitting}
                  className="bg-gradient-to-r from-primary to-primary-light px-6 py-2 rounded-full font-semibold text-sm disabled:opacity-50 hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  {submitting ? 'Posting...' : 'Post Comment'}
                </motion.button>
              </div>
            </form>

            <div className="space-y-4">
              {post.comments
                .filter(c => !c.isHidden)
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((comment) => (
                  <motion.div
                    key={comment._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      {comment.user?.avatar ? (
                        <img src={comment.user.avatar} alt="" className="w-8 h-8 rounded-full" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                          {comment.user?.firstName?.[0] || (comment as any).anonymousName?.[0] || 'A'}
                        </div>
                      )}
                      <div>
                        <span className="font-medium text-sm">
                          {comment.user ? `${comment.user.firstName} ${comment.user.lastName}` : (comment as any).anonymousName || 'Anonymous'}
                        </span>
                        <span className="text-xs text-slate-500 ml-2">
                          {formatDate(comment.createdAt)}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">{comment.content}</p>
                  </motion.div>
                ))}

              {post.comments.filter(c => !c.isHidden).length === 0 && (
                <p className="text-center text-slate-500 py-8">
                  No comments yet. Be the first to share your thoughts!
                </p>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="relative pb-20 px-6 border-t border-slate-800 pt-16">
          <div className="container mx-auto max-w-7xl relative z-10">
            <h2 className="text-2xl font-display font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((p, i) => (
                <PostCard key={p._id} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.metaDescription || post.excerpt,
            image: post.coverImage,
            author: {
              '@type': 'Person',
              name: `${post.author?.firstName} ${post.author?.lastName}`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'LookReal',
              logo: {
                '@type': 'ImageObject',
                url: `${process.env.NEXT_PUBLIC_SITE_URL || ''}/assets/logo.png`,
              },
            },
            datePublished: post.publishedAt,
            keywords: post.keywords.join(', '),
            articleSection: post.category,
            interactionStatistic: [
              {
                '@type': 'InteractionCounter',
                interactionType: 'https://schema.org/LikeAction',
                userInteractionCount: post.likesCount,
              },
              {
                '@type': 'InteractionCounter',
                interactionType: 'https://schema.org/CommentAction',
                userInteractionCount: post.commentsCount,
              },
            ],
          }),
        }}
      />

      <Footer />
    </main>
  )
}
