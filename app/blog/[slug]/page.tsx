'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostCard, { AuthorLine } from '@/components/PostCard'
import { fetchPostBySlug, fetchPosts, addReaction, addComment, BlogPost } from '@/lib/api'
import { formatDate, readingTime } from '@/lib/utils'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://blog.lookreal.beauty'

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
  const [copied, setCopied] = useState(false)
  const [shareUrl, setShareUrl] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  useEffect(() => {
    setShareUrl(window.location.href)
  }, [slug])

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

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 pt-36 animate-pulse" aria-hidden>
          <div className="h-3 w-24 rounded bg-canvas-sand" />
          <div className="mt-5 h-10 w-full rounded bg-canvas-sand" />
          <div className="mt-3 h-10 w-2/3 rounded bg-canvas-sand" />
          <div className="mt-8 aspect-[16/9] rounded-3xl bg-canvas-sand" />
        </div>
      </main>
    )
  }

  if (error || !post) {
    return (
      <main className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-6 py-40">
          <div className="text-center max-w-md">
            <p className="eyebrow">404</p>
            <h1 className="mt-4 font-display text-4xl tracking-tight text-ink">Article not found</h1>
            <p className="mt-3 text-ink/60">It may have been moved or taken down.</p>
            <Link href="/blog" className="mt-8 inline-flex btn-pill btn-primary text-sm px-6 py-3">
              ← Back to articles
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const visibleComments = post.comments
    .filter((c) => !c.isHidden)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const shareBtn = 'w-10 h-10 rounded-full border border-line text-ink/70 hover:bg-ink hover:text-white hover:border-ink flex items-center justify-center transition-colors'

  return (
    <main className="min-h-screen bg-white">
      {/* Reading progress */}
      <motion.div style={{ scaleX: progress }} className="fixed top-0 inset-x-0 h-[3px] bg-primary origin-left z-[60]" />

      <Navbar />

      <article className="pt-32 md:pt-40 pb-16 px-6">
        {/* Header */}
        <header className="max-w-3xl mx-auto">
          <nav className="text-sm text-ink/50 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="ulink hover:text-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="ulink hover:text-ink">Articles</Link>
            <span className="mx-2">/</span>
            <Link href={`/category/${encodeURIComponent(post.category)}`} className="ulink hover:text-ink">{post.category}</Link>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow !text-primary">
              {post.category}
              {post.isFeatured && <span className="text-ink/40"> · Featured</span>}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.06] tracking-tightest text-ink">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-5 text-xl text-ink/60 leading-relaxed">{post.excerpt}</p>
            )}

            <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-sm text-ink/60">
              <div className="flex items-center gap-3">
                <AuthorLine post={post} size="md" />
                <span className="text-ink/30">·</span>
                <span>{formatDate(post.publishedAt)}</span>
                <span className="text-ink/30">·</span>
                <span>{readingTime(post.content)}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShareButtons post={post} url={shareUrl} className={shareBtn} copied={copied} onCopy={copyLink} />
              </div>
            </div>
          </motion.div>
        </header>

        {/* Cover */}
        {post.coverImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto mt-10"
          >
            <div className="rounded-3xl overflow-hidden border border-line bg-canvas-soft">
              <img src={post.coverImage} alt={post.title} className="w-full max-h-[560px] object-cover" />
            </div>
          </motion.div>
        )}

        {/* Body */}
        <div className="max-w-3xl mx-auto mt-12">
          <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.content }} />

          {/* Tags */}
          {(post.tags.length > 0 || post.keywords.length > 0) && (
            <div className="mt-14 pt-8 border-t border-line flex flex-wrap gap-2">
              {Array.from(new Set([...post.tags, ...post.keywords])).map((t) => (
                <Link
                  key={t}
                  href={`/blog?keyword=${encodeURIComponent(t)}`}
                  className="text-sm text-ink/70 bg-canvas-sand hover:bg-ink hover:text-white px-3 py-1 rounded-full transition-colors"
                >
                  #{t}
                </Link>
              ))}
            </div>
          )}

          {/* Reactions */}
          <section className="mt-12 rounded-3xl border border-line bg-canvas-soft p-6 md:p-8">
            <p className="font-display text-xl text-ink">Was this helpful?</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {(Object.keys(reactionEmojis) as Array<keyof typeof reactionEmojis>).map((type) => (
                <button
                  key={type}
                  onClick={() => handleReaction(type)}
                  className="flex items-center gap-2 bg-white border border-line hover:border-ink rounded-full pl-3 pr-2 py-1.5 transition-colors"
                >
                  <span className="text-base">{reactionEmojis[type].emoji}</span>
                  <span className="text-sm font-medium text-ink">{reactionEmojis[type].label}</span>
                  <span className="text-xs text-ink/50 bg-canvas-sand rounded-full px-2 py-0.5 min-w-[1.5rem] text-center">
                    {getReactionCount(type)}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-line flex items-center gap-3 text-sm text-ink/60">
              <span>Share this article</span>
              <ShareButtons post={post} url={shareUrl} className={shareBtn} copied={copied} onCopy={copyLink} />
            </div>
          </section>

          {/* Comments */}
          <section className="mt-14" aria-labelledby="comments-heading">
            <h2 id="comments-heading" className="font-display text-2xl text-ink">
              Comments <span className="text-ink/40">({post.commentsCount})</span>
            </h2>

            <form onSubmit={handleComment} className="mt-6 space-y-3">
              <input
                type="text"
                value={commenterName}
                onChange={(e) => setCommenterName(e.target.value)}
                placeholder="Your name (optional)"
                maxLength={50}
                className="field"
              />
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your thoughts…"
                rows={4}
                maxLength={2000}
                className="field resize-none"
              />
              <div className="flex justify-between items-center">
                <span className="text-xs text-ink/40">{commentText.length}/2000</span>
                <button
                  type="submit"
                  disabled={!commentText.trim() || submitting}
                  className="btn-pill btn-primary text-sm px-6 py-2.5 disabled:opacity-40 disabled:pointer-events-none"
                >
                  {submitting ? 'Posting…' : 'Post comment'}
                </button>
              </div>
            </form>

            <div className="mt-10 divide-y divide-line">
              {visibleComments.map((comment) => {
                const name = comment.user
                  ? `${comment.user.firstName} ${comment.user.lastName}`
                  : (comment as any).anonymousName || 'Anonymous'
                return (
                  <div key={comment._id} className="py-6 first:pt-0">
                    <div className="flex items-center gap-3">
                      {comment.user?.avatar ? (
                        <img src={comment.user.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                      ) : (
                        <span className="w-9 h-9 rounded-full bg-canvas-sand text-ink flex items-center justify-center text-sm font-semibold">
                          {name[0]}
                        </span>
                      )}
                      <div className="text-sm">
                        <span className="font-semibold text-ink">{name}</span>
                        <span className="text-ink/40 ml-2">{formatDate(comment.createdAt)}</span>
                      </div>
                    </div>
                    <p className="mt-3 text-ink/80 leading-relaxed pl-12">{comment.content}</p>
                  </div>
                )
              })}
              {visibleComments.length === 0 && (
                <p className="text-ink/50 py-6">No comments yet. Be the first to share your thoughts.</p>
              )}
            </div>
          </section>
        </div>
      </article>

      {/* Related */}
      {relatedPosts.length > 0 && (
        <section className="px-6 lg:px-10 py-20 bg-canvas-soft border-t border-line">
          <div className="max-w-7xl mx-auto">
            <p className="eyebrow">Keep reading</p>
            <h2 className="mt-3 mb-10 font-display text-3xl tracking-tight text-ink">More on {post.category}</h2>
            <div className="grid md:grid-cols-3 gap-x-8 gap-y-14">
              {relatedPosts.map((p, i) => (
                <PostCard key={p._id} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Structured data */}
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
              name: `${post.author?.firstName || 'LookReal'} ${post.author?.lastName || 'Team'}`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'LookReal',
              logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo.png` },
            },
            datePublished: post.publishedAt,
            keywords: post.keywords.join(', '),
            articleSection: post.category,
            interactionStatistic: [
              { '@type': 'InteractionCounter', interactionType: 'https://schema.org/LikeAction', userInteractionCount: post.likesCount },
              { '@type': 'InteractionCounter', interactionType: 'https://schema.org/CommentAction', userInteractionCount: post.commentsCount },
            ],
          }),
        }}
      />

      <Footer />
    </main>
  )
}

function ShareButtons({
  post,
  url,
  className,
  copied,
  onCopy,
}: {
  post: BlogPost
  url: string
  className: string
  copied: boolean
  onCopy: () => void
}) {
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(post.title)
  return (
    <>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" className={className}>
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.8 9.8 0 01-4.99-1.37l-.36-.21-3.71.97.99-3.62-.23-.37a9.78 9.78 0 01-1.5-5.22c0-5.41 4.4-9.82 9.82-9.82a9.82 9.82 0 019.81 9.83c0 5.41-4.4 9.81-9.82 9.81zm8.35-18.17A11.75 11.75 0 0012.05 0C5.54 0 .24 5.3.24 11.82c0 2.08.54 4.11 1.58 5.9L.14 24l6.43-1.69a11.8 11.8 0 005.47 1.39h.01c6.51 0 11.81-5.3 11.82-11.82 0-3.16-1.23-6.12-3.47-8.36z" /></svg>
      </a>
      <a href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X" className={className}>
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className={className}>
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
      </a>
      <button onClick={onCopy} aria-label="Copy link" className={`${className} ${copied ? '!bg-ink !text-white !border-ink' : ''}`}>
        {copied ? (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ) : (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
        )}
      </button>
    </>
  )
}
