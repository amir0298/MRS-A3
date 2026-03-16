import { Link, useLocation } from 'react-router-dom'
import errorImg from '../assets/error-404.png'

export default function NotFound() {
  const location = useLocation()
  return (
    <div className="page">
      <div className="container">
        <div className="notFoundCard">
          <img className="notFoundImg" src={errorImg} alt="404" />
          <h1 className="pageTitle">Oops, page not found!</h1>
          <p className="muted">
            No match for <code className="inlineCode">{location.pathname}</code>
          </p>
          <Link className="btn btnPrimary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

