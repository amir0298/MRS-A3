import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import LoadingOverlay from './LoadingOverlay'

export default function Layout() {
  const location = useLocation()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(t)
  }, [location.pathname])

  return (
    <div className="appShell">
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <LoadingOverlay show={loading} label="Loading page..." />
    </div>
  )
}

