'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BlogPost } from '@/lib/api'
import { formatDate, readingTime } from '@/lib/utils'

export function CoverImage({ post, className = '' }: { post: BlogPost; className?: string }) {
  if (post.coverImage) {
    return (
      <img
        src={post.coverImage}
        alt={post.title}
        loading="lazy"
        className={`w-full h-full object-cover transition-transform duration-700 ease-swift group-hover:scale-[1.03] ${className}`}
      />
    )
  }
  // No cover: a quiet branded placeholder instead of an empty icon
  return (
    <div className={`w-full h-full bg-canvas-sand flex items-center justify-center ${className}`}>
      <span className="font-display serif-italic text-3xl text-ink/25">lookreal</span>
    </div>
  )
}

export function AuthorLine({ post, size = 'sm' }: { post: BlogPost; size?: 'sm' | 'md' }) {
  const name = [post.author?.firstName, post.author?.lastName].filter(Boolean).join(' ') || 'LookReal Team'
  const dim = size === 'md' ? 'w-9 h-9 text-sm' : 'w-6 h-6 text-[11px]'
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      {post.author?.avatar ? (
        <img src={post.author.avatar} alt="" className={`${dim} rounded-full object-cover`} />
      ) : (
        <span className={`${dim} rounded-full bg-ink text-white flex items-center justify-center font-semibold shrink-0`}>
          {name[0]}
        </span>
      )}
      <span className="truncate">{name}</span>
    </div>
  )
}

export default function PostCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: Math.min(index, 6) * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-canvas-soft">
          <CoverImage post={post} />
          {post.isFeatured && (
            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-ink text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>

        <div className="pt-5 flex flex-col flex-1">
          <p className="eyebrow !text-primary">{post.category}</p>
          <h3 className="mt-2 font-display text-[1.35rem] leading-snug tracking-tight text-ink line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="mt-2 text-[0.95rem] text-ink/60 leading-relaxed line-clamp-2 flex-1">{post.excerpt}</p>

          <div className="mt-5 flex items-center justify-between gap-3 text-xs text-ink/50">
            <AuthorLine post={post} />
            <span className="shrink-0">
              {formatDate(post.publishedAt)} · {readingTime(post.content || post.excerpt)}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
