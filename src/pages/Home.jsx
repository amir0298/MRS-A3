import { Link } from 'react-router-dom'
import hero from '../assets/hero.png'
import { appsData } from '../data/apps'
import AppCard from '../components/AppCard'
import StatCard from '../components/StatCard'

export default function Home() {
  const topApps = appsData.slice(0, 8)

  return (
    <div className="page">
      <section className="banner">
        <div className="container bannerInner">
          <div className="bannerText">
            <h1 className="bannerTitle">We Build Productive Apps</h1>
            <p className="bannerSubtitle">
              Explore top-rated apps, view details with review charts, and manage
              your installed collection in one place.
            </p>
            <div className="bannerBtns">
              <a
                className="btn btnPrimary"
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noreferrer"
              >
                App Store
              </a>
              <a
                className="btn btnGhost"
                href="https://play.google.com/store/games"
                target="_blank"
                rel="noreferrer"
              >
                Play Store
              </a>
            </div>
          </div>

          <div className="bannerArt" aria-hidden="true">
            <img className="heroImg" src={hero} alt="" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <h2 className="sectionTitle">States</h2>
            <p className="muted">A quick snapshot of our ecosystem.</p>
          </div>
          <div className="statsGrid">
            <StatCard
              label="Total Downloads"
              value="29.6M+"
              hint="Across trending apps"
            />
            <StatCard label="Active Users" value="906K+" hint="Monthly users" />
            <StatCard label="Apps Listed" value="12+" hint="Growing weekly" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHeadRow">
            <div>
              <h2 className="sectionTitle">Top Apps</h2>
              <p className="muted">
                Discover our most popular apps right now.
              </p>
            </div>
            <Link className="btn btnSmall btnGhost" to="/apps">
              Show All
            </Link>
          </div>

          <div className="appsGrid">
            {topApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

