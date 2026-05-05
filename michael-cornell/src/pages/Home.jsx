import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import styles from './Home.module.css'

const PHOTOS = {
  hero:      'https://themichaelcornell.com/wp-content/uploads/2022/10/5-Copy-768x767-1-e1665611009526.png',
  lifestyle: 'https://themichaelcornell.com/wp-content/uploads/elementor/thumbs/9-q1tkx8gwbt4mwp1htwxfm9k94yui4dwrfqrmrya3uo.jpg',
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

function FI({ children, delay = 0, className = '' }) {
  const ref = useFadeIn()
  return (
    <div ref={ref} className={`${styles.fi} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

const testimonials = [
  { name: 'Douglas McGirt', loc: 'New York, NY', result: '6 Figures in 6 Months', text: 'Working with Michael completely changed how I think about business. In six months I crossed six figures in revenue — something I\'d been chasing for years on my own.' },
  { name: 'Tara Williams',  loc: 'Atlanta, GA',  result: '$14k First Month',     text: 'The Diabetic Resell Blueprint alone was worth 10x what I paid. No theory — just the exact system that works.' },
  { name: 'James Okafor',   loc: 'Houston, TX',  result: 'Scaled to 7 Figures',  text: 'His VA scaling system helped me step out of the day-to-day and finally grow. I went from stuck to 7 figures.' },
]

const services = [
  { icon: 'psychology',    title: '1-on-1 Coaching', desc: 'Direct access to a proven operator. Get the diagnosis, the plan, and the accountability to execute it.', cta: 'View Coaching',  to: '/coaching' },
  { icon: 'architecture',  title: 'The Academy',     desc: 'The exact systems used to build multiple 6- and 7-figure businesses — packaged into self-paced courses.', cta: 'Browse Courses', to: '/courses'  },
  { icon: 'forum',         title: 'Book a Free Call', desc: "Not sure where to start? Get on a free 30-minute call and find out exactly where to focus your energy.", cta: 'Get in Touch',  to: '/contact'  },
]

export default function Home() {
  useSEO({
    title: 'Business Coach & Entrepreneur',
    description: 'Stop trading time for money. Work directly with Michael Cornell — coach to 500+ entrepreneurs and $2M+ in student revenue — and build a business that funds the life you want.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Michael Cornell Coaching',
      description: 'Business coaching for entrepreneurs ready to break past revenue ceilings and build self-running operations.',
      provider: { '@id': 'https://themichaelcornell.com/#person' },
      areaServed: 'United States',
      serviceType: ['Business Coaching', 'Mentorship', 'Mastermind'],
    },
  })

  return (
    <main id="main">

      {/* ─── HERO ─── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>

            {/* Left */}
            <div className={styles.heroLeft}>
              <FI>
                <span className="eyebrow">Entrepreneur · Coach</span>
                <h1 className={styles.heroH1}>Stop trading<br />time for money.</h1>
                <p className={styles.heroBody}>
                  I help entrepreneurs build businesses that generate 7-figure revenues without requiring your constant presence — systems that run, scale, and fund the life you actually want.
                </p>
                <div className={styles.heroCtas}>
                  <Link to="/coaching" className={styles.btnDark}>Work With Michael</Link>
                  <Link to="/courses" className={styles.btnOutline}>Browse Courses →</Link>
                </div>
              </FI>
            </div>

            {/* Right — photo */}
            <div className={styles.heroRight}>
              <div className={styles.heroPhotoWrap}>
                <img
                  src={PHOTOS.hero}
                  alt="Michael Cornell, business coach and entrepreneur"
                  className={styles.heroPhoto}
                  fetchPriority="high"
                  decoding="async"
                  width="520"
                  height="520"
                />
                <div className={styles.heroPhotoOverlay} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <div className={styles.statsStrip}>
        <div className="container">
          <div className={styles.statsGrid}>
            {[
              ['500+', 'Students Coached'],
              ['$2M+', 'Student Revenue'],
              ['6',    'Courses Published'],
              ['5+',   'Years Teaching'],
            ].map(([val, lbl]) => (
              <div key={lbl} className={styles.statCell}>
                <span className={styles.statVal}>{val}</span>
                <span className={styles.statLbl}>{lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── NARRATIVE ─── */}
      <section className={`section ${styles.narrative}`}>
        <div className="container">
          <div className={styles.narrativeGrid}>

            {/* Image col */}
            <FI className={styles.narrativeImgWrap}>
              <div className={styles.narrativeImgInner}>
                <div className={styles.narrativeImgBorder} />
                <img
                  src={PHOTOS.lifestyle}
                  alt="Michael Cornell — entrepreneur lifestyle"
                  className={styles.narrativeImg}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </FI>

            {/* Text col */}
            <FI delay={150} className={styles.narrativeText}>
              <span className="eyebrow">The Origin</span>
              <h2 className={styles.narrativeH2}>From reseller to coach. The story behind the system.</h2>
              <p>
                At 24, I was stuck — same income, rising costs, going nowhere. I discovered the diabetic supply resell business almost by accident. Within months I was generating 6 figures a month with no website, no cold calling, and no complicated setup.
              </p>
              <p>
                Once I had the system, I built a VA team to run the day-to-day and freed myself to expand. Today, I've helped 500+ students replicate those same results across multiple niches.
              </p>
              <blockquote className={styles.narrativeQuote}>
                "Your current success is merely the foundation for your ultimate legacy."
              </blockquote>
              <Link to="/about" className={styles.textLink}>Read the full story →</Link>
            </FI>

          </div>
        </div>
      </section>

      {/* ─── SERVICES BENTO ─── */}
      <section className={`section ${styles.services}`}>
        <div className="container">
          <FI className={styles.servicesHeader}>
            <span className="eyebrow">The Blueprint</span>
            <h2 className={styles.servicesH2}>Pathways to elite performance.</h2>
          </FI>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <FI key={s.title} delay={i * 80}>
                <Link to={s.to} className={styles.serviceCard}>
                  <span className={`material-symbols-outlined ${styles.serviceIcon}`}>{s.icon}</span>
                  <h3 className={styles.serviceTitle}>{s.title}</h3>
                  <p className={styles.serviceDesc}>{s.desc}</p>
                  <div className={styles.serviceFooter}>
                    <span className={styles.serviceCta}>{s.cta}</span>
                    <span className={`material-symbols-outlined ${styles.serviceArrow}`}>arrow_forward</span>
                  </div>
                </Link>
              </FI>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED TESTIMONIAL ─── */}
      <section className={`section ${styles.testimonials}`}>
        <div className="container">

          {/* Featured */}
          <FI className={styles.featuredBlock}>
            <hr className={styles.goldLine} />
            <blockquote className={styles.featuredQuote}>
              "Working with Michael completely changed how I think about business. In six months I crossed six figures in revenue — something I'd been chasing for years on my own."
            </blockquote>
            <div className={styles.featuredAttrib}>
              <span className={styles.featuredName}>Douglas McGirt</span>
              <span className={styles.featuredRole}>New York, NY · 6 Figures in 6 Months</span>
            </div>
          </FI>

          {/* Secondary testimonials */}
          <div className={styles.testimonialRow}>
            {testimonials.slice(1).map((t, i) => (
              <FI key={t.name} delay={i * 100} className={styles.testimonialCard}>
                <p className={styles.testimonialText}>"{t.text}"</p>
                <div className={styles.testimonialMeta}>
                  <span className={styles.testimonialName}>{t.name}</span>
                  <span className={styles.testimonialResult}>{t.result}</span>
                </div>
              </FI>
            ))}
          </div>

        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className={styles.finalCta}>
        <div className="container">
          <FI className={styles.finalCtaInner}>
            <span className={styles.finalEyebrow}>Ready to start?</span>
            <h2 className={styles.finalH2}>Build the business that sets you free.</h2>
            <p className={styles.finalBody}>Your next chapter starts with one conversation.</p>
            <div className={styles.finalBtns}>
              <Link to="/contact" className={styles.btnLight}>Book a Free Call ↗</Link>
              <Link to="/coaching" className={styles.btnGhost}>View Coaching →</Link>
            </div>
          </FI>
        </div>
      </section>

    </main>
  )
}
