import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import styles from './Courses.module.css'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add(styles.visible); obs.disconnect() } }, { threshold: 0.08 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return <div ref={ref} className={`${styles.fadeIn} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

const courses = [
  {
    icon: '💊', tag: 'Bestseller', featured: true,
    title: 'The Diabetic Resell Blueprint', price: '$397',
    desc: "The exact system Michael used to generate 6 figures a month in the diabetic supply niche. High demand, low competition, no prior experience required. Covers sourcing, pricing, logistics, and VA scaling.",
    includes: ['Finding suppliers & buyers', 'Pricing for maximum margin', 'Building repeat customers', 'VA delegation & automation', 'Scaling to $10k+/month'],
  },
  {
    icon: '📈', tag: 'Core System', featured: false,
    title: 'Scaling With Virtual Assistants', price: '$397',
    desc: "Remove yourself from the daily grind. Learn Michael's complete VA management system — from finding talent, to onboarding, to delegation frameworks that let your business grow without you.",
    includes: ['Where to find quality VAs', 'Onboarding & training systems', 'Delegation frameworks', 'Quality control', 'Building a full VA team'],
  },
  {
    icon: '⚡', tag: 'Advanced', featured: false,
    title: 'CRM Conversion for Dummies', price: '$397',
    desc: "Turn your existing customer base into a recurring revenue machine. Michael's exact retargeting and follow-up sequences — no additional ad spend required.",
    includes: ['CRM setup & optimization', 'Email follow-up sequences', 'Retargeting strategies', 'Customer reactivation', 'Conversion rate optimization'],
  },
  {
    icon: '📦', tag: 'Bundle', featured: false,
    title: 'Pallet System & VA Course', price: '$497',
    desc: "Sourcing liquidation pallets + VA management combined. A powerful income stack — learn to source inventory, price it right, and use VAs to handle the logistics.",
    includes: ['Pallet sourcing & liquidation', 'Grading & pricing inventory', 'Sales channel setup', 'VA management for operations', 'Building a scalable system'],
  },
  {
    icon: '🚀', tag: 'Complete Package', featured: false,
    title: 'Complete Online Business Starter Package', price: '$997',
    desc: "Everything in one bundle — all 4 core courses plus exclusive bonus material on business mindset, operations, and the full business stack Michael runs in his own companies.",
    includes: ['All 4 individual courses', 'Business mindset module', 'Operations & SOPs toolkit', 'Sales scripts library', 'Priority email support', 'Lifetime access & updates'],
  },
]

const testimonials = [
  { name: 'Douglas McGirt', loc: 'New York', text: '"Crossed six figures in my first six months using the Diabetic Resell Blueprint. The system just works."', result: '6 figures in 6 months' },
  { name: 'Tara Williams', loc: 'Atlanta', text: '"The VA course alone saved me 30 hours a week. I finally have time to focus on growth."', result: '30 hrs/week saved' },
  { name: 'James Okafor', loc: 'Houston', text: '"Made back my investment in the CRM course in 2 weeks using the retargeting sequences."', result: 'ROI in 2 weeks' },
]

export default function Courses() {
  useSEO({
    title: 'Self-Paced Courses — Diabetic Resell, VA Systems, CRM',
    description: "The exact systems Michael used to build 6-figure businesses — packaged into step-by-step courses. Diabetic Resell Blueprint, VA Scaling, CRM Conversion, Pallet System, and the Complete Starter Bundle.",
    path: '/courses',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: courses.map((c, i) => ({
        '@type': 'Course',
        position: i + 1,
        name: c.title,
        description: c.desc,
        provider: { '@id': 'https://themichaelcornell.com/#person' },
        offers: {
          '@type': 'Offer',
          price: c.price.replace(/[^0-9]/g, ''),
          priceCurrency: 'USD',
        },
      })),
    },
  })
  return (
    <main id="main" className={styles.page}>
      {/* ─── HERO ─── */}
      <section className={styles.hero}>
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Self-Paced Learning</span>
            <h1 className={styles.heroTitle}>
              The exact systems.<br /><em>Step by step.</em>
            </h1>
            <p className={styles.heroDesc}>Every course is built from Michael's real businesses. Not theory. Start with one, or get everything in the complete package.</p>
            <div className={styles.heroBadges}>
              <span>Instant Access</span>
              <span>Lifetime Updates</span>
              <span>500+ Students</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── COURSES ─── */}
      <section className={styles.list}>
        <div className="container">
          <div className={styles.courseList}>
            {courses.map((c, i) => (
              <FadeIn key={c.title} delay={i * 60}>
                <div className={`${styles.courseCard} ${c.featured ? styles.courseCardFeatured : ''}`}>
                  <div className={styles.courseHeader}>
                    <span className={styles.courseIcon}>{c.icon}</span>
                    <div className={styles.courseMeta}>
                      <span className={styles.courseTag}>{c.tag}</span>
                      <h3 className={styles.courseTitle}>{c.title}</h3>
                    </div>
                    <span className={styles.coursePrice}>{c.price}</span>
                    <span />
                  </div>
                  <div className={styles.courseBody}>
                    <p className={styles.courseDesc}>{c.desc}</p>
                    <ul className={styles.courseIncludes}>
                      {c.includes.map(f => <li key={f}><span className={styles.check}>✓</span>{f}</li>)}
                    </ul>
                  </div>
                  <div className={styles.courseFooter}>
                    <a href="https://themichaelcornell.com/all-courses" target="_blank" rel="noreferrer" className={c.featured ? styles.btnDark : styles.btnOutline}>
                      Enroll Now →
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className={`section ${styles.testimonials}`}>
        <div className="container">
          <FadeIn className={styles.testimonialsHeader}>
            <span className="eyebrow">Student Results</span>
            <h2 className={styles.testimonialsH}>What they're <em>saying</em></h2>
          </FadeIn>
          <div className={styles.testimonialGrid}>
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 80}>
                <div className={styles.testimonialCard}>
                  <p className={styles.testimonialText}>{t.text}</p>
                  <div className={styles.testimonialFooter}>
                    <div>
                      <span className={styles.testimonialName}>{t.name}</span>
                      <span className={styles.testimonialLoc}>{t.loc}</span>
                    </div>
                    <span className={styles.testimonialResult}>{t.result}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── UPGRADE ─── */}
      <section className={styles.upgrade}>
        <div className="container">
          <FadeIn className={styles.upgradeInner}>
            <span className={styles.upgradeEyebrow}>Want More?</span>
            <h2 className={styles.upgradeH}>Ready for<br /><em>1-on-1 coaching?</em></h2>
            <p>Courses give you the roadmap. Coaching puts Michael in the driver's seat with you.</p>
            <div className={styles.upgradeBtns}>
              <Link to="/coaching" className={styles.btnLight}>Explore Coaching</Link>
              <Link to="/contact" className={styles.btnGhost} style={{ color: 'rgba(247,245,240,0.5)', borderColor: 'rgba(247,245,240,0.15)' }}>Book a Free Call ↗</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
