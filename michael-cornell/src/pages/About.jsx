import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import styles from './About.module.css'

const PHOTOS = {
  portrait: 'https://themichaelcornell.com/wp-content/uploads/2022/10/1-768x632.jpg',
  running:  'https://themichaelcornell.com/wp-content/uploads/elementor/thumbs/17-q1tkx1w0zyv26tyrk9el3pe0lfaqcm7ghcpee20wsg.jpg',
}

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add(styles.visible); obs.disconnect() } }, { threshold: 0.08 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return <div ref={ref} className={`${styles.fadeIn} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

const milestones = [
  { year: '2019', event: 'Discovered diabetic test strip resell. First $10k month within 90 days.' },
  { year: '2020', event: 'Scaled to 6 figures/month. Built first VA team. Freed from day-to-day operations.' },
  { year: '2021', event: 'Launched first online course. 100+ students in 3 months. Expanded into pallet flipping.' },
  { year: '2022', event: 'CRM conversion system launched. Inner Circle mentorship group opened.' },
  { year: '2023', event: '500+ students coached. $2M+ in collective student revenue generated.' },
  { year: '2024', event: 'Opened selective 1-on-1 coaching to entrepreneurs ready to scale past the plateau.' },
]

const values = [
  { icon: '⚡', title: 'Action Over Theory', desc: 'No fluff, no filler. Every system I teach has been battle-tested in my own businesses first.' },
  { icon: '🔓', title: 'Freedom by Design',  desc: "A business should fund your life — not consume it. I build systems that run without you." },
  { icon: '📊', title: 'Systems Thinking',   desc: 'The right process, applied consistently, beats raw hustle every time.' },
  { icon: '🤝', title: 'Real Accountability', desc: "I'm in the trenches with every client. Not a course creator — a partner in your growth." },
]

export default function About() {
  useSEO({
    title: 'About Michael Cornell — The Full Story',
    description: "From dead-end job at 24 to coaching 500+ entrepreneurs and generating $2M+ in student revenue. Michael Cornell's full journey, values, and approach to building businesses that fund the life you actually want.",
    path: '/about',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      mainEntity: { '@id': 'https://themichaelcornell.com/#person' },
      description: "Michael Cornell's biography, journey, and values.",
    },
  })
  return (
    <main id="main" className={styles.page}>
      <section className={styles.hero}>
        {/* Top bar */}
        <div className={styles.heroBar}>
          <div className={styles.barCol}><span>Michael Cornell</span><span>Business Coach</span></div>
          <div className={styles.barCol}><span>Entrepreneur · Coach</span><span>(Saint Petersburg, FL)</span></div>
          <div className={styles.barCol}><a href="tel:7273348061">(727) 334-8061</a><a href="mailto:themichaelcornell@gmail.com">themichaelcornell@gmail.com</a></div>
          <div className={styles.barCol}><a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube ↗</a></div>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.heroLeft}>
            <div className={styles.heroName}>
              <span>MICHAEL</span>
              <span className={styles.heroNameLast}>Cornell</span>
            </div>
          </div>
          <div className={styles.heroRight}>
            <p className={styles.heroTagline}>
              "I help entrepreneurs build businesses that fund the life they actually want — not the one they settled for."
            </p>
            <p>Founder. Coach. Entrepreneur. Based in Saint Petersburg, FL.</p>
            <div className={styles.heroContacts}>
              <a href="tel:7273348061" className={styles.contactItem}>
                <span className={styles.contactLabel}>Phone</span>
                <span className={styles.contactVal}>(727) 334-8061</span>
              </a>
              <a href="mailto:themichaelcornell@gmail.com" className={styles.contactItem}>
                <span className={styles.contactLabel}>Email</span>
                <span className={styles.contactVal}>themichaelcornell@gmail.com</span>
              </a>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>Location</span>
                <span className={styles.contactVal}>Saint Petersburg, FL 33701</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STORY ─── */}
      <section className={`section ${styles.story}`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <FadeIn>
              <span className="eyebrow">The Full Story</span>
              <h2 className={styles.storyH}>How I got here</h2>
            </FadeIn>
            <div className={styles.storyText}>
              <FadeIn delay={80}>
                <p className={styles.storyLead}>Everyone told me to get a degree, find a good job, work my way up the ladder. I tried that — and it nearly broke me.</p>
              </FadeIn>
              <FadeIn delay={160}><p>At 24, I was stuck in a dead-end job, living paycheck to paycheck. I knew there had to be a better way. I stumbled into the diabetic supply resell business almost by accident — and within months I was generating 6 figures a month with no website and no cold calling.</p></FadeIn>
              <FadeIn delay={240}><p>Once I had the system, I built a team of virtual assistants to run the day-to-day and freed myself to expand into new opportunities: pallet flipping, CRM conversion systems, and eventually — teaching others how to do the same.</p></FadeIn>
              <FadeIn delay={320}><p>Today I've helped 500+ students build businesses across multiple niches, generating millions in collective revenue. The mission hasn't changed: help people build the business that sets them free.</p></FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TIMELINE ─── */}
      <section className={`section ${styles.milestones}`}>
        <div className="container">
          <FadeIn className={styles.milestonesHeader}>
            <span className="eyebrow">Timeline</span>
            <h2 className={styles.milestonesH}>The journey, <em>year by year</em></h2>
          </FadeIn>
          <div className={styles.timeline}>
            {milestones.map((m, i) => (
              <FadeIn key={m.year} delay={i * 70} className={styles.timelineItem}>
                <span className={styles.timelineYear}>{m.year}</span>
                <p className={styles.timelineEvent}>{m.event}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VALUES ─── */}
      <section className={`section ${styles.values}`}>
        <div className="container">
          <FadeIn className={styles.valuesHeader}>
            <span className="eyebrow">What I Stand For</span>
            <h2 className={styles.valuesH}>My core <em>beliefs</em></h2>
          </FadeIn>
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 80}>
                <div className={styles.valueCard}>
                  <span className={styles.valueIcon}>{v.icon}</span>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <FadeIn className={styles.ctaInner}>
            <span className={styles.ctaEyebrow}>Let's Build Together</span>
            <h2 className={styles.ctaH}>Ready to write<br /><em>your next chapter?</em></h2>
            <p>I take on a limited number of coaching clients to ensure every person gets the attention they deserve. If you're serious — let's talk.</p>
            <div className={styles.ctaBtns}>
              <Link to="/coaching" className={styles.btnLight}>View Coaching Options</Link>
              <Link to="/contact" className={styles.btnGhost} style={{ color: 'rgba(247,245,240,0.5)', borderColor: 'rgba(247,245,240,0.15)' }}>Book a Free Call ↗</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
