import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import { useFadeIn } from '../hooks/useFadeIn'
import styles from './Coaching.module.css'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useFadeIn(styles.visible)
  return <div ref={ref} className={`${styles.fadeIn} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

const tiers = [
  {
    id: 'strategy',
    n: '01', title: 'Strategy Session', subtitle: 'Clarity in one call',
    price: 'From $497', duration: '60 minutes', featured: false,
    desc: "One focused call that cuts through the noise. We diagnose your situation, map your highest-leverage opportunities, and hand you a clear 30-day roadmap you can execute the day after our call.",
    includes: ['60-min 1-on-1 video call', 'Pre-call business audit form', 'Live diagnosis & opportunity mapping', 'Custom 30-day action roadmap', 'Session recording + summary doc'],
    idealFor: "You're starting out, feeling stuck, or need a sharp outside perspective on your next move.",
    cta: 'Book a Strategy Session',
  },
  {
    id: 'accelerator',
    n: '02', title: '90-Day Accelerator', subtitle: 'Complete transformation',
    price: 'From $2,997', duration: '3 months', featured: true,
    desc: "The full build. We construct your business system from the ground up — product, operations, VA management, sales, and scale — with weekly 1-on-1 calls and direct access throughout the entire 90 days.",
    includes: ['Weekly 1-on-1 strategy calls', 'Full business buildout', 'VA hiring, training & systems', 'CRM & sales conversion setup', 'Direct WhatsApp access', 'All courses included', 'Post-program 30-day check-in'],
    idealFor: "You're serious about building a real business and want Michael in your corner every step of the way.",
    cta: 'Apply for the Accelerator',
  },
  {
    id: 'inner',
    n: '03', title: 'Inner Circle', subtitle: '12 seats · Waitlist applies',
    price: 'From $997/mo', duration: 'Monthly rolling', featured: false,
    desc: "Monthly access to Michael and a curated group of high-performing entrepreneurs. Capped at 12 active members at a time — when a seat opens, the waitlist gets first right of refusal. Stay accountable, get answers fast, and stay surrounded by people who are actually executing.",
    includes: ['Monthly group strategy call', '2× 1-on-1 calls per month', 'Private community access', 'Full course library', 'Priority email support', 'Quarterly reviews'],
    idealFor: "You have momentum but need ongoing accountability, strategy, and a high-level peer network.",
    cta: 'Join the Waitlist',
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
      <section className={styles.hero}>
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Work Directly With Michael</span>
            <h1 className={styles.heroTitle}>
              Your business,<br /><em>my full attention.</em>
            </h1>
            <p className={styles.heroDesc}>Three ways to work together. One goal: build the business that funds your life.</p>
          </FadeIn>
        </div>
      </section>

      {/* ─── TIERS ─── */}
      <section className={`section ${styles.tiers}`}>
        <div className="container">
          <div className={styles.tierList}>
            {tiers.map((tier, i) => (
              <FadeIn key={tier.title} delay={i * 80}>
                <article id={tier.id} className={`${styles.tier} ${tier.featured ? styles.tierFeatured : ''}`}>
                  {tier.featured && <span className={styles.tierBadge}>Most booked</span>}
                  <div className={styles.tierHeader}>
                    <span className={styles.tierNum}>{tier.n}</span>
                    <div className={styles.tierTitles}>
                      <h2 className={styles.tierTitle}>{tier.title}</h2>
                      <p className={styles.tierSubtitle}>{tier.subtitle}</p>
                    </div>
                    <span className={styles.tierDuration}>{tier.duration}</span>
                    <span className={styles.tierPrice}>{tier.price}</span>
                  </div>
                  <div className={styles.tierBody}>
                    <div>
                      <p className={styles.tierDesc}>{tier.desc}</p>
                      <ul className={styles.tierIncludes}>
                        {tier.includes.map(f => (
                          <li key={f}><span className={styles.check}>✓</span>{f}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.tierRight}>
                      <p className={styles.tierIdeal}>"{tier.idealFor}"</p>
                      <Link to="/contact" className={styles.btnDark}>{tier.cta} →</Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section className={`section ${styles.process}`}>
        <div className="container">
          <FadeIn className={styles.processHeader}>
            <span className="eyebrow">How It Works</span>
            <h2 className={styles.processH}>From first contact,<br /><em>to first results.</em></h2>
          </FadeIn>
          <div className={styles.processGrid}>
            {process.map((p, i) => (
              <FadeIn key={p.step} delay={i * 80}>
                <div className={styles.processStep}>
                  <span className={styles.processNum}>{p.step}</span>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className={`section ${styles.faq}`}>
        <div className="container">
          <div className={styles.faqGrid}>
            <FadeIn>
              <span className="eyebrow">Questions</span>
              <h2 className={styles.faqTitle}>Everything you<br /><em>need to know</em></h2>
              <p style={{ marginTop: '1rem' }}>
                Still have questions?<br />
                <a href="mailto:themichaelcornell@gmail.com" style={{ color: 'var(--gold)', textDecoration: 'underline' }}>themichaelcornell@gmail.com</a>
              </p>
            </FadeIn>
            <div className={styles.faqList}>
              {faqs.map((f, i) => (
                <FadeIn key={f.q} delay={i * 50}><Faq q={f.q} a={f.a} /></FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className={styles.cta}>
        <div className="container">
          <FadeIn className={styles.ctaInner}>
            <span className={styles.ctaEyebrow}>Limited Spots Available</span>
            <h2 className={styles.ctaH}>Don't wait for<br /><em>the perfect moment.</em></h2>
            <p>The best time to start was yesterday. Apply for a spot now.</p>
            <Link to="/contact" className={styles.btnLight}>Apply for Coaching ↗</Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
