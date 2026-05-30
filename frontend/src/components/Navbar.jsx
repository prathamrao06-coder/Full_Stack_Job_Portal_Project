import { motion } from 'framer-motion'
import { useSelector, useDispatch } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../redux/authSlice'

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 rounded-xl text-sm font-medium transition ${
          isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:text-white hover:bg-white/5'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  const { token, user } = useSelector((s) => s.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/10 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <motion.div
            initial={{ rotate: -8, scale: 0.95 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            className="h-10 w-10 rounded-2xl bg-violet-500/90 shadow-[0_10px_30px_rgba(139,92,246,0.35)] grid place-items-center"
          >
            <span className="font-black">JP</span>
          </motion.div>
          <div className="leading-tight">
            <div className="font-semibold">Job Portal</div>
            <div className="text-xs text-white/60 -mt-0.5">Search roles and apply online</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/jobs">Jobs</NavItem>
          {token ? <NavItem to="/dashboard">Dashboard</NavItem> : null}
        </nav>

        <div className="flex items-center gap-2">
          {!token ? (
            <>
              <Link className="jp-btn-ghost text-sm" to="/login">
                Login
              </Link>
              <Link className="jp-btn-primary text-sm" to="/register">
                Create Account
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-semibold">{user?.name || user?.email || 'User'}</div>
                <div className="text-xs text-white/60">Signed in</div>
              </div>
              <button
                className="jp-btn-ghost text-sm"
                onClick={() => {
                  dispatch(logout())
                  navigate('/')
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

