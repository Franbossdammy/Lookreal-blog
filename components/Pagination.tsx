'use client'

import { PaginationMeta } from '@/lib/api'

interface PaginationProps {
  pagination: PaginationMeta
  currentPage: number
  onPageChange: (page: number) => void
}

const base = 'h-10 min-w-[2.5rem] px-3 rounded-full text-sm font-medium transition-colors'

export default function Pagination({ pagination, currentPage, onPageChange }: PaginationProps) {
  if (pagination.totalPages <= 1) return null

  const pages = Array.from({ length: pagination.totalPages }, (_, i) => i + 1).filter(
    (p) => Math.abs(p - currentPage) <= 2
  )
  const pageBtn = (p: number) => (
    <button
      key={p}
      onClick={() => onPageChange(p)}
      aria-current={p === currentPage ? 'page' : undefined}
      className={`${base} ${p === currentPage ? 'bg-ink text-white' : 'text-ink/70 hover:bg-canvas-sand'}`}
    >
      {p}
    </button>
  )

  return (
    <nav aria-label="Pagination" className="flex justify-center items-center gap-1.5 mt-16">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={!pagination.hasPrevPage}
        className={`${base} border border-line text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:border-ink`}
      >
        ← Previous
      </button>
      {pages[0] > 1 && (
        <>
          {pageBtn(1)}
          {pages[0] > 2 && <span className="px-1 text-ink/40">…</span>}
        </>
      )}
      {pages.map(pageBtn)}
      {pages[pages.length - 1] < pagination.totalPages && (
        <>
          {pages[pages.length - 1] < pagination.totalPages - 1 && <span className="px-1 text-ink/40">…</span>}
          {pageBtn(pagination.totalPages)}
        </>
      )}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!pagination.hasNextPage}
        className={`${base} border border-line text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:border-ink`}
      >
        Next →
      </button>
    </nav>
  )
}
