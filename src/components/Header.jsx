import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const ghProfile = 'https://github.com/amir0298'

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `navLink ${isActive ? 'active' : ''}`}
    >
      {children}
    </NavLink>
  )
}

export default function Header() {
  return (
    <header className="header">
      <div className="container headerInner">
        <Link to="/" className="brand" aria-label="Go to home">
          <img className="brandLogo" src={logo} alt="Logo" />
        </Link>

        <nav className="nav" aria-label="Primary navigation">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/apps">Apps</NavItem>
          <NavItem to="/installation">My Installation</NavItem>
        </nav>

        <a
          className="btn btnPrimary"
          href={ghProfile}
          target="_blank"
          rel="noreferrer"
        >
          Contribution
        </a>
      </div>
    </header>
  )
}

