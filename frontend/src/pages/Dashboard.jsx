import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchDashboard } from '../redux/jobSlice'
import JobCard from '../components/JobCard'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { dashboard, status, error } = useSelector((s) => s.jobs)

  useEffect(() => {
    dispatch(fetchDashboard())
  }, [dispatch])

  const profile = dashboard.profile

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="jp-panel p-6 md:p-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-white/60 text-sm">Dashboard</div>
            <h1 className="text-3xl font-extrabold mt-1">Your activity</h1>
          </div>
          {profile && (
            <div className="jp-panel px-4 py-3 text-sm">
              <div className="font-semibold">{profile.name || profile.email}</div>
              <div className="text-white/60 text-xs">{profile.email}</div>
            </div>
          )}
        </div>

        {status === 'loading' && <div className="text-white/70 text-sm">Loading dashboard…</div>}
        {error && <div className="text-rose-200 text-sm">{String(error)}</div>}

        <div className="grid md:grid-cols-[minmax(0,2fr),minmax(0,1fr)] gap-6">
          <section>
            <h2 className="text-lg font-semibold mb-3">Applied jobs</h2>
            {dashboard.applied_jobs?.length ? (
              <div className="space-y-3">
                {dashboard.applied_jobs.map((item) => (
                  <div key={item.id} className="jp-panel p-3 flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{item.job.title}</div>
                      <div className="text-xs text-white/60">
                        {item.job.company} • {item.job.location}
                      </div>
                    </div>
                    <div className="text-xs text-white/60">
                      {item.application_status} •{' '}
                      {item.created_at ? new Date(item.created_at).toLocaleDateString() : ''}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-white/60 text-sm">You have not applied to any jobs yet.</div>
            )}

            <h2 className="text-lg font-semibold mt-8 mb-3">Saved jobs</h2>
            {dashboard.saved_jobs?.length ? (
              <div className="grid md:grid-cols-2 gap-3">
                {dashboard.saved_jobs.map((item) => (
                  <JobCard key={item.id} job={item.job} />
                ))}
              </div>
            ) : (
              <div className="text-white/60 text-sm">Saved jobs will appear here.</div>
            )}
          </section>

          <aside className="space-y-5">
            <div className="jp-panel p-4">
              <h3 className="text-sm font-semibold mb-2">Profile</h3>
              {profile ? (
                <div className="text-sm text-white/70 space-y-1">
                  <div>{profile.name}</div>
                  <div className="text-xs text-white/60">{profile.email}</div>
                </div>
              ) : (
                <div className="text-sm text-white/60">Sign in to see your profile.</div>
              )}
            </div>

            <div className="jp-panel p-4">
              <h3 className="text-sm font-semibold mb-2">Resume</h3>
              <p className="text-xs text-white/60">
                Upload a resume when you apply for a job. Future applications can reuse the same file logic in a
                production system.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

