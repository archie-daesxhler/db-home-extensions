import { motion } from 'framer-motion'

const valuePoints = [
  {
    title: 'Reliable Delivery',
    text: 'Clear timelines, clear communication, and projects completed to spec.',
  },
  {
    title: 'High-End Craftsmanship',
    text: 'Precision finishes and premium materials from structural work to detail.',
  },
  {
    title: 'Trusted By Homeowners',
    text: 'Recommended for professionalism, cleanliness, and consistent outcomes.',
  },
]

const services = [
  'Home Extensions',
  'Full Renovations',
  'Kitchen + Dining Knock-Throughs',
  'Loft Conversions',
  'Structural Alterations',
  'General Building',
]

const processSteps = [
  'Consultation',
  'Design + Planning',
  'Build + Project Management',
  'Finishing + Sign-Off',
]

const testimonials = [
  {
    quote:
      'The extension looks like it was always part of the house. Outstanding quality.',
    name: 'S. Rahman',
  },
  {
    quote:
      'Professional team, tidy site, and excellent communication from day one.',
    name: 'J. Turner',
  },
  {
    quote:
      'They delivered exactly what was promised and the finish is exceptional.',
    name: 'A. Collins',
  },
]

function App() {
  return (
    <div className="site">
      <header className="hero">
        <div className="hero-overlay" />
        <div className="hero-inner">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            DB Home Extensions
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Luxury Home Extensions Built To Last
          </motion.h1>
          <motion.p
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We design and build premium extensions, renovations, and structural
            upgrades that elevate daily living and add long-term value.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a className="btn btn-gold" href="#quote">
              Get a Free Quote
            </a>
            <a className="btn btn-ghost" href="#projects">
              View Recent Work
            </a>
          </motion.div>
        </div>
      </header>

      <main>
        <section className="section" id="value">
          <h2>Why Homeowners Choose Us</h2>
          <div className="grid three">
            {valuePoints.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-solid" id="services">
          <h2>Our Services</h2>
          <div className="grid three compact">
            {services.map((service) => (
              <article key={service} className="card">
                <h3>{service}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <h2>Before / After Highlights</h2>
          <div className="gallery">
            <article className="panel">
              <p className="label">Before</p>
              <h3>Narrow Rear Kitchen</h3>
            </article>
            <article className="panel">
              <p className="label">After</p>
              <h3>Open-Plan Family Extension</h3>
            </article>
            <article className="panel">
              <p className="label">Before</p>
              <h3>Unused Loft Space</h3>
            </article>
            <article className="panel">
              <p className="label">After</p>
              <h3>Premium Loft Suite</h3>
            </article>
          </div>
        </section>

        <section className="section section-solid" id="process">
          <h2>Our Process</h2>
          <div className="process">
            {processSteps.map((step, index) => (
              <article key={step} className="process-step">
                <span>{index + 1}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="trust">
          <h2>Trust + Credentials</h2>
          <div className="badges">
            <span>Fully Insured</span>
            <span>10+ Years Experience</span>
            <span>Building Regs Compliant</span>
            <span>Dedicated Project Lead</span>
          </div>
        </section>

        <section className="section" id="reviews">
          <h2>Client Reviews</h2>
          <div className="grid three">
            {testimonials.map((item) => (
              <article key={item.name} className="card">
                <p>"{item.quote}"</p>
                <h3>{item.name}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-solid quote" id="quote">
          <h2>Request An Instant Quote</h2>
          <form className="quote-form">
            <input type="text" placeholder="Full Name" aria-label="Full Name" />
            <input type="tel" placeholder="Phone Number" aria-label="Phone" />
            <input type="email" placeholder="Email" aria-label="Email" />
            <textarea placeholder="Tell us about your project" rows="4" />
            <button type="submit" className="btn btn-gold">
              Request Quote
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>DB Home Extensions</p>
        <p>Luxury extensions, renovations, and building works.</p>
      </footer>

      <a className="mobile-call" href="tel:+447000000000">
        Call Now
      </a>
    </div>
  )
}

export default App
