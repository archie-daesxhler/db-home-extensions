import { Link } from 'react-router-dom'

const services = [
  {
    title: 'Home Extensions',
    desc: 'Rear, side-return, wrap-around, and double-storey extensions. We handle planning, structural work, and finishing so your extension looks like it was always part of the house.',
    tags: ['Rear Extension', 'Side Return', 'Double Storey', 'Wrap-Around'],
  },
  {
    title: 'Full Renovations',
    desc: 'Complete whole-home or room-by-room renovations. From stripping back to bare bones through to premium finish, with a dedicated project manager throughout.',
    tags: ['Kitchen', 'Bathroom', 'Living Spaces', 'Whole Home'],
  },
  {
    title: 'Loft Conversions',
    desc: 'Transform your loft into a bedroom, en-suite, home office, or studio. Dormer, hip-to-gable, and Velux options available.',
    tags: ['Dormer', 'Hip-to-Gable', 'Velux', 'En-Suite'],
  },
  {
    title: 'Kitchen & Dining Knock-Throughs',
    desc: 'Open up your ground floor by removing walls and creating a bright, sociable kitchen-diner. Structural calculations and beam installation handled in-house.',
    tags: ['Structural Wall Removal', 'RSJ Installation', 'Open Plan'],
  },
  {
    title: 'Structural Alterations',
    desc: 'Steel beam installation, wall removals, underpinning, and load-bearing modifications — all managed with full structural engineering sign-off.',
    tags: ['Steel Beams', 'Underpinning', 'Load Bearing', 'RSJ'],
  },
  {
    title: 'General Building',
    desc: 'Brickwork, block-paving, garages, outbuildings, and all general construction work carried out to the same high standard as our premium projects.',
    tags: ['Brickwork', 'Garages', 'Outbuildings', 'Driveways'],
  },
]

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">What We Do</p>
          <h1>Our Services</h1>
          <p className="hero-copy">
            From single-room renovations to large double-storey extensions — every project
            is handled with the same precision, care, and premium finish.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="services-grid">
          {services.map((s) => (
            <article key={s.title} className="service-card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="tag-row">
                {s.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-solid cta-band">
        <h2>Not Sure Which Service You Need?</h2>
        <p className="cta-sub">
          Book a free consultation and we'll advise you on the best approach for your home and budget.
        </p>
        <Link to="/contact" className="btn btn-gold">
          Book Free Consultation
        </Link>
      </section>
    </>
  )
}
