import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <div className="footerBrand">
          <img className="footerLogo" src={logo} alt="Logo" />
          <p className="muted">
            A small app store experience built with React Router, localStorage
            installs, and Recharts.
          </p>
        </div>

        <div className="footerCols">
          <div className="footerCol">
            <div className="footerTitle">Explore</div>
            <Link className="footerLink" to="/">
              Home
            </Link>
            <Link className="footerLink" to="/apps">
              Apps
            </Link>
            <Link className="footerLink" to="/installation">
              My Installation
            </Link>
          </div>
          <div className="footerCol">
            <div className="footerTitle">Stores</div>
            <a
              className="footerLink"
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
            >
              App Store
            </a>
            <a
              className="footerLink"
              href="https://play.google.com/store/games"
              target="_blank"
              rel="noreferrer"
            >
              Play Store
            </a>
          </div>
          <div className="footerCol">
            <div className="footerTitle">Support</div>
            <a className="footerLink" href="mailto:hello@appstore.local">
              Contact
            </a>
            <a
              className="footerLink"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="container footerBottom">
        <span className="muted">© {new Date().getFullYear()} App Store</span>
        <span className="muted">Designed & built for FHAAAAAAAA COrporation</span>
      </div>
    </footer>
  )
}

