import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Get In Touch</p>
          <h1>Request a Free Quote</h1>
          <p className="hero-copy">
            Tell us about your project and we'll get back to you within 24 hours with a
            detailed, no-obligation quote.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="contact-layout">

          {/* FORM */}
          <div className="contact-form-wrap">
            {sent ? (
              <div className="form-success">
                <h3>Thanks — we'll be in touch within 24 hours.</h3>
                <p>
                  In the meantime feel free to call us directly on{' '}
                  <a href="tel:+447000000000">+44 7000 000 000</a>.
                </p>
              </div>
            ) : (
              <form className="quote-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    Full Name
                    <input type="text" placeholder="John Smith" required />
                  </label>
                  <label>
                    Phone Number
                    <input type="tel" placeholder="+44 7000 000 000" required />
                  </label>
                </div>
                <label>
                  Email Address
                  <input type="email" placeholder="john@example.com" required />
                </label>
                <label>
                  Type of Project
                  <select required>
                    <option value="">Select a service...</option>
                    <option>Home Extension</option>
                    <option>Full Renovation</option>
                    <option>Loft Conversion</option>
                    <option>Kitchen / Dining Knock-Through</option>
                    <option>Structural Alteration</option>
                    <option>General Building</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Your Postcode
                  <input type="text" placeholder="e.g. SW1A 1AA" />
                </label>
                <label>
                  Tell Us About Your Project
                  <textarea
                    placeholder="Describe what you're looking to do, rough size, timeline, and budget if known..."
                    rows="5"
                  />
                </label>
                <button type="submit" className="btn btn-gold">
                  Send Request
                </button>
              </form>
            )}
          </div>

          {/* CONTACT INFO */}
          <aside className="contact-info">
            <h3>Contact Details</h3>
            <div className="info-row">
              <span className="info-label">Phone</span>
              <a href="tel:+447000000000">+44 7000 000 000</a>
            </div>
            <div className="info-row">
              <span className="info-label">Email</span>
              <a href="mailto:info@dbhomeextensions.co.uk">
                info@dbhomeextensions.co.uk
              </a>
            </div>
            <div className="info-row">
              <span className="info-label">Hours</span>
              <span>Mon – Fri: 8am – 6pm<br />Sat: 9am – 1pm</span>
            </div>
            <div className="info-row">
              <span className="info-label">Area</span>
              <span>London & surrounding areas</span>
            </div>

            <div className="info-badges">
              <span className="badge">Fully Insured</span>
              <span className="badge">Free Consultation</span>
              <span className="badge">No Hidden Costs</span>
              <span className="badge">Fast Response</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
