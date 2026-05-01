import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import styles from './NotFound.module.css'

export default function NotFound() {
  useSEO({
    title: 'Page Not Found',
    description: 'The page you were looking for has moved or no longer exists. Find what you need from the homepage, coaching, or courses.',
    path: '/404',
  })
  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.code}>404</span>
          <span className="eyebrow">Page not found</span>
          <h1 className={styles.title}>
            Wrong turn,<br /><em>but we'll get you back on track.</em>
          </h1>
          <p className={styles.lead}>
            The page you tried to reach doesn't exist — it may have moved, or the link you followed is outdated. Here's where most people are heading:
          </p>

          <div className={styles.links}>
            <Link to="/coaching" className={styles.linkCard}>
              <span className={styles.linkN}>01</span>
              <span className={styles.linkTitle}>Coaching</span>
              <span className={styles.linkDesc}>Work directly with Michael — three tiers</span>
              <span className={styles.linkArrow}>→</span>
            </Link>
            <Link to="/courses" className={styles.linkCard}>
              <span className={styles.linkN}>02</span>
              <span className={styles.linkTitle}>Courses</span>
              <span className={styles.linkDesc}>Self-paced systems, learn at your own pace</span>
              <span className={styles.linkArrow}>→</span>
            </Link>
            <Link to="/about" className={styles.linkCard}>
              <span className={styles.linkN}>03</span>
              <span className={styles.linkTitle}>About</span>
              <span className={styles.linkDesc}>Michael's full story and journey</span>
              <span className={styles.linkArrow}>→</span>
            </Link>
            <Link to="/contact" className={styles.linkCard}>
              <span className={styles.linkN}>04</span>
              <span className={styles.linkTitle}>Contact</span>
              <span className={styles.linkDesc}>Book a free discovery call</span>
              <span className={styles.linkArrow}>→</span>
            </Link>
          </div>

          <Link to="/" className={styles.btnHome}>← Back to homepage</Link>
        </div>
      </div>
    </main>
  )
}
