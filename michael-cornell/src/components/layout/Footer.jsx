import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const nav = [['/', 'Home'], ['/about', 'About'], ['/coaching', 'Coaching'], ['/courses', 'Courses'], ['/contact', 'Contact']]

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <div className={styles.brand}>Michael Cornell</div>
        <nav className={styles.links} aria-label="Footer navigation">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} className={styles.link}>{label}</Link>
          ))}
        </nav>
        <p className={styles.copy}>© {new Date().getFullYear()} Michael Cornell. All rights reserved.</p>
      </div>
    </footer>
  )
}
