import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../redux/authSlice'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { token, status, error } = useSelector((s) => s.auth)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (token) navigate('/jobs')
  }, [token, navigate])

  function onSubmit(e) {
    e.preventDefault()
    dispatch(loginUser({ email, password }))
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto">
        <div className="jp-panel p-8">
          <div className="text-white/60 text-sm">Welcome back</div>
          <h1 className="text-3xl font-extrabold mt-2">Login</h1>
          <p className="text-white/70 mt-2 text-sm">
            Sign in to continue your job search and manage applications.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <div className="text-xs text-white/60 mb-1">Email</div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400/50"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <div className="text-xs text-white/60 mb-1">Password</div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400/50"
                placeholder="••••••••"
              />
            </div>

            {error ? <div className="text-rose-200 text-sm">{String(error)}</div> : null}

            <button className="jp-btn-primary w-full" disabled={status === 'loading'}>
              {status === 'loading' ? 'Logging in…' : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-sm text-white/70">
            New here?{' '}
            <Link className="text-violet-300 hover:text-violet-200" to="/register">
              Create an account
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

