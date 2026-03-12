import { Link } from 'react-router-dom'

const projects = [
  {
    type: 'Rear Extension',
    before: 'Narrow Rear Kitchen',
    after: 'Open-Plan Family Kitchen & Dining',
    detail: 'Full rear extension adding 32m² of open-plan living space with bi-fold doors.',
  },
  {
    type: 'Loft Conversion',
    before: 'Unused Storage Loft',
    after: 'Premium Master Suite with En-Suite',
    detail: 'Dormer loft conversion creating a master bedroom, walk-in wardrobe, and en-suite bathroom.',
  },
  {
    type: 'Side-Return Extension',
    before: 'Galley Kitchen',
    after: 'Spacious Kitchen-Diner',
    detail: 'Side-return infill extension widening the ground floor and opening up the kitchen-diner.',
  },
  {
    type: 'Full Renovation',
    before: 'Dated 1980s Interior',
    after: 'Contemporary Open-Plan Home',
    detail: 'Full internal reconfiguration and premium finish across all rooms.',
  },
  {
    type: 'Double-Storey Extension',
    before: 'Small Ground & First Floor',
    after: 'Additional Bedroom + Expanded Living Room',
    detail: 'Double-storey rear extension adding a new bedroom above an enlarged family room.',
  },
  {
    type: 'Structural Alteration',
    before: 'Three Separate Ground Floor Rooms',
    after: 'Large Open Living Space',
    detail: 'RSJ installation and load-bearing wall removal across three ground floor rooms.',
  },
]

export default function Projects() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Our Work</p>
          <h1>Recent Projects</h1>
          <p className="hero-copy">
            Every project tells a story of transformation. Browse our before &amp; after
            highlights below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.type + p.before} className="project-card">
              <div className="ba-row">
                <div className="ba-panel ba-before">
                  <span className="label">Before</span>
                  <h4>{p.before}</h4>
                </div>
                <div className="ba-arrow">→</div>
                <div className="ba-panel ba-after">
                  <span className="label">After</span>
                  <h4>{p.after}</h4>
                </div>
              </div>
              <div className="project-meta">
                <span className="tag">{p.type}</span>
                <p>{p.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-solid cta-band">
        <h2>Want Results Like These?</h2>
        <p className="cta-sub">
          Get in touch for a free consultation and quote — we'll show you exactly what's possible
          for your home.
        </p>
        <Link to="/contact" className="btn btn-gold">
          Start Your Project
        </Link>
      </section>
    </>
  )
}
