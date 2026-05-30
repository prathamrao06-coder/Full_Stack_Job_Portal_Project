import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="jp-panel p-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Page not found</h1>
        <p className="text-white/70 mt-3">That route doesn’t exist.</p>
        <div className="mt-6">
          <Link to="/" className="jp-btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}

