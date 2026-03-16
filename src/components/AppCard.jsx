import { Link } from 'react-router-dom'
import downloadsIcon from '../assets/icon-downloads.png'
import ratingIcon from '../assets/icon-ratings.png'

function formatDownloads(n) {
  const num = Number(n)
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M+`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K+`
  return `${num}`
}

export default function AppCard({ app }) {
  return (
    <Link to={`/apps/${app.id}`} className="appCard">
      <div className="appThumbWrap">
        <img className="appThumb" src={app.image} alt={app.title} />
      </div>
      <div className="appBody">
        <div className="appTitle">{app.title}</div>
        <div className="appMeta">
          <span className="pill">
            <img className="pillIcon" src={downloadsIcon} alt="" />
            {formatDownloads(app.downloads)} downloads
          </span>
          <span className="pill">
            <img className="pillIcon" src={ratingIcon} alt="" />
            {app.ratingAvg.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  )
}

