import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleSaveJob } from '../redux/jobSlice'

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  )
}

export default function JobCard({ job, onApply }) {
  const dispatch = useDispatch()
  const savedJobIds = useSelector((s) => s.jobs.savedJobIds)
  const isSaved = savedJobIds.includes(job.id)
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="jp-panel p-6 text-left flex flex-col"
    >
      <Link to={`/jobs/${job.id}`} className="flex-1 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-bold leading-snug line-clamp-2">{job.title}</div>
            <div className="text-white/70 mt-1 text-sm">
              {job.company} • {job.location}
            </div>
          </div>
          <div className="text-right">
            <div className="text-white/80 text-xs">Salary</div>
            <div className="font-semibold text-sm">{job.salary}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge>{job.job_type}</Badge>
          <Badge>{job.experience}</Badge>
        </div>

        <div className="flex items-center justify-between mt-auto text-xs text-white/60">
          <span>Posted {job.created_at ? new Date(job.created_at).toLocaleDateString() : 'recently'}</span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              dispatch(toggleSaveJob(job.id))
            }}
            className="inline-flex items-center justify-center rounded-full h-7 w-7 border border-white/15 bg-black/30 hover:bg-white/10"
          >
            <span className={isSaved ? 'text-rose-400' : 'text-white/50'}>{isSaved ? '♥' : '♡'}</span>
          </button>
        </div>
      </Link>

      <div className="mt-4 flex justify-end">
        <button className="jp-btn-primary text-sm" onClick={() => onApply?.(job)}>
          Apply
        </button>
      </div>
    </motion.div>
  )
}

