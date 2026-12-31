const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://sharplook-backend-production.onrender.com'

export interface Author {
  firstName: string
  lastName: string
  avatar?: string
}

export interface Comment {
  _id: string
  user: Author & { _id?: string }
  content: string
  isHidden: boolean
  createdAt: string
}

export interface Reaction {
  user: string
  type: 'like' | 'love' | 'insightful' | 'helpful'
}

export interface BlogPost {
  _id: string
  title: string
  content: string
  excerpt: string
  slug: string
  coverImage?: string
  images?: string[]
  category: string
  tags: string[]
  keywords: string[]
  metaTitle?: string
  metaDescription?: string
  author: Author
  publishedAt: string
  createdAt: string
  views: number
  likesCount: number
  commentsCount: number
  reactions: Reaction[]
  comments: Comment[]
  isFeatured: boolean
}

export interface PaginationMeta {
  currentPage: number
  totalPages: number
  totalItems: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  meta?: {
    pagination: PaginationMeta
  }
}

export async function fetchPosts(params: {
  page?: number
  limit?: number
  category?: string
  keyword?: string
  search?: string
  featured?: boolean
}): Promise<{ posts: BlogPost[]; pagination: PaginationMeta | null }> {
  const searchParams = new URLSearchParams()
  searchParams.set('page', String(params.page || 1))
  searchParams.set('limit', String(params.limit || 12))
  if (params.category) searchParams.set('category', params.category)
  if (params.keyword) searchParams.set('keyword', params.keyword)
  if (params.search) searchParams.set('search', params.search)
  if (params.featured) searchParams.set('featured', 'true')

  try {
    const res = await fetch(`${API_URL}/api/v1/blog?${searchParams}`)
    const data: ApiResponse<BlogPost[]> = await res.json()
    return {
      posts: data.success ? data.data : [],
      pagination: data.meta?.pagination || null,
    }
  } catch {
    // Network or server error: show the empty state instead of spinning forever
    return { posts: [], pagination: null }
  }
}

export async function fetchPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${API_URL}/api/v1/blog/post/${slug}`)
    const data = await res.json()
    return data.success ? data.data.post : null
  } catch {
    return null
  }
}

export async function fetchCategories(): Promise<string[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/blog/categories`)
    const data = await res.json()
    return data.success ? data.data.categories : []
  } catch {
    return []
  }
}

export async function fetchKeywords(): Promise<string[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/blog/keywords`)
    const data = await res.json()
    return data.success ? data.data.keywords : []
  } catch {
    return []
  }
}

export async function addReaction(postId: string, type: string) {
  const res = await fetch(`${API_URL}/api/v1/blog/${postId}/react`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type }),
  })
  return res.json()
}

export async function addComment(postId: string, content: string, name?: string) {
  const res = await fetch(`${API_URL}/api/v1/blog/${postId}/comment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, name }),
  })
  return res.json()
}
