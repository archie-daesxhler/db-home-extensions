import { Link } from 'react-router-dom'

const values = [
  {
    title: 'Quality First',
    text: "We never cut corners. Every project is built to the standard we'd expect in our own homes.",
  },
  {
    title: 'Honest Pricing',
    text: 'No hidden costs. Every quote is itemised and transparent before work begins.',
  },
  {
    title: 'Clean & Respectful',
    text: 'We treat every home with care — tidy sites, dust sheets down, and respectful of your daily life.',
  },
  {
    title: 'Communication',
    text: "You'll always know what's happening on your project. One point of contact, regular updates.",
  },
]

const processSteps = [
  {
    num: '01',
    title: 'Free Consultation',
    text: "We visit your home, listen to your vision, and assess what's possible within your budget.",
  },
  {
    num: '02',
    title: 'Design & Planning',
    text: 'We produce detailed plans, handle planning applications where needed, and finalise the spec.',
  },
  {
    num: '03',
    title: 'Build & Project Management',
    text: 'Our team gets to work with daily management, regular updates, and quality checks throughout.',
  },
  {
    num: '04',
    title: 'Finishing & Sign-Off',
    text: 'We walk through every detail with you before handing over a fully completed, snag-free project.',
  },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Who We Are</p>
          <h1>About DB Home Extensions</h1>
          <p className="hero-copy">
            A trusted building company specialising in premium home extensions and renovations.
            Built on craftsmanship, honesty, and results.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="about-story">
          <div className="about-text">
            <h2 className="left-h2">Our Story</h2>
            <p>
              DB Home Extensions was founded with a single goal: to build the kind of extensions
              and renovations that homeowners are genuinely proud of. With over a decade of
              experience across London and the surrounding areas, we've built a reputation for
              delivering exactly what we promise — on time, on budget, and to an exceptional standard.
            </p>
            <p>
              We work on a wide range of projects, from single-room renovations to large
              double-storey extensions, always bringing the same attention to detail and care
              to every build. Our clients come back to us — and send their friends — because
              we treat every home as if it were our own.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <span>10+</span>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <span>200+</span>
              <p>Projects Completed</p>
            </div>
            <div className="stat">
              <span>100%</span>
              <p>Client Recommended</p>
            </div>
            <div className="stat">
              <span>0</span>
              <p>Hidden Costs</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section section-solid">
        <h2>How We Work</h2>
        <div className="grid two">
          {values.map((v) => (
            <article key={v.title} className="card">
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <h2>Our Process</h2>
        <div className="process-list">
          {processSteps.map((step) => (
            <article key={step.num} className="process-item">
              <span className="process-num">{step.num}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section section-solid cta-band">
        <h2>Let's Build Something Great Together</h2>
        <p className="cta-sub">
          Get in touch today for a free, no-obligation consultation.
        </p>
        <Link to="/contact" className="btn btn-gold">
          Get a Free Quote
        </Link>
      </section>
    </>
  )
}
