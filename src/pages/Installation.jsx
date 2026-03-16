import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { appsData } from '../data/apps'
import { getInstalledAppIds, uninstallApp } from '../utils/storage'
import { Link } from 'react-router-dom'

function formatDownloads(n) {
  const num = Number(n)
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M+`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K+`
  return `${num}`
}

export default function Installation() {
  const [installedIds, setInstalledIds] = useState(() => getInstalledAppIds())

  const installedApps = useMemo(() => {
    const set = new Set(installedIds)
    return appsData.filter((a) => set.has(a.id))
  }, [installedIds])

  const onUninstall = (id) => {
    const next = uninstallApp(id)
    setInstalledIds(next)
    const app = appsData.find((a) => a.id === Number(id))
    toast.success(`${app?.title || 'App'} uninstalled`)
  }

  return (
    <div className="page">
      <section className="section sectionTight">
        <div className="container">
          <div className="titleBlock">
            <h1 className="pageTitle">My Installation</h1>
            <p className="muted">
              Apps you installed are saved in localStorage and will remain after
              refresh.
            </p>
          </div>

          {installedApps.length === 0 ? (
            <div className="emptyState">
              <div className="emptyTitle">No installed apps yet</div>
              <p className="muted">
                Install an app from the details page, then it will appear here.
              </p>
              <Link className="btn btnPrimary" to="/apps">
                Browse Apps
              </Link>
            </div>
          ) : (
            <div className="installGrid">
              {installedApps.map((app) => (
                <div key={app.id} className="installCard">
                  <Link to={`/apps/${app.id}`} className="installTop">
                    <img
                      className="installImg"
                      src={app.image}
                      alt={app.title}
                    />
                    <div>
                      <div className="installTitle">{app.title}</div>
                      <div className="muted small">{app.companyName}</div>
                      <div className="muted small">
                        {formatDownloads(app.downloads)} downloads •{' '}
                        {app.ratingAvg.toFixed(1)} rating
                      </div>
                    </div>
                  </Link>

                  <button
                    className="btn btnDanger"
                    onClick={() => onUninstall(app.id)}
                  >
                    Uninstall
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

