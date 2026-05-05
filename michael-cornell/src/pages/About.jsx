import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import styles from './About.module.css'

const PHOTOS = {
  portrait: 'https://themichaelcornell.com/wp-content/uploads/2022/10/1-768x632.jpg',
}

function useFadeIn() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add(styles.visible); obs.disconnect() } },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useFadeIn()
  return (
    <div ref={ref} className={`${styles.fadeIn} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

const milestones = [
  { year: '2019', heading: 'The Discovery',      body: 'Discovered diabetic test strip resell. First $10k month within 90 days.' },
  { year: '2020', heading: 'First Scale',         body: 'Scaled to 6 figures/month. Built first VA team. Freed from day-to-day operations.' },
  { year: '2021', heading: 'Into Education',      body: 'Launched first online course. 100+ students in 3 months. Expanded into pallet flipping.' },
  { year: '2022', heading: 'Systems & Community', body: 'CRM conversion system launched. Inner Circle mentorship group opened.' },
  { year: '2023', heading: 'Half a Million',      body: '500+ students coached. $2M+ in collective student revenue generated.' },
  { year: '2024', heading: 'Elite Coaching',      body: 'Opened selective 1-on-1 coaching to entrepreneurs ready to scale past the plateau.' },
]

const pillars = [
  { icon: 'diamond', title: 'Relentless Execution',  desc: 'No fluff, no filler. Every system I teach has been battle-tested in my own businesses first.' },
  { icon: 'public',  title: 'Industry Disruption',   desc: 'Identifying inefficiencies in the market and capitalizing on them to create value.' },
  { icon: 'school',  title: 'Wealth Education',       desc: 'True legacy is built by elevating others. Empowering the next generation of entrepreneurs.' },
]

const values = [
  { icon: '⚡', title: 'Action Over Theory',  desc: 'No fluff, no filler. Every system I teach has been battle-tested in my own businesses first.' },
  { icon: '🔓', title: 'Freedom by Design',   desc: 'A business should fund your life — not consume it. I build systems that run without you.' },
  { icon: '📊', title: 'Systems Thinking',    desc: 'The right process, applied consistently, beats raw hustle every time.' },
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
    <main id="main">

      {/* ─── HERO ─── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>

            {/* Text col */}
            <FadeIn className={styles.heroLeft}>
              <span className={styles.heroEyebrow}>The Origin Story</span>
              <h1 className={styles.heroH1}>The Reseller's <em>Journey.</em></h1>
              <p className={styles.heroBody}>
                Founder. Coach. Entrepreneur. Based in Saint Petersburg, FL. I help entrepreneurs build businesses that fund the life they actually want — not the one they settled for.
              </p>
              <blockquote className={styles.heroQuote}>
                "True disruption doesn't ask for permission. It demands execution."
              </blockquote>
            </FadeIn>

            {/* Photo col */}
            <FadeIn delay={120} className={styles.heroRight}>
              <div className={styles.heroPhotoFrame}>
                <img
                  src={PHOTOS.portrait}
                  alt="Michael Cornell — entrepreneur and business coach"
                  className={styles.heroPhoto}
                  fetchPriority="high"
                  decoding="async"
                  width="768"
                  height="632"
                />
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* ─── CORE PILLARS ─── */}
      <section className={`section ${styles.pillars}`}>
        <div className="container">
          <FadeIn className={styles.pillarsHeader}>
            <h2 className={styles.pillarsH2}>Core Pillars</h2>
            <p className={styles.pillarsSubtitle}>The principles that drive everything Michael builds and teaches.</p>
          </FadeIn>
          <div className={styles.pillarsGrid}>
            {pillars.map((p, i) => (
              <FadeIn key={p.title} delay={i * 80} className={styles.pillarCard}>
                <span className={`material-symbols-outlined ${styles.pillarIcon}`}>{p.icon}</span>
                <h3 className={styles.pillarTitle}>{p.title}</h3>
                <p className={styles.pillarDesc}>{p.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TIMELINE ─── */}
      <section className={`section ${styles.timeline}`}>
        <div className="container">
          <div className={styles.timelineLayout}>

            {/* Sticky left col */}
            <div className={styles.timelineLeft}>
              <FadeIn>
                <h2 className={styles.timelineH2}>The Ascent</h2>
                <p className={styles.timelineSub}>
                  Every milestone on the path from frustrated employee to coach of 500+ entrepreneurs.
                </p>
              </FadeIn>
            </div>

            {/* Right col: timeline items */}
            <div className={styles.timelineRight}>
              {milestones.map((m, i) => (
                <FadeIn key={m.year} delay={i * 70} className={styles.timelineItem}>
                  <div className={styles.timelineDot} data-first={i === 0 ? 'true' : undefined} />
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineYear}>{m.year}</span>
                    <h3 className={styles.timelineHeading}>{m.heading}</h3>
                    <p className={styles.timelineBody}>{m.body}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ─── VALUES GRID ─── */}
      <section className={`section ${styles.valuesSection}`}>
        <div className="container">
          <FadeIn className={styles.valuesHeader}>
            <h2 className={styles.valuesH2}>What I Stand For</h2>
          </FadeIn>
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 80} className={styles.valueCard}>
                <span className={styles.valueIcon}>{v.icon}</span>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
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
            <h2 className={styles.ctaH2}>Ready to write your next chapter?</h2>
            <div className={styles.ctaBtns}>
              <Link to="/coaching" className={styles.btnLight}>View Coaching Options</Link>
              <Link to="/contact" className={styles.btnGhost}>Book a Free Call ↗</Link>
            </div>
          </FadeIn>
        </div>
      </section>

    </main>
  )
}
