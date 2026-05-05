import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import styles from './Coaching.module.css'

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

const tiers = [
  {
    n: '01', title: 'Strategy Session', subtitle: 'Clarity in one call',
    price: 'From $497', duration: '60 minutes', featured: false,
    desc: "One focused call that cuts through the noise. We diagnose your situation, map your highest-leverage opportunities, and hand you a clear 30-day roadmap you can execute the day after our call.",
    includes: ['60-min 1-on-1 video call', 'Pre-call business audit form', 'Live diagnosis & opportunity mapping', 'Custom 30-day action roadmap', 'Session recording + summary doc'],
    idealFor: "You're starting out, feeling stuck, or need a sharp outside perspective on your next move.",
    cta: 'Book a Strategy Session',
  },
  {
    n: '02', title: '90-Day Accelerator', subtitle: 'Complete transformation',
    price: 'From $2,997', duration: '3 months', featured: true,
    desc: "The full build. We construct your business system from the ground up — product, operations, VA management, sales, and scale — with weekly 1-on-1 calls and direct access throughout the entire 90 days.",
    includes: ['Weekly 1-on-1 strategy calls', 'Full business buildout', 'VA hiring, training & systems', 'CRM & sales conversion setup', 'Direct WhatsApp access', 'All courses included', 'Post-program 30-day check-in'],
    idealFor: "You're serious about building a real business and want Michael in your corner every step of the way.",
    cta: 'Apply for the Accelerator',
  },
  {
    n: '03', title: 'Inner Circle', subtitle: 'Ongoing accountability',
    price: 'From $997/mo', duration: 'Monthly rolling', featured: false,
    desc: "Monthly access to Michael and a curated group of high-performing entrepreneurs. Stay accountable, get answers fast, and stay surrounded by people who are actually executing.",
    includes: ['Monthly group strategy call', '2x 1-on-1 calls per month', 'Private community access', 'Full course library', 'Priority email support', 'Quarterly reviews'],
    idealFor: "You have momentum but need ongoing accountability, strategy, and a high-level peer network.",
    cta: 'Join the Inner Circle',
  },
]

const process = [
  { step: '01', title: 'Apply', desc: 'Fill out a short form so Michael can understand your situation and confirm fit.' },
  { step: '02', title: 'Discovery Call', desc: 'Free 20-min call to align on goals and confirm the right program for you.' },
  { step: '03', title: 'Onboarding', desc: "Complete a detailed business audit so we don't waste a single minute in session." },
  { step: '04', title: 'Execute', desc: 'Clear agenda every session. You leave with specific, actionable next steps every week.' },
]

const faqs = [
  { q: 'How many clients do you take at once?', a: "I keep the roster to 8-12 active clients at a time — so every person gets real attention." },
  { q: 'What kind of businesses do you work with?', a: "Resell businesses, VA-powered operations, and online business systems. If you're in e-commerce, reselling, or building an online service business, we're a great fit." },
  { q: 'Do I need prior business experience?', a: "No. The Strategy Session and 90-Day Accelerator are beginner-friendly. You need coachability, commitment, and willingness to execute." },
  { q: 'How quickly can I see results?', a: "Strategy Session clients often deploy immediate actions within days. Accelerator clients typically see meaningful revenue within 30-60 days." },
  { q: 'Is there a refund policy?', a: "Because my coaching is a service involving my time, there are no refunds once sessions begin. I stand behind my work and will always do everything possible to help you succeed." },
]

