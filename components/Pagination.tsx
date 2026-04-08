'use client'

import { PaginationMeta } from '@/lib/api'

interface PaginationProps {
  pagination: PaginationMeta
  currentPage: number
  onPageChange: (page: number) => void
}

export default function Pagination({ pagination, currentPage, onPageChange }: PaginationProps) {
  if (pagination.totalPages <= 1) return null

  const pages = Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
    .filter(p => Math.abs(p - currentPage) <= 2)

  return (
    <div className="flex justify-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={!pagination.hasPrevPage}
        className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-sm disabled:opacity-30 hover:border-primary/50 transition-colors"
      >
        Previous
      </button>
      {pages[0] > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="w-10 h-10 rounded-lg text-sm font-medium bg-slate-800/50 border border-slate-700 hover:border-primary/50"
          >
            1
          </button>
          {pages[0] > 2 && <span className="w-10 h-10 flex items-center justify-center text-slate-500">...</span>}
        </>
      )}
      {pages.map(p => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
            p === currentPage
              ? 'bg-primary text-white'
              : 'bg-slate-800/50 border border-slate-700 hover:border-primary/50'
          }`}
        >
          {p}
        </button>
      ))}
      {pages[pages.length - 1] < pagination.totalPages && (
        <>
          {pages[pages.length - 1] < pagination.totalPages - 1 && (
            <span className="w-10 h-10 flex items-center justify-center text-slate-500">...</span>
          )}
          <button
            onClick={() => onPageChange(pagination.totalPages)}
            className="w-10 h-10 rounded-lg text-sm font-medium bg-slate-800/50 border border-slate-700 hover:border-primary/50"
          >
            {pagination.totalPages}
          </button>
        </>
      )}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!pagination.hasNextPage}
        className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-sm disabled:opacity-30 hover:border-primary/50 transition-colors"
      >
        Next
      </button>
    </div>
  )
}
