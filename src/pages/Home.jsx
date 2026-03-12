import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const values = [
  {
    title: 'Reliable Delivery',
    text: 'Clear timelines, clear communication, and projects completed exactly to spec.',
  },
  {
    title: 'High-End Craftsmanship',
    text: 'Precision finishes and premium materials from structural work through to detail.',
  },
  {
    title: 'Trusted By Homeowners',
    text: 'Recommended for professionalism, cleanliness, and consistent outcomes.',
  },
]

const services = [
  { name: 'Home Extensions', desc: 'Rear, side-return, wrap-around — designed to blend seamlessly with your property.' },
  { name: 'Full Renovations', desc: 'Whole-home transformations managed end-to-end with a dedicated project lead.' },
  { name: 'Loft Conversions', desc: 'Unlock your roof space with a premium loft suite, bedroom, or study.' },
]

const testimonials = [
  {
    quote: 'The extension looks like it was always part of the house. Outstanding quality.',
    name: 'S. Rahman',
  },
  {
    quote: 'Professional team, tidy site, and excellent communication from day one.',
    name: 'J. Turner',
  },
  {
    quote: 'They delivered exactly what was promised and the finish is exceptional.',
    name: 'A. Collins',
  },
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
})

export default function Home() {
  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="hero-overlay" />
        <div className="hero-inner">
          <motion.p className="eyebrow" {...fade(0)}>
            DB Home Extensions
          </motion.p>
          <motion.h1 {...fade(0.1)}>
            Luxury Home Extensions Built To Last
          </motion.h1>
          <motion.p className="hero-copy" {...fade(0.2)}>
            We design and build premium extensions, renovations, and structural
            upgrades that elevate daily living and add long-term value.
          </motion.p>
          <motion.div className="hero-actions" {...fade(0.3)}>
            <Link className="btn btn-gold" to="/contact">
              Get a Free Quote
            </Link>
            <Link className="btn btn-ghost" to="/projects">
              View Recent Work
            </Link>
          </motion.div>
        </div>
      </header>

      {/* VALUE */}
      <section className="section" id="value">
        <h2>Why Homeowners Choose Us</h2>
        <div className="grid three">
          {values.map((v) => (
            <article key={v.title} className="card">
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section section-solid">
        <h2>What We Build</h2>
        <div className="grid three">
          {services.map((s) => (
            <article key={s.name} className="card">
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
        <div className="section-cta">
          <Link to="/services" className="btn btn-ghost">
            See All Services
          </Link>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="section" id="trust">
        <h2>Trust &amp; Credentials</h2>
        <div className="badges">
          <span>Fully Insured</span>
          <span>10+ Years Experience</span>
          <span>Building Regs Compliant</span>
          <span>Dedicated Project Lead</span>
          <span>Free Consultation</span>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-solid" id="reviews">
        <h2>Client Reviews</h2>
        <div className="grid three">
          {testimonials.map((t) => (
            <article key={t.name} className="card card-quote">
              <p>"{t.quote}"</p>
              <h3>{t.name}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section cta-band">
        <h2>Ready to Transform Your Home?</h2>
        <p className="cta-sub">
          Book a free, no-obligation consultation and get a detailed quote within 48 hours.
        </p>
        <Link to="/contact" className="btn btn-gold">
          Request a Free Quote
        </Link>
      </section>
    </>
  )
}
