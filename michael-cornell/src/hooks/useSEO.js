import { useEffect } from 'react'

/**
 * useSEO — route-aware document head manager.
 * Updates <title>, <meta name="description">, OG/Twitter tags, and canonical URL
 * on mount and reverts on unmount. Lightweight alternative to react-helmet.
 */
export function useSEO({ title, description, path = '', image, jsonLd }) {
  useEffect(() => {
    const SITE = 'Michael Cornell'
    const ORIGIN = 'https://themichaelcornell.com'
    const fullTitle = title ? `${title} — ${SITE}` : `${SITE} — Business Coach & Entrepreneur`
    const url = `${ORIGIN}${path}`
    const ogImage = image || `${ORIGIN}/og-image.jpg`

    // ─── Title ─────────────────────────────────────
    const prevTitle = document.title
    document.title = fullTitle

    // ─── Meta tags helper ──────────────────────────
    const setMeta = (selector, content, attr = 'content') => {
      let el = document.head.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        const [type, name] = selector.replace(/[\[\]"]/g, '').split('=')
        el.setAttribute(type, name)
        document.head.appendChild(el)
      }
      el.setAttribute(attr, content)
      return el
    }

    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:url"]', url)
    setMeta('meta[property="og:image"]', ogImage)
    setMeta('meta[property="og:type"]', 'website')
    setMeta('meta[property="og:site_name"]', SITE)
    setMeta('meta[name="twitter:card"]', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', fullTitle)
    setMeta('meta[name="twitter:description"]', description)
    setMeta('meta[name="twitter:image"]', ogImage)

    // ─── Canonical link ────────────────────────────
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)

    // ─── JSON-LD structured data (per page) ────────
    let script
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'page-jsonld'
      script.text = JSON.stringify(jsonLd)
      const existing = document.getElementById('page-jsonld')
      if (existing) existing.remove()
      document.head.appendChild(script)
    }

    return () => {
      document.title = prevTitle
      if (script) script.remove()
    }
  }, [title, description, path, image, jsonLd])
}
