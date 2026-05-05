import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import styles from './Courses.module.css'

function useFadeIn() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add(styles.visible); obs.disconnect() }
    }, { threshold: 0.08 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return ref
}

function FI({ children, delay = 0, className = '' }) {
  const ref = useFadeIn()
  return <div ref={ref} className={`${styles.fi} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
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

const [featured, ...secondary] = courses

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
          <FI className={styles.heroInner}>
            <span className="eyebrow">Self-Paced Learning</span>
            <h1 className={styles.heroTitle}>Elite Education.</h1>
            <p className={styles.heroDesc}>Curated systems for entrepreneurs ready to scale. Built from real businesses, not theory.</p>
            <div className={styles.heroBadges}>
              <span className={styles.badge}>Instant Access</span>
              <span className={styles.badge}>Lifetime Updates</span>
              <span className={styles.badge}>500+ Students</span>
            </div>
          </FI>
        </div>
      </section>

      {/* ─── FEATURED COURSE ─── */}
      <section className={styles.featuredSection}>
        <div className="container">
          <FI>
            <div className={styles.featuredCard}>
              <div className={styles.featuredImgWrap}>
                <div className={styles.featuredImgInner}>
                  <span className={styles.featuredIcon}>{featured.icon}</span>
                </div>
                <span className={styles.featuredBadge}>Flagship Program</span>
              </div>
              <div className={styles.featuredContent}>
                <span className={styles.featuredTag}>Bestseller</span>
                <h2 className={styles.featuredTitle}>{featured.title}</h2>
                <p className={styles.featuredDesc}>{featured.desc}</p>
                <ul className={styles.featuredIncludes}>
                  {featured.includes.map(f => (
                    <li key={f}><span className={styles.check}>✓</span>{f}</li>
                  ))}
                </ul>
                <div className={styles.featuredFooter}>
                  <span className={styles.featuredPrice}>{featured.price}</span>
                  <a href="https://themichaelcornell.com/all-courses" target="_blank" rel="noreferrer" className={styles.btnGold}>
                    Enroll Now →
                  </a>
                </div>
              </div>
            </div>
          </FI>
        </div>
      </section>

      {/* ─── SECONDARY COURSES ─── */}
      <section className={`section ${styles.secondary}`}>
        <div className="container">
          <div className={styles.secondaryHeader}>
            <h3 className={styles.secondaryH}>Core Curriculum</h3>
            <span className={styles.secondaryCount}>{secondary.length} Courses</span>
          </div>
          <div className={styles.courseGrid}>
            {secondary.map((c, i) => (
              <FI key={c.title} delay={i * 70}>
                <div className={styles.courseCard}>
                  <div className={styles.courseImgArea}>
                    <span className={styles.courseCardIcon}>{c.icon}</span>
                  </div>
                  <div className={styles.courseCardContent}>
                    <span className={styles.courseTag}>{c.tag}</span>
                    <h4 className={styles.courseCardTitle}>{c.title}</h4>
                    <p className={styles.courseCardDesc}>{c.desc}</p>
                    <div className={styles.courseCardFooter}>
                      <span className={styles.courseCardPrice}>{c.price}</span>
                      <a href="https://themichaelcornell.com/all-courses" target="_blank" rel="noreferrer" className={styles.btnOutline}>
                        Enroll →
                      </a>
                    </div>
                  </div>
                </div>
              </FI>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className={`section ${styles.testimonials}`}>
        <div className="container">
          <FI className={styles.testimonialsHeader}>
            <span className="eyebrow">Student Results</span>
            <h2 className={styles.testimonialsH}>What they're saying</h2>
          </FI>
          <div className={styles.testimonialGrid}>
            {testimonials.map((t, i) => (
              <FI key={t.name} delay={i * 80}>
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
              </FI>
            ))}
          </div>
        </div>
      </section>

      {/* ─── UPGRADE CTA ─── */}
      <section className={`section ${styles.upgrade}`}>
        <div className="container">
          <FI className={styles.upgradeInner}>
            <span className="eyebrow">Want More?</span>
            <h2 className={styles.upgradeH}>Ready for 1-on-1 coaching?</h2>
            <p className={styles.upgradeDesc}>Courses give you the roadmap. Coaching puts Michael in the driver's seat with you.</p>
            <Link to="/coaching" className={styles.btnLight}>Explore Coaching</Link>
          </FI>
        </div>
      </section>

    </main>
  )
}
