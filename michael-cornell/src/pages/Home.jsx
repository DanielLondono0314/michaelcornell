import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import { useFadeIn } from '../hooks/useFadeIn'
import styles from './Home.module.css'

const PHOTOS = {
  hero:      'https://themichaelcornell.com/wp-content/uploads/2022/10/5-Copy-768x767-1-e1665611009526.png',
  lifestyle: 'https://themichaelcornell.com/wp-content/uploads/elementor/thumbs/9-q1tkx8gwbt4mwp1htwxfm9k94yui4dwrfqrmrya3uo.jpg',
  running:   'https://themichaelcornell.com/wp-content/uploads/elementor/thumbs/17-q1tkx1w0zyv26tyrk9el3pe0lfaqcm7ghcpee20wsg.jpg',
}

function FI({ children, delay = 0, className = '' }) {
  const ref = useFadeIn(styles.visible)
  return (
    <div ref={ref} className={`${styles.fi} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

const tiers = [
  { n: '01', title: 'Strategy Session',   price: 'From $497',     desc: '60-min call · Diagnosis & roadmap',            cta: 'Book a Session', href: '/coaching#strategy' },
  { n: '02', title: '90-Day Accelerator', price: 'From $2,997',   desc: 'Full build · Weekly calls · 3 months',         cta: 'Apply Now',      href: '/coaching#accelerator', featured: true },
  { n: '03', title: 'Inner Circle',       price: 'From $997/mo',  desc: '12 seats · Waitlist applies · Monthly access', cta: 'Join Waitlist',  href: '/coaching#inner' },
]

const testimonials = [
  { name: 'Douglas McGirt', loc: 'New York, NY', text: '"Working with Michael completely changed how I think about business. In six months I crossed six figures in revenue — something I\'d been chasing for years on my own."', result: '6 figures in 6 months' },
  { name: 'Tara Williams',  loc: 'Atlanta, GA',  text: '"The Diabetic Resell Blueprint alone was worth 10x what I paid. No theory — just the exact system that works."', result: '$14k first month' },
  { name: 'James Okafor',   loc: 'Houston, TX',  text: '"His VA scaling system helped me step out of the day-to-day and finally grow. I went from stuck to 7 figures."', result: 'Scaled to 7 figures' },
]

const courses = [
  { icon: '—', title: 'The Diabetic Resell Blueprint',           price: '$397' },
  { icon: '—', title: 'Scaling With Virtual Assistants',         price: '$397' },
  { icon: '—', title: 'CRM Conversion for Dummies',              price: '$397' },
  { icon: '—', title: 'Pallet System & VA Course',               price: '$497' },
  { icon: '—', title: 'Complete Online Business Starter Package',price: '$997' },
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
        {/* Top info bar */}
        <div className={styles.heroBar}>
          <div className={styles.barCol}>
            <span>Entrepreneur · Coach</span>
            <span>(Saint Petersburg, FL)</span>
          </div>
          <div className={styles.barCol}>
            <a href="tel:7273348061">(727) 334-8061</a>
            <a href="mailto:themichaelcornell@gmail.com">themichaelcornell@gmail.com</a>
          </div>
          <div className={styles.barCol}>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube ↗</a>
          </div>
        </div>

        {/* Main hero grid */}
        <div className={styles.heroMain}>
          <div className={styles.heroLeft}>
            <p className={styles.heroIntro}>
              Stop trading<br />time for money.
            </p>
            <p className={styles.heroBody}>
              Whether you're starting from zero or stuck at a revenue plateau, I help entrepreneurs build businesses that run, scale, and fund the life they actually want — without trading every hour of their day to do it.
            </p>
            <div className={styles.heroStats}>
              {[['500+','Students Coached'],['$2M+','Revenue Generated'],['6','Courses Published'],['5+','Years Teaching']].map(([v, l]) => (
                <div key={l} className={styles.stat}>
                  <span className={styles.statVal}>{v}</span>
                  <span className={styles.statLbl}>{l}</span>
                </div>
              ))}
            </div>
            <span className={styles.heroStatsFootnote}>
              Numbers tracked since 2019 · Updated 2026
            </span>
            <div className={styles.heroActions}>
              <Link to="/coaching" className={styles.btnDark}>Work With Michael</Link>
              <Link to="/courses" className={styles.btnGhost}>Browse Courses →</Link>
            </div>
          </div>
          <div className={styles.heroRight}>
            <img
              src={PHOTOS.hero}
              alt="Michael Cornell, business coach and entrepreneur"
              className={styles.heroPhoto}
              fetchPriority="high"
              decoding="async"
              width="520"
              height="520"
            />
          </div>
        </div>

        {/* Big name */}
        <div className={styles.heroName}>
          <span className={styles.heroFirst}>MICHAEL</span>
          <span className={styles.heroLast}>CORNELL</span>
        </div>

        {/* Bottom contact row */}
        <div className={styles.heroBottom}>
          <div className={styles.heroBottomItem}>
            <span className={styles.heroBottomVal}>(727) 334-8061</span>
            <span className={styles.heroBottomLbl}>Call for a free consultation</span>
          </div>
          <div className={styles.heroDividerV} />
          <div className={styles.heroBottomItem}>
            <span className={styles.heroBottomVal}>themichaelcornell@gmail.com</span>
            <span className={styles.heroBottomLbl}>Write for a free consultation</span>
          </div>
        </div>
      </section>

      {/* ─── NICHES STRIP ─── */}
      <div className={styles.strip}>
        <div className={styles.stripInner}>
          <span className={styles.stripLabel}>Niches I&apos;ve coached across</span>
          <span className={styles.stripDivider} aria-hidden="true" />
          {['Diabetic Resell', 'Pallet Flipping', 'Amazon FBA', 'VA Operations', 'CRM Conversion', 'Online Service Biz', 'Resell Brokerage'].map((item, i) => (
            <span key={i} className={styles.stripItem}>{item}</span>
          ))}
        </div>
      </div>

      {/* ─── STORY ─── */}
      <section className={`section ${styles.story}`}>
        <div className={styles.storyGrid}>
          <FI className={styles.storyPhoto}>
            <img src={PHOTOS.lifestyle} alt="Michael Cornell — entrepreneur lifestyle" loading="lazy" decoding="async" />
          </FI>
          <FI delay={150} className={styles.storyText}>
            <span className="eyebrow">The Origin</span>
            <h2 className={styles.storyH}>
              I rejected the<br /><em>conventional path.</em>
            </h2>
            <p className={styles.storyLead}>
              No degree required. No boss. No waiting 40 years to enjoy your money.
            </p>
            <p>
              At 24, I was stuck — same income, rising costs, going nowhere. I discovered the diabetic supply resell business almost by accident. Within months I was generating 6 figures a month with no website, no cold calling, and no complicated setup.
            </p>
            <p>
              Once I had the system, I built a VA team to run the day-to-day and freed myself to expand. Today, I've helped 500+ students replicate those same results across multiple niches.
            </p>
            <Link to="/about" className={styles.textLink}>Read the full story →</Link>
          </FI>
        </div>
      </section>

      {/* ─── PAIN POINTS ─── */}
      <section className={styles.painSection}>
        <div className="container">
          <FI className={styles.painHeader}>
            <span className="eyebrow">Sound Familiar?</span>
            <h2 className={styles.painH}>Where most entrepreneurs<br /><em>get stuck.</em></h2>
          </FI>
          <div className={styles.painGrid}>
            {[
              { n: '01', title: 'Revenue ceiling',       body: "You've hit a number and can't break past it — no matter how many more hours you put in." },
              { n: '02', title: 'Business runs you',     body: "Take a week off and everything falls apart. You're the bottleneck in your own company." },
              { n: '03', title: "Can't delegate",        body: "Every time you try to hire or hand off work, it creates more problems than it solves." },
              { n: '04', title: 'No path to scale',      body: "You know you need systems but don't know where to start — or which lever actually moves the needle." },
            ].map((p, i) => (
              <FI key={p.n} delay={i * 70} className={styles.painCard}>
                <span className={styles.painN}>{p.n}</span>
                <h4 className={styles.painTitle}>{p.title}</h4>
                <p className={styles.painBody}>{p.body}</p>
              </FI>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COACHING MENU ─── */}
      <section className={`section ${styles.coachingSection}`}>
        <div className="container">
          <FI className={styles.coachingHeader}>
            <span className="eyebrow">Work Directly With Michael</span>
            <h2>Choose your<br /><em>path forward.</em></h2>
          </FI>

          <div className={styles.coachingMenu}>
            {tiers.map((t, i) => (
              <FI key={t.title} delay={i * 80}>
                <Link to={t.href} className={`${styles.menuRow} ${t.featured ? styles.menuRowFeatured : ''}`}>
                  <span className={styles.menuN}>{t.n}</span>
                  <span className={styles.menuTitle}>{t.title}</span>
                  <span className={styles.menuDesc}>{t.desc}</span>
                  <span className={styles.menuPrice}>{t.price}</span>
                  <span className={styles.menuArrow}>→</span>
                </Link>
              </FI>
            ))}
          </div>

          <FI delay={300} className={styles.coachingFooter}>
            <Link to="/coaching" className={styles.btnDark}>See Full Coaching Details</Link>
          </FI>
        </div>
      </section>

      {/* ─── FEATURED TESTIMONIAL ─── */}
      <section className={`section ${styles.testimonialSection}`}>
        <div className="container">
          <FI className={styles.featuredQuote}>
            <div className={styles.stars}>
              {[1,2,3,4,5].map(s => <span key={s} className={styles.star}>★</span>)}
            </div>
            <p className={styles.quoteText}>
              "Working with Michael completely changed how I think about business. In six months I crossed six figures in revenue — something I'd been chasing for years on my own."
            </p>
            <div className={styles.quoteAttrib}>
              <span className={styles.quoteName}>Douglas McGirt</span>
              <span className={styles.quoteLoc}>New York, NY · 6 Figures in 6 Months</span>
            </div>
          </FI>

          <div className={styles.testimonialRow}>
            {testimonials.slice(1).map((t, i) => (
              <FI key={t.name} delay={i * 100} className={styles.testimonialMinor}>
                <p className={styles.testimonialText}>{t.text}</p>
                <div className={styles.testimonialMeta}>
                  <span className={styles.testimonialName}>{t.name}</span>
                  <span className={styles.testimonialResult}>{t.result}</span>
                </div>
              </FI>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COURSES TEASER ─── */}
      <section className={`section ${styles.coursesSection}`}>
        <div className={styles.coursesGrid}>
          <FI className={styles.coursesLeft}>
            <span className="eyebrow">Self-Paced Learning</span>
            <h2>Learn at your<br /><em>own pace.</em></h2>
            <p>
              Not ready for 1-on-1 coaching? Start with the exact systems Michael used — packaged into step-by-step courses you can apply immediately.
            </p>
            <Link to="/courses" className={styles.btnDark} style={{ marginTop: '2rem' }}>Browse All Courses</Link>
          </FI>
          <FI delay={120} className={styles.coursesRight}>
            {courses.map((c) => (
              <div key={c.title} className={styles.courseRow}>
                <span className={styles.courseTitle}>{c.title}</span>
                <span className={styles.coursePrice}>{c.price}</span>
              </div>
            ))}
          </FI>
        </div>
      </section>

      {/* ─── LIFESTYLE PHOTO BREAK ─── */}
      <div className={styles.photoBreak}>
        <img src={PHOTOS.running} alt="Michael Cornell running outdoors" loading="lazy" decoding="async" />
        <div className={styles.photoBreakOverlay}>
          <p className={styles.photoBreakText}>
            "The business should fund the life.<br/>Not consume it."
          </p>
          <span className={styles.photoBreakAttrib}>— Michael Cornell</span>
        </div>
      </div>

      {/* ─── FINAL CTA ─── */}
      <section className={styles.finalCta}>
        <div className="container">
          <FI className={styles.finalCtaInner}>
            <span className={styles.finalEyebrow}>Limited Spots · 8–12 Active Clients</span>
            <h2 className={styles.finalH}>
              Build the business<br /><em>that sets you free.</em>
            </h2>
            <p>One application. One call. A clear answer on whether we should work together.</p>
            <div className={styles.finalBtns}>
              <Link to="/contact" className={styles.btnLight}>Apply for Coaching ↗</Link>
              <Link to="/coaching" className={styles.btnLightGhost}>See All Tiers →</Link>
            </div>
          </FI>
        </div>
      </section>

    </main>
  )
}
