import { useEffect, useRef, useState } from 'react'
import { useSEO } from '../hooks/useSEO'
import styles from './Contact.module.css'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add(styles.visible); obs.disconnect() } }, { threshold: 0.08 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return <div ref={ref} className={`${styles.fadeIn} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

const interests = ['1-on-1 Strategy Session', '90-Day Accelerator', 'Inner Circle Membership', 'Online Courses', 'General Inquiry']

export default function Contact() {
  useSEO({
    title: 'Contact Michael Cornell — Book a Free Discovery Call',
    description: 'Get in touch with Michael Cornell. Phone: (727) 334-8061 · Email: themichaelcornell@gmail.com · Saint Petersburg, FL. Book a free discovery call to explore coaching options.',
    path: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      mainEntity: { '@id': 'https://themichaelcornell.com/#business' },
    },
  })
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', message: '' })
  const [sent, setSent] = useState(false)
  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  return (
    <main id="main" className={styles.page}>
      {/* ─── HERO ─── */}
      <section className={styles.hero}>
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Get In Touch</span>
            <h1 className={styles.heroTitle}>
              Let's start your<br /><em>next chapter.</em>
            </h1>
            <p className={styles.heroDesc}>
              Whether you're ready to apply for coaching, have a question about a course, or just want to connect — Michael reads every message personally.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── CONTACT GRID ─── */}
      <section className={`section ${styles.contactSection}`}>
        <div className="container" style={{ padding: 0, maxWidth: 'none' }}>
          <div className={styles.contactGrid}>
            {/* Info */}
            <FadeIn className={styles.infoCol}>
              <div className={styles.infoBlock}>
                <span className={styles.expectTitle} style={{ marginBottom: '0' }}>Direct Contact</span>
                <a href="tel:7273348061" className={styles.infoItem}>
                  <span className={styles.infoIcon}>📞</span>
                  <div><span className={styles.infoLabel}>Phone (24/7)</span><span className={styles.infoValue}>(727) 334-8061</span></div>
                </a>
                <a href="mailto:themichaelcornell@gmail.com" className={styles.infoItem}>
                  <span className={styles.infoIcon}>✉️</span>
                  <div><span className={styles.infoLabel}>General Email</span><span className={styles.infoValue}>themichaelcornell@gmail.com</span></div>
                </a>
                <a href="mailto:MichaelCornell89@gmail.com" className={styles.infoItem}>
                  <span className={styles.infoIcon}>📅</span>
                  <div><span className={styles.infoLabel}>Bookings & Events</span><span className={styles.infoValue}>MichaelCornell89@gmail.com</span></div>
                </a>
                <div className={styles.infoItem} style={{ cursor: 'default' }}>
                  <span className={styles.infoIcon}>📍</span>
                  <div><span className={styles.infoLabel}>Office</span><span className={styles.infoValue}>200 2nd Ave S UNIT 741<br />Saint Petersburg, FL 33701</span></div>
                </div>
              </div>

              <div className={styles.expectBlock}>
                <span className={styles.expectTitle}>What to Expect</span>
                <ul className={styles.expectList}>
                  <li><span className={styles.check}>✓</span> Response within 24 hours</li>
                  <li><span className={styles.check}>✓</span> No pressure, no hard sell</li>
                  <li><span className={styles.check}>✓</span> Honest assessment of fit</li>
                  <li><span className={styles.check}>✓</span> Michael reads every message</li>
                </ul>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={120} className={styles.formCol}>
              {sent ? (
                <div className={styles.successMsg}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Message sent.</h3>
                  <p>Michael will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={e => { e.preventDefault(); setSent(true) }}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name">Full Name *</label>
                      <input id="name" name="name" type="text" required placeholder="Your name" value={form.name} onChange={onChange} />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Email *</label>
                      <input id="email" name="email" type="email" required placeholder="your@email.com" value={form.email} onChange={onChange} />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="phone">Phone</label>
                      <input id="phone" name="phone" type="tel" placeholder="(000) 000-0000" value={form.phone} onChange={onChange} />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="interest">I'm interested in</label>
                      <select id="interest" name="interest" value={form.interest} onChange={onChange}>
                        <option value="">Select an option</option>
                        {interests.map(i => <option key={i} value={i}>{i}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message">Message *</label>
                    <textarea id="message" name="message" required rows={5} placeholder="Tell Michael about your current situation and what you want to achieve..." value={form.message} onChange={onChange} />
                  </div>
                  <button type="submit" className={styles.submitBtn}>Send Message ↗</button>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </section>
    </main>
  )
}
