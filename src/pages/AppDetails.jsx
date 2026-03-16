import { useMemo, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import { appsData } from '../data/apps'
import {
  getInstalledAppIds,
  installApp,
  isAppInstalled,
} from '../utils/storage'
import downloadsIcon from '../assets/icon-downloads.png'
import ratingIcon from '../assets/icon-ratings.png'
import reviewIcon from '../assets/icon-review.png'
import appErrorImg from '../assets/App-Error.png'

function formatDownloads(n) {
  const num = Number(n)
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return `${num}`
}

export default function AppDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const appId = Number(id)

  const app = useMemo(() => appsData.find((a) => a.id === appId), [appId])
  const [installedIds, setInstalledIds] = useState(() => getInstalledAppIds())

  const installed = isAppInstalled(appId)

  if (!app) {
    return (
      <div className="page">
        <div className="container">
          <div className="notFoundCard">
            <img className="notFoundImg" src={appErrorImg} alt="Not found" />
            <h2 className="sectionTitle">App not found</h2>
            <p className="muted">
              The app you are looking for does not exist. Please go back and
              pick another app.
            </p>
            <div className="row">
              <button className="btn btnGhost" onClick={() => navigate(-1)}>
                Go Back
              </button>
              <Link className="btn btnPrimary" to="/apps">
                Browse Apps
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const onInstall = () => {
    const next = installApp(appId)
    setInstalledIds(next)
    toast.success(`${app.title} installed successfully`)
  }

  return (
    <div className="page">
      <section className="section sectionTight">
        <div className="container">
          <div className="detailsHeader">
            <div className="detailsLeft">
              <img className="detailsImg" src={app.image} alt={app.title} />
            </div>

            <div className="detailsRight">
              <div className="crumbs">
                <Link to="/apps" className="crumbLink">
                  Apps
                </Link>
                <span className="crumbSep">/</span>
                <span className="crumbCurrent">{app.title}</span>
              </div>
              <h1 className="detailsTitle">{app.title}</h1>
              <p className="muted">{app.companyName}</p>

              <div className="detailsStats">
                <div className="detailsStat">
                  <img className="detailsIcon" src={ratingIcon} alt="" />
                  <div>
                    <div className="detailsStatValue">
                      {app.ratingAvg.toFixed(1)}
                    </div>
                    <div className="detailsStatLabel">Average rating</div>
                  </div>
                </div>
                <div className="detailsStat">
                  <img className="detailsIcon" src={downloadsIcon} alt="" />
                  <div>
                    <div className="detailsStatValue">
                      {formatDownloads(app.downloads)}+
                    </div>
                    <div className="detailsStatLabel">Downloads</div>
                  </div>
                </div>
                <div className="detailsStat">
                  <img className="detailsIcon" src={reviewIcon} alt="" />
                  <div>
                    <div className="detailsStatValue">{app.reviews}</div>
                    <div className="detailsStatLabel">Reviews</div>
                  </div>
                </div>
              </div>

              <button
                className={`btn ${installed ? 'btnDisabled' : 'btnPrimary'}`}
                onClick={onInstall}
                disabled={installed}
              >
                {installed ? 'Installed' : 'Install'}
              </button>
              <div className="muted small">
                Size: {app.size} MB • Installed apps: {installedIds.length}
              </div>
            </div>
          </div>

          <div className="detailsGrid">
            <div className="panel">
              <div className="panelHead">
                <h2 className="panelTitle">App Review Chart</h2>
                <p className="muted small">
                  Ratings distribution (responsive Recharts).
                </p>
              </div>
              <div className="chartWrap">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={app.ratings} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="name" width={70} />
                    <Tooltip />
                    <Bar
                      dataKey="count"
                      fill="rgba(139, 92, 246, 0.85)"
                      radius={[8, 8, 8, 8]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="panel">
              <div className="panelHead">
                <h2 className="panelTitle">Description</h2>
                <p className="muted small">
                  Everything you need to know before installing.
                </p>
              </div>
              <div className="desc">
                <p className="descText">{app.description}</p>
                <div className="descList">
                  <div className="descItem">
                    <span className="descKey">Company</span>
                    <span className="descVal">{app.companyName}</span>
                  </div>
                  <div className="descItem">
                    <span className="descKey">Size</span>
                    <span className="descVal">{app.size} MB</span>
                  </div>
                  <div className="descItem">
                    <span className="descKey">Downloads</span>
                    <span className="descVal">{formatDownloads(app.downloads)}+</span>
                  </div>
                  <div className="descItem">
                    <span className="descKey">Reviews</span>
                    <span className="descVal">{app.reviews}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

