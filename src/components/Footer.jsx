import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-name">DB Home Extensions</p>
          <p>Luxury extensions, renovations, and building works.</p>
        </div>

        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="footer-contact">
          <a href="tel:+447000000000">+44 7000 000 000</a>
          <a href="mailto:info@dbhomeextensions.co.uk">info@dbhomeextensions.co.uk</a>
        </div>
      </div>

      <p className="footer-copy">&copy; {new Date().getFullYear()} DB Home Extensions. All rights reserved.</p>
    </footer>
  )
}
