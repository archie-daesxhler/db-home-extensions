import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">
        DB Home Extensions
      </Link>

      <button
        className="nav-burger"
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`nav-links${open ? ' nav-open' : ''}`}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          </li>
        ))}
        <li>
          <Link to="/contact" className="btn btn-gold nav-cta" onClick={() => setOpen(false)}>
            Free Quote
          </Link>
        </li>
      </ul>
    </nav>
  )
}
