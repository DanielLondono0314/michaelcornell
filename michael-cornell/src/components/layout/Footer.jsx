import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.top}>
        <div className={styles.topCol}>
          <div className={styles.brandName}>Michael<br />Cornell</div>
          <p className={styles.brandDesc}>
            Helping entrepreneurs break free from the paycheck-to-paycheck lifestyle and build businesses that fund the life they want.
          </p>
        </div>
        <nav className={styles.topCol} aria-label="Footer navigation">
          <p className={styles.colTitle}>Navigate</p>
          <ul className={styles.navList}>
            {[['/', 'Home'], ['/about', 'About'], ['/coaching', 'Coaching'], ['/courses', 'Courses'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <address className={styles.topCol} style={{ fontStyle: 'normal' }}>
          <p className={styles.colTitle}>Contact</p>
          <ul className={styles.contactList}>
            <li><a href="tel:7273348061" aria-label="Call (727) 334-8061">(727) 334-8061</a></li>
            <li><a href="mailto:themichaelcornell@gmail.com" aria-label="Email themichaelcornell@gmail.com">themichaelcornell@gmail.com</a></li>
            <li>200 2nd Ave S, St. Petersburg, FL</li>
          </ul>
        </address>
      </div>
      <div className={styles.bottom}>
        <span className={styles.copyright}>© {new Date().getFullYear()} Michael Cornell. All rights reserved.</span>
        <span className={styles.location}>Saint Petersburg, Florida · Est. 2019</span>
      </div>
    </footer>
  )
}
