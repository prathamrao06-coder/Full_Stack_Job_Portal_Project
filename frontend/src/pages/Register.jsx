import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../redux/authSlice'

export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { status, error, token } = useSelector((s) => s.auth)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    if (token) navigate('/jobs')
  }, [token, navigate])

  function onSubmit(e) {
    e.preventDefault()
    setLocalError('')
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match')
      return
    }
    dispatch(registerUser({ name, email, password }))
      .unwrap()
      .then(() => navigate('/login'))
      .catch(() => {})
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto">
        <div className="jp-panel p-8">
          <div className="text-white/60 text-sm">Create your account</div>
          <h1 className="text-3xl font-extrabold mt-2">Register</h1>
          <p className="text-white/70 mt-2 text-sm">
            Save your profile once and use it to apply to multiple roles.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <div className="text-xs text-white/60 mb-1">Name</div>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400/50"
                placeholder="Your name"
              />
            </div>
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
            <div>
              <div className="text-xs text-white/60 mb-1">Confirm password</div>
              <input
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                type="password"
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400/50"
                placeholder="••••••••"
              />
            </div>

            {localError ? <div className="text-rose-200 text-sm">{localError}</div> : null}
            {error ? <div className="text-rose-200 text-sm">{String(error)}</div> : null}

            <button className="jp-btn-primary w-full" disabled={status === 'loading'}>
              {status === 'loading' ? 'Creating…' : 'Create account'}
            </button>
          </form>

          <div className="mt-6 text-sm text-white/70">
            Already have an account?{' '}
            <Link className="text-violet-300 hover:text-violet-200" to="/login">
              Login
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

