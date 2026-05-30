import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { api } from '../services/api'

export default function JobDetail() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [resumeFile, setResumeFile] = useState(null)
  const [applyStatus, setApplyStatus] = useState('idle')
  const [applyMessage, setApplyMessage] = useState('')
  const { token } = useSelector((s) => s.auth)

  useEffect(() => {
    async function loadJob() {
      try {
        setStatus('loading')
        const res = await api.get(`/jobs/${id}`)
        setJob(res.data)
        setStatus('succeeded')
      } catch (err) {
        setError('Unable to load job.')
        setStatus('failed')
      }
    }
    loadJob()
  }, [id])

  async function handleApply(e) {
    e.preventDefault()
    if (!token) {
      setApplyMessage('Please log in before applying.')
      return
    }
    if (!resumeFile) {
      setApplyMessage('Please attach a resume file.')
      return
    }
    try {
      setApplyStatus('loading')
      setApplyMessage('')
      const formData = new FormData()
      formData.append('resume', resumeFile)
      await api.post(`/jobs/${id}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setApplyStatus('succeeded')
      setApplyMessage('Application submitted. You can see it in your dashboard.')
    } catch (err) {
      setApplyStatus('failed')
      setApplyMessage('Unable to submit application.')
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="jp-panel p-8 md:p-10">
        {status === 'loading' && <div className="text-white/70">Loading job…</div>}
        {status === 'failed' && <div className="text-rose-200">{error}</div>}
        {status === 'succeeded' && job && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold">{job.title}</h1>
                <div className="text-white/70 mt-2">
                  {job.company} • {job.location}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-white/60 uppercase tracking-wide">Salary range</div>
                <div className="text-lg font-semibold mt-1">{job.salary}</div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="jp-panel p-4">
                <div className="text-xs text-white/60">Job type</div>
                <div className="mt-1 font-medium">{job.job_type}</div>
              </div>
              <div className="jp-panel p-4">
                <div className="text-xs text-white/60">Experience</div>
                <div className="mt-1 font-medium">{job.experience}</div>
              </div>
              <div className="jp-panel p-4">
                <div className="text-xs text-white/60">Location</div>
                <div className="mt-1 font-medium">{job.location}</div>
              </div>
            </div>

            {job.skills ? (
              <div className="jp-panel p-5">
                <div className="text-sm font-semibold">Skills required</div>
                <div className="mt-2 text-white/70 text-sm">
                  {job.skills.split(',').map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 mr-2 mb-2"
                    >
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="jp-panel p-5 space-y-4">
              <div>
                <div className="text-sm font-semibold">Job description</div>
                <p className="mt-2 text-white/70 text-sm leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>

              <form onSubmit={handleApply} className="mt-4 space-y-3">
                <div className="text-sm font-semibold">Apply with your resume</div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-white/70 file:mr-3 file:rounded-lg file:border-0 file:bg-violet-500/80 file:px-4 file:py-2 file:text-sm file:text-white file:cursor-pointer cursor-pointer"
                />
                {applyMessage && (
                  <div className="text-xs text-white/70">
                    {applyMessage}
                  </div>
                )}
                <div className="flex justify-end">
                  <button type="submit" className="jp-btn-primary" disabled={applyStatus === 'loading'}>
                    {applyStatus === 'loading' ? 'Submitting…' : 'Apply for this job'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

