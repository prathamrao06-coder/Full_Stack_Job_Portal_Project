import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import JobCard from '../components/JobCard'
import Pagination from '../components/Pagination'
import { fetchJobs, setPage } from '../redux/jobSlice'

const jobTypes = ['Full-time', 'Part-time', 'Remote', 'Hybrid', 'Onsite']
const experienceLevels = ['Junior', 'Mid', 'Senior']
const salaryRanges = ['$800 - $1,200', '$1,200 - $1,800', '$2,000 - $3,000', '$3,000 - $4,500']

export default function Jobs() {
  const dispatch = useDispatch()
  const { items, count, page, pageSize, status, error } = useSelector((s) => s.jobs)
  const [searchParams, setSearchParams] = useSearchParams()

  const [q, setQ] = useState(() => searchParams.get('q') || '')
  const [location, setLocation] = useState(() => searchParams.get('location') || '')
  const [jobType, setJobType] = useState(() => searchParams.get('job_type') || '')
  const [experience, setExperience] = useState(() => searchParams.get('experience') || '')
  const [salaryRange, setSalaryRange] = useState(() => searchParams.get('salary_range') || '')

  const totalPages = useMemo(() => Math.max(1, Math.ceil((count || 0) / pageSize)), [count, pageSize])

  useEffect(() => {
    const urlPage = parseInt(searchParams.get('page') || '1', 10)
    if (!Number.isNaN(urlPage) && urlPage !== page) {
      dispatch(setPage(urlPage))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const params = {
      page,
      page_size: pageSize,
    }
    // backend will accept q/location/job_type (we’ll match it when we finish API)
    if (q) params.q = q
    if (location) params.location = location
    if (jobType) params.job_type = jobType
    if (experience) params.experience = experience
    if (salaryRange) params.salary_range = salaryRange
    dispatch(fetchJobs(params))
  }, [dispatch, page, pageSize, q, location, jobType, experience, salaryRange])

  useEffect(() => {
    const params = {}
    if (q) params.q = q
    if (location) params.location = location
    if (jobType) params.job_type = jobType
    if (experience) params.experience = experience
    if (salaryRange) params.salary_range = salaryRange
    if (page > 1) params.page = String(page)
    setSearchParams(params, { replace: true })
  }, [q, location, jobType, experience, salaryRange, page, setSearchParams])

  function onApply(job) {
    alert(`Applied to: ${job.title} at ${job.company}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="jp-panel p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <div className="text-white/60 text-sm">Job search</div>
            <h1 className="text-3xl md:text-4xl font-extrabold mt-1">Open roles</h1>
            <div className="text-white/60 mt-1 text-sm">Search and filter jobs pulled from the API.</div>
          </div>
          <div className="text-white/70 text-sm">
            Total jobs: <span className="font-semibold text-white">{count}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-[260px,minmax(0,1fr)] gap-6">
          {/* Sidebar filters */}
          <aside className="space-y-5">
            <div>
              <div className="text-xs text-white/60 mb-1">Search</div>
              <input
                value={q}
                onChange={(e) => {
                  dispatch(setPage(1))
                  setQ(e.target.value)
                }}
                placeholder="Title or company"
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400/50 text-sm"
              />
            </div>

            <div>
              <div className="text-xs text-white/60 mb-1">Location</div>
              <input
                value={location}
                onChange={(e) => {
                  dispatch(setPage(1))
                  setLocation(e.target.value)
                }}
                placeholder="City or Remote"
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400/50 text-sm"
              />
            </div>

            <div>
              <div className="text-xs text-white/60 mb-2">Job type</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={`jp-btn-ghost text-xs px-3 py-1 ${
                    !jobType ? 'bg-white/10 border-white/20' : ''
                  }`}
                  onClick={() => {
                    dispatch(setPage(1))
                    setJobType('')
                  }}
                >
                  Any
                </button>
                {jobTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`jp-btn-ghost text-xs px-3 py-1 ${
                      jobType === t ? 'bg-white/10 border-white/20' : ''
                    }`}
                    onClick={() => {
                      dispatch(setPage(1))
                      setJobType(t)
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs text-white/60 mb-2">Experience</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={`jp-btn-ghost text-xs px-3 py-1 ${
                    !experience ? 'bg-white/10 border-white/20' : ''
                  }`}
                  onClick={() => {
                    dispatch(setPage(1))
                    setExperience('')
                  }}
                >
                  Any
                </button>
                {experienceLevels.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`jp-btn-ghost text-xs px-3 py-1 ${
                      experience === lvl ? 'bg-white/10 border-white/20' : ''
                    }`}
                    onClick={() => {
                      dispatch(setPage(1))
                      setExperience(lvl)
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs text-white/60 mb-2">Salary range</div>
              <select
                value={salaryRange}
                onChange={(e) => {
                  dispatch(setPage(1))
                  setSalaryRange(e.target.value)
                }}
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-violet-400/50 text-sm"
              >
                <option value="">Any</option>
                {salaryRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* Results */}
          <section>
            {status === 'loading' ? (
              <div className="text-white/70">Loading jobs…</div>
            ) : error ? (
              <div className="text-rose-200">Error: {error}</div>
            ) : items?.length ? (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  {items.map((job) => (
                    <JobCard key={job.id} job={job} onApply={onApply} />
                  ))}
                </div>
                <Pagination page={page} totalPages={totalPages} onPage={(p) => dispatch(setPage(p))} />
              </>
            ) : (
              <div className="text-white/70">No jobs found.</div>
            )}
          </section>
        </div>
      </motion.div>
    </div>
  )
}

