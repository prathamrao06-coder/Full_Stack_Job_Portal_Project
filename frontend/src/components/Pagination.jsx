export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null

  const canPrev = page > 1
  const canNext = page < totalPages

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button className="jp-btn-ghost text-sm" disabled={!canPrev} onClick={() => onPage(page - 1)}>
        Prev
      </button>
      <div className="text-white/70 text-sm px-3">
        Page <span className="font-semibold text-white">{page}</span> / {totalPages}
      </div>
      <button className="jp-btn-ghost text-sm" disabled={!canNext} onClick={() => onPage(page + 1)}>
        Next
      </button>
    </div>
  )
}