function Faq({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqOpen : ''}`}>
      <button className={styles.faqQ} onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className={styles.faqIcon}>{open ? '−' : '+'}</span>
      </button>
      {open && <p className={styles.faqA}>{a}</p>}
    </div>
  )
}

export default function Coaching() {
  useSEO({
    title: '1-on-1 Business Coaching with Michael Cornell',
    description: 'Three ways to work directly with Michael: Strategy Session ($497), 90-Day Accelerator ($2,997), or Inner Circle ($997/mo). Personalized coaching for entrepreneurs ready to break past revenue plateaus.',
    path: '/coaching',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          serviceType: 'Business Coaching',
          provider: { '@id': 'https://themichaelcornell.com/#person' },
          areaServed: 'United States',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Coaching Tiers',
            itemListElement: tiers.map((t, i) => ({
              '@type': 'Offer',
              position: i + 1,
              name: t.title,
              description: t.desc,
              price: t.price.replace(/[^0-9]/g, ''),
              priceCurrency: 'USD',
            })),
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    },
  })

  return (
    <main id="main" className={styles.page}>

      {/* ─── HERO ─── */}
      <section className={`section ${styles.hero}`}>
        <div className="container">
          <div className={styles.heroGrid}>
            <FI className={styles.heroLeft}>
              <span className="eyebrow">Executive Mentorship</span>
              <h1 className={styles.heroTitle}>Master the game<br />of business.</h1>
              <p className={styles.heroDesc}>The architecture of wealth is not accidental. It is engineered — with the right systems, the right decisions, and the right guidance at every stage of growth.</p>
              <a href="#tiers" className={styles.btnOutline}>View Mentorship Tiers</a>
            </FI>
            <FI delay={120} className={styles.heroRight}>
              <div className={styles.heroImgWrap}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMGjSBQAVYkvHDDexXFEIdJAf9rJPYmOSHYHBVUKvPGNEJUP2xns8Y6lM2J1lcOiS4NgUSLVk1lpUFJwuKXZAsVONo8pRKTW0dQz0HgVGQlxvzYOYdwyUhLB4_uGo6_FOGzUjCXxYaWUIkSQ_S2oaEizk28nT7RGfSf7FkmMNLiGeWKo_K-vIWmjxl8jtEHdawxq3vtcPDVyNDiUGq9NW6NB7Vbt0wsUsttr0q3EHOiqvw1kUhuVf7sAJzOLnDLSHodwxL3Z7sxZE"
                  alt="Strategic architecture"
                  className={styles.heroImg}
                />
                <div className={styles.heroImgAccent} />
              </div>
            </FI>
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY ─── */}
      <section className={`section ${styles.philosophy}`}>
        <div className="container">
          <div className={styles.philosophyGrid}>
            <FI className={styles.philosophyLeft}>
              <h2 className={styles.philosophyH}>The first million is a math problem.</h2>
              <p className={styles.philosophyP}>Most entrepreneurs don't fail because they lack ambition — they fail because they lack a system. The right business model, applied with discipline, produces predictable results regardless of background or experience.</p>
              <p className={styles.philosophyP}>Michael's frameworks strip away the noise and give you a direct line to what actually moves the needle: product selection, operations design, team leverage, and conversion optimization.</p>
            </FI>
            <FI delay={100} className={styles.philosophyRight}>
              <div className={styles.statsGrid}>
                {[
                  { val: '$1M+', label: 'Revenue Target' },
                  { val: '90',   label: 'Day Protocol'   },
                  { val: '1:1',  label: 'Direct Access'  },
                  { val: '24/7', label: 'Strategic Support' },
                ].map(s => (
                  <div key={s.label} className={styles.statCell}>
                    <span className={styles.statVal}>{s.val}</span>
                    <span className={styles.statLabel}>{s.label}</span>
                  </div>
                ))}
              </div>
            </FI>
          </div>
        </div>
      </section>

      {/* ─── TIERS ─── */}
      <section className={`section ${styles.tiers}`} id="tiers">
        <div className="container">
          <FI className={styles.tiersHeader}>
            <h2 className={styles.tiersH}>Mentorship Frameworks</h2>
            <div className={styles.goldRule} />
          </FI>
          <div className={styles.tierList}>
            {tiers.map((tier, i) => (
              <FI key={tier.title} delay={i * 80}>
                <div className={`${styles.tierCard} ${tier.featured ? styles.tierFeatured : ''}`}>
                  <div className={styles.tierHeader}>
                    <div className={styles.tierHeaderLeft}>
                      <span className={styles.tierNum}>{tier.n}</span>
                      <div>
                        <h3 className={styles.tierTitle}>{tier.title}</h3>
                        <span className={styles.tierDuration}>{tier.duration}</span>
                      </div>
                    </div>
                    <span className={styles.tierPrice}>{tier.price}</span>
                  </div>
                  <div className={styles.tierBody}>
                    <div className={styles.tierBodyLeft}>
                      <p className={styles.tierDesc}>{tier.desc}</p>
                      <ul className={styles.tierIncludes}>
                        {tier.includes.map(f => (
                          <li key={f}><span className={styles.check}>✓</span>{f}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.tierBodyRight}>
                      <blockquote className={styles.tierIdeal}>"{tier.idealFor}"</blockquote>
                      <Link to="/contact" className={tier.featured ? styles.btnGold : styles.btnOutline}>{tier.cta} →</Link>
                    </div>
                  </div>
                </div>
              </FI>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section className={`section ${styles.process}`}>
        <div className="container">
          <FI className={styles.processHeader}>
            <h2 className={styles.processH}>From first contact to first results.</h2>
            <div className={styles.goldRule} />
          </FI>
          <div className={styles.processGrid}>
            {process.map((p, i) => (
              <FI key={p.step} delay={i * 80}>
                <div className={styles.processStep}>
                  <span className={styles.processNum}>{p.step}</span>
                  <h4 className={styles.processTitle}>{p.title}</h4>
                  <p className={styles.processDesc}>{p.desc}</p>
                </div>
              </FI>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className={`section ${styles.faq}`}>
        <div className="container">
          <div className={styles.faqGrid}>
            <FI className={styles.faqLeft}>
              <span className="eyebrow">Questions</span>
              <h2 className={styles.faqTitle}>Everything you need to know</h2>
              <p className={styles.faqContact}>
                Still have questions?<br />
                <a href="mailto:themichaelcornell@gmail.com" className={styles.faqEmail}>themichaelcornell@gmail.com</a>
              </p>
            </FI>
            <div className={styles.faqList}>
              {faqs.map((f, i) => (
                <FI key={f.q} delay={i * 50}><Faq q={f.q} a={f.a} /></FI>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <FI className={styles.ctaInner}>
            <span className="eyebrow">Limited Spots</span>
            <h2 className={styles.ctaH}>Don't wait for the perfect moment.</h2>
            <p className={styles.ctaDesc}>The best time to start was yesterday. Apply for a spot now.</p>
            <Link to="/contact" className={styles.btnLight}>Apply for Coaching ↗</Link>
          </FI>
        </div>
      </section>

    </main>
  )
}
