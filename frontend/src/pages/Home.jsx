import { motion, useScroll, useTransform } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import AnimatedCounter from '../components/AnimatedCounter'
import { api } from '../services/api'

function FloatingIcon({ className, delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={`jp-panel grid place-items-center ${className}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function Stat({ label, value, suffix = '', description }) {
  return (
    <div className="jp-panel p-6">
      {typeof value === 'number' ? (
        <div className="text-3xl font-extrabold">
          <AnimatedCounter to={value} duration={1.25} />
          {suffix}
        </div>
      ) : null}
      <div className="text-white/60 text-sm mt-1">{label}</div>
      {description ? <div className="text-xs text-white/50 mt-1">{description}</div> : null}
    </div>
  )
}

export default function Home() {
  const { scrollYProgress } = useScroll()
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const glow = useTransform(scrollYProgress, [0, 1], [0.25, 0.55])

  const [jobCount, setJobCount] = useState(null)
  const [searchTitle, setSearchTitle] = useState('')
  const [searchLocation, setSearchLocation] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    async function loadJobsCount() {
      try {
        const res = await api.get('/jobs', { params: { page: 1 } })
        if (Array.isArray(res.data)) {
          setJobCount(res.data.length)
        } else if (typeof res.data?.count === 'number') {
          setJobCount(res.data.count)
        }
      } catch {
        setJobCount(null)
      }
    }
    loadJobsCount()
  }, [])

  const categories = useMemo(
    () => [
      { name: 'Frontend', count: 124 },
      { name: 'Backend', count: 98 },
      { name: 'UI/UX', count: 45 },
      { name: 'Data', count: 61 },
      { name: 'DevOps', count: 29 },
      { name: 'Mobile', count: 73 },
      { name: 'Design', count: 33 },
      { name: 'Marketing', count: 58 },
    ],
    [],
  )

  return (
    <div className="relative">
      {/* Parallax backdrop */}
      <motion.div style={{ y: bgY, opacity: glow }} className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-220px] top-[-180px] h-[560px] w-[560px] rounded-full bg-violet-500/30 blur-3xl" />
        <div className="absolute right-[-240px] top-[120px] h-[520px] w-[520px] rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute left-[30%] bottom-[-220px] h-[600px] w-[600px] rounded-full bg-fuchsia-400/10 blur-3xl" />
      </motion.div>

      {/* 400vh animated landing (stacked sections) */}
      <div className="min-h-[400vh]">
        {/* HERO */}
        <section className="relative h-screen flex items-center">
          <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
              >
                <span className="h-2 w-2 rounded-full bg-violet-400" />
                Jobs from companies actively hiring
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight"
              >
                Find your next job in{' '}
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-200"
                  animate={{ backgroundPositionX: ['0%', '100%', '0%'] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ backgroundSize: '200% 100%' }}
                >
                  galaxy
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-5 text-white/70 text-base md:text-lg max-w-xl"
              >
                Search by title, company, or location and apply directly to roles that match your skills.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link className="jp-btn-primary" to="/jobs">
                  Browse Jobs
                </Link>
                <Link className="jp-btn-ghost" to="/register">
                  Create Account
                </Link>
              </motion.div>

              <motion.form
                onSubmit={(e) => {
                  e.preventDefault()
                  const params = new URLSearchParams()
                  if (searchTitle.trim()) params.set('q', searchTitle.trim())
                  if (searchLocation.trim()) params.set('location', searchLocation.trim())
                  navigate(`/jobs?${params.toString()}`)
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="mt-6 jp-panel p-3 md:p-4 flex flex-col md:flex-row gap-3 items-stretch"
              >
                <div className="flex-1">
                  <div className="text-xs text-white/60 mb-1">Job title or keyword</div>
                  <input
                    value={searchTitle}
                    onChange={(e) => setSearchTitle(e.target.value)}
                    placeholder="e.g. Frontend developer"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-violet-400/50"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-white/60 mb-1">Location</div>
                  <input
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    placeholder="City or Remote"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-violet-400/50"
                  />
                </div>
                <div className="md:self-end w-full md:w-auto">
                  <button type="submit" className="jp-btn-primary w-full md:px-6 md:py-3">
                    Search jobs
                  </button>
                </div>
              </motion.form>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-10 grid grid-cols-3 gap-3"
              >
                <Stat
                  label="Live job listings"
                  value={jobCount ?? undefined}
                  description="Pulled from the current API results."
                />
                <Stat
                  label="Hiring companies"
                  description="Employers posting roles through this platform."
                />
                <Stat
                  label="Applications"
                  description="Candidates applying directly from this site."
                />
              </motion.div>
            </div>

            {/* Floating icons */}
            <div className="relative h-[440px] md:h-[520px]">
              <FloatingIcon className="absolute left-6 top-10 h-20 w-20" delay={0.15}>
                <div className="text-3xl">🚀</div>
              </FloatingIcon>
              <FloatingIcon className="absolute right-6 top-16 h-24 w-24" delay={0.25}>
                <div className="text-4xl">🧑‍🚀</div>
              </FloatingIcon>
              <FloatingIcon className="absolute left-16 bottom-16 h-24 w-24" delay={0.35}>
                <div className="text-4xl">🪐</div>
              </FloatingIcon>
              <FloatingIcon className="absolute right-20 bottom-10 h-20 w-20" delay={0.45}>
                <div className="text-3xl">✨</div>
              </FloatingIcon>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="jp-panel absolute inset-0 p-7 md:p-8"
              >
                <div className="text-left">
                  <div className="text-white/60 text-sm">For job seekers and recruiters</div>
                  <div className="mt-3 text-2xl md:text-3xl font-extrabold">Browse roles in one place</div>
                  <div className="mt-4 text-white/70 text-sm md:text-base">
                    View openings from different teams, compare details, and decide where to apply.
                  </div>
                </div>
                <motion.div
                  className="mt-6 grid grid-cols-2 gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-sm font-semibold">Fast search</div>
                    <div className="text-xs text-white/60 mt-1">Title • Company • Location</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-sm font-semibold">Filters</div>
                    <div className="text-xs text-white/60 mt-1">Job Type • Location</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="h-screen flex items-center">
          <div className="mx-auto max-w-6xl px-4 w-full">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <div className="text-white/60 text-sm">About</div>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">Built for smooth UX</h2>
              <p className="mt-3 text-white/70 max-w-2xl mx-auto">
                Responsive layouts, hover states, and scroll-triggered animations across the full
                landing experience.
              </p>
            </motion.div>

            <div className="mt-10 grid md:grid-cols-3 gap-4">
                {[
                { t: 'Focused on jobs', d: 'Search by role, company, and location in one view.' },
                { t: 'Simple to compare', d: 'See salary, type, and experience level at a glance.' },
                { t: 'Built for applications', d: 'Move from browsing to applying in a few clicks.' },
              ].map((c, idx) => (
                <motion.div
                  key={c.t}
                  whileHover={{ y: -6, scale: 1.01 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 16 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="jp-panel p-7 text-left"
                >
                  <div className="text-lg font-bold">{c.t}</div>
                  <div className="text-white/65 mt-2">{c.d}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="h-screen flex items-center">
          <div className="mx-auto max-w-6xl px-4 w-full">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7 }}
              className="flex items-end justify-between gap-6 flex-wrap"
            >
              <div>
                <div className="text-white/60 text-sm">Job Categories</div>
                <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">Explore by type</h2>
              </div>
              <Link to="/jobs" className="jp-btn-ghost">
                View all jobs →
              </Link>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((c, idx) => (
                <motion.div
                  key={c.name}
                  whileHover={{ y: -6 }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: idx * 0.04 }}
                  className="jp-panel p-5 text-left"
                >
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-white/60 text-sm mt-1">{c.count} roles</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="h-screen flex items-center">
          <div className="mx-auto max-w-6xl px-4 w-full">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="jp-panel p-10 md:p-14 overflow-hidden relative"
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
                <div className="absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
              </div>

              <div className="relative">
                <div className="text-white/60 text-sm">Call to Action</div>
                <h2 className="mt-2 text-3xl md:text-5xl font-extrabold">Ready to start applying?</h2>
                <p className="mt-4 text-white/70 max-w-2xl">
                  Create an account, save your details, and use the same profile to apply to multiple roles.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link className="jp-btn-primary" to="/register">
                    Register now
                  </Link>
                  <Link className="jp-btn-ghost" to="/jobs">
                    Browse jobs
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  )
}

