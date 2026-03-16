import { useEffect, useMemo, useState } from 'react'
import { appsData } from '../data/apps'
import AppCard from '../components/AppCard'

function normalize(s) {
  return String(s || '').trim().toLowerCase()
}

function sortByDownloads(apps, mode) {
  if (mode === 'high') return [...apps].sort((a, b) => b.downloads - a.downloads)
  if (mode === 'low') return [...apps].sort((a, b) => a.downloads - b.downloads)
  return apps
}

export default function AllApps() {
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [sortMode, setSortMode] = useState('none')
  const [debounced, setDebounced] = useState('')

  useEffect(() => {
    setSearching(true)
    const t = setTimeout(() => {
      setDebounced(query)
      setSearching(false)
    }, 350)
    return () => clearTimeout(t)
  }, [query])

  const filtered = useMemo(() => {
    const q = normalize(debounced)
    const base = q
      ? appsData.filter((a) => normalize(a.title).includes(q))
      : appsData
    return sortByDownloads(base, sortMode)
  }, [debounced, sortMode])

  return (
    <div className="page">
      <section className="section sectionTight">
        <div className="container">
          <div className="titleBlock">
            <h1 className="pageTitle">Our All Applications</h1>
            <p className="muted">
              Search, sort by downloads, and open any app to view details.
            </p>
          </div>

          <div className="appsToolbar">
            <div className="appsCount">
              Total Apps: <span className="countPill">{appsData.length}</span>
            </div>

            <div className="toolbarRight">
              <select
                className="select"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value)}
                aria-label="Sort apps by downloads"
              >
                <option value="none">Sort by Downloads</option>
                <option value="high">High-Low</option>
                <option value="low">Low-High</option>
              </select>

              <div className="searchWrap">
                <input
                  className="input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search apps by title..."
                  aria-label="Search apps by title"
                />
                {searching ? <span className="miniSpinner" /> : null}
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="emptyState">No App Found</div>
          ) : (
            <div className="appsGrid appsGridAll">
              {filtered.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

