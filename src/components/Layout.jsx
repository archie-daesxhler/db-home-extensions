import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'

export default function Layout({ children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="site">
      <Nav />
      <main>{children}</main>
      <Footer />
      <a className="mobile-call" href="tel:+447000000000">
        Call Now
      </a>
    </div>
  )
}
