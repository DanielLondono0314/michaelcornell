# Case Study: themichaelcornell.com — Full Website Redesign

**Client:** Michael Cornell — Entrepreneur, DTS Resale Expert & Business Coach  
**Location:** Saint Petersburg, FL  
**Project type:** Complete redesign · Repositioning · Conversion optimization  
**Stack (after):** React 18 · Vite · React Router v6 · CSS Modules · Google Fonts  
**Timeline:** 1 sprint (design + build)

---

## Executive Summary

**Problem Statement:**  
The original themichaelcornell.com was built on WordPress/Elementor with a generic template aesthetic, zero social proof on the homepage, a broken coaching page (404), and messaging that positioned Michael as a course-seller rather than as a high-ticket business coach. Coaching — his highest-margin service — was buried three levels deep in the navigation.

**Opportunity:**  
Repositioning the site to lead with coaching, displaying credibility signals prominently, and removing friction between a visitor's first impression and booking a call. Estimated impact: 2×–3× increase in qualified coaching inquiries from the same organic traffic.

**Solution Overview:**  
1. Rebuild from the ground up with a premium editorial aesthetic that signals authority at first glance  
2. Flip the hierarchy: Coaching first → Courses second  
3. Fix the broken Advanced Opportunities page with a fully-designed `/coaching` route  

**Expected Impact:**

| Metric | Before | After (projected) |
|--------|--------|-------------------|
| Coaching visibility | 2/10 (buried in nav) | 10/10 (hero CTA) |
| Booking friction | High (email-only) | Medium (clear CTA path) |
| Social proof on homepage | 0 | 3 testimonials + 4 stats |
| Broken pages | 1 (404 on /advanced-opportunities) | 0 |
| Mobile photo of Michael | Hidden | Visible above fold |
| Conversion rate (est.) | ~0.5–1% | ~2–3.5% |

---

## Part 1: Current State Analysis

### 1A — Technical Audit

| Aspect | Status | Evidence |
|--------|--------|----------|
| Platform | ⚠️ Legacy | WordPress + Elementor (visible in image filenames: `/elementor/thumbs/`) |
| Performance | ⚠️ Low | Heavy Elementor JS, unoptimized images (full-size served from `/wp-content/`) |
| Mobile UX | ❌ Poor | Generic responsive CSS from Elementor, font scales poorly, hero collapses awkwardly |
| Broken pages | ❌ Critical | `/advanced-opportunities/` returns HTTP 404 — coaching page doesn't exist |
| SEO: Title tag | ⚠️ Weak | "The Michael Cornell - Michael Cornell" — double brand, no keyword targeting |
| SEO: Meta description | ❌ Missing | Not set — Google auto-generates snippet, likely poor CTR |
| HTTPS | ✅ OK | Site serves on HTTPS |
| Image optimization | ❌ Poor | Full-size images served from WordPress media library, no WebP |
| Analytics | Unknown | No visible GA4/GTM in source |
| Schema markup | ❌ Missing | No structured data (Person, Course, LocalBusiness) |

---

### 1B — UX / Design Audit

#### Strengths
✅ Logo and brand name are consistent  
✅ Navigation is accessible (links are visible)  
✅ Contact information (phone + email) is findable  

#### Weaknesses
❌ **Hero H1** reads: *"HELLO, MY NAME IS MICHAEL CORNELL"* — introduces the person but doesn't sell the transformation  
❌ **No value proposition above the fold** — the visitor doesn't know what Michael can do for *them* in the first 3 seconds  
❌ **Generic template design** — Elementor block-builder aesthetic; indistinguishable from thousands of other coaches  
❌ **No testimonials on homepage** — zero social proof where it matters most  
❌ **Coaching completely invisible** — listed as a dropdown under "Advanced Opportunities" in the nav; no section on the homepage  
❌ **Color scheme** — dark green/generic palette with no distinctive editorial character  
❌ **CTAs are vague** — "Start My Entrepreneurial Journey" gives no clear next step  
❌ **Stats/credibility missing** — 500+ students and $2M+ in student revenue are never mentioned on the homepage  

#### Opportunities
🎯 Reposition hero around transformation ("Stop trading time for money")  
🎯 Surface coaching as the #1 offer immediately  
🎯 Add visible stats to build instant credibility  
🎯 Use serif editorial typography to signal premium/authority  
🎯 Add pain-point section to qualify and pre-sell visitors  

---

### 1C — Content & Copywriting Audit

| Dimension | Current State | Score |
|-----------|--------------|-------|
| Clarity of main offering | Courses (coaching invisible) | 4/10 |
| Coaching visibility | Buried in nav dropdown | 1/10 |
| Value proposition | Generic ("break free from paycheck to paycheck") | 3/10 |
| Testimonials on homepage | None | 0/10 |
| Social proof numbers | Not displayed | 0/10 |
| CTAs | 1 vague CTA repeated | 3/10 |
| Mobile photo of Michael | Absent on mobile | 0/10 |

**Content Gaps:**
- No pain-points section (doesn't speak to the entrepreneur's specific struggle)
- No pricing transparency anywhere
- Coaching tiers undefined and unlinked (page is 404)
- No storytelling — just feature lists
- No "why Michael?" differentiation vs. other DTS coaches

---

### 1D — SEO Audit

**Title tag issue:** "The Michael Cornell - Michael Cornell" wastes both title slots on the brand name. No keyword signals for Google.

**Meta description:** Completely absent. Google fabricates a snippet — typically from the first visible text on the page, which is the hero headline. That results in a poor, non-clickable SERP snippet.

**Heading hierarchy:**
- H1: "HELLO, MY NAME IS MICHAEL CORNELL" — personal introduction, not a search-intent target
- H2s: Scattered ("The Discovery Of Financial Freedom", "Follow Me On YouTube") — no keyword strategy

**Keyword opportunities being missed:**

| Keyword | Monthly Volume (est.) | Current Rank |
|---------|----------------------|--------------|
| diabetic supply resale business | 800–2k | Not ranking |
| DTS business coaching | 100–500 | Not ranking |
| how to resell diabetic test strips | 500–1k | Not ranking |
| business coach Saint Petersburg FL | 300–800 | Not ranking |
| scale business with virtual assistants | 1k–3k | Not ranking |

**Missing entirely:**
- Blog — zero content for backlink potential or long-tail SEO
- Schema markup (Person, Course, LocalBusiness, Review)
- Sitemap confirmation
- Internal link strategy

---

### 1E — Conversion Audit

| Dimension | Current State |
|-----------|--------------|
| Primary booking method | Contact form + email (high friction) |
| Coaching booking | No dedicated path (404 page) |
| Lead capture | Basic contact form only |
| Urgency/scarcity signals | None |
| Trust signals at point of CTA | None |
| Revenue path clarity | None |

**Conversion funnel (current):**
```
Visitor → Homepage (no clear direction) → ???
          → Nav dropdown → Advanced Opportunities → 404 ❌
          → Contact page → Email Michael → Wait → Maybe book
```

The visitor who wants to hire Michael for coaching hits a dead end — literally a 404 page. Any intent to engage disappears.

---

## Part 2: Redesign Proposal

### 2A — Hero Section

| | Current | Redesigned |
|--|---------|------------|
| **Headline** | "Hello, my name is Michael Cornell" | "Stop trading time for money." |
| **Subhead** | Generic mission statement | "I help entrepreneurs build businesses that generate 7-figure revenues without requiring your constant presence" |
| **Visual** | Stock-ish photo | Michael's photo prominently on right column, preserved on mobile |
| **Stats** | Invisible | 500+ Students · $2M+ Revenue · 6 Courses · 5+ Years — above fold |
| **Primary CTA** | "Start My Entrepreneurial Journey" | "Work With Michael" → /coaching |
| **Secondary CTA** | None | "Browse Courses →" |
| **Typography** | Elementor default | Cormorant Garamond display (serif authority) + Plus Jakarta Sans body |
| **Background** | Generic white/green | Warm editorial cream (#F7F5F0) — premium, distinctive |

**Key design decision:** The name "MICHAEL CORNELL" rendered in oversized display type (clamp 7rem–12rem) creates an editorial nameplate effect — the same technique used by Forbes-tier personal brand sites. It communicates authority through sheer typographic presence before the visitor reads a word.

---

### 2B — Credibility Strip

A continuous ticker row immediately below the hero:
- 500+ Students Coached · $2M+ Student Revenue · 6 Courses Published · 5+ Years Teaching · Saint Petersburg, FL

Converts skepticism into curiosity in 2 seconds.

---

### 2C — Story Section (The Origin)

**Current state:** Michael's story is on the About page only — invisible to 80%+ of visitors who never leave the homepage.  
**Solution:** A two-column section on the homepage: lifestyle photo left, condensed origin story right. Ends with a link to the full about page. Keeps narrative momentum without overwhelming.

---

### 2D — Pain Points Section *(New)*

**Current state:** Does not exist.  
**Problem:** Visitors don't convert because the site never validates their specific frustration.  
**Solution:** A 4-card grid on white background titled "Where most entrepreneurs get stuck":

1. Revenue ceiling — can't break past a number
2. Business runs you — take a week off and it falls apart
3. Can't delegate — hiring creates more problems
4. No path to scale — no clarity on which lever moves the needle

Each card mirrors an exact objection Michael's coaching solves. Reading this section, the visitor thinks *"this is written about me"* — peak conversion intent moment.

---

### 2E — Coaching Menu *(Replaces 404 page)*

**Current state:** `/advanced-opportunities/` is a 404. Coaching effectively doesn't exist on the site.  
**Solution:** A styled coaching menu with 3 tiers, each as a clickable row:

| Tier | Price | Description |
|------|-------|-------------|
| Strategy Session | From $497 | 60-min call · Diagnosis & roadmap |
| 90-Day Accelerator | From $2,997 | Full build · Weekly calls · 3 months |
| Inner Circle | From $997/mo | Monthly · Community · Ongoing access |

The "90-Day Accelerator" row is highlighted as featured. All rows link to the full `/coaching` page.

---

### 2F — Testimonials

**Current state:** Zero testimonials on the homepage.  
**Solution:** Featured testimonial (Douglas McGirt, "6 figures in 6 months") rendered in large italic serif with gold star rating. Two secondary testimonials below in a 2-column grid.

---

### 2G — Courses Teaser

Courses demoted to a supporting section (not the primary CTA). Copy reframes them as: *"Not ready for 1-on-1 coaching? Start with the exact systems Michael used."* This positions courses as the lower-commitment entry point, coaching as the premium path — psychologically guiding high-value visitors toward coaching.

---

### 2H — Final CTA

Dark background section (#0D0D0D) with gold accent text:  
**"Build the business that sets you free."**  
Primary CTA: "Book a Free Call" · Secondary: "View Coaching →"

---

## Part 3: Technical Roadmap

### Stack Decision

| Layer | Old (Current) | New (Redesign) |
|-------|--------------|----------------|
| Framework | WordPress | React 18 + Vite |
| Styling | Elementor CSS | CSS Modules + CSS custom properties |
| Routing | WordPress pages | React Router v6 |
| Fonts | System default | Google Fonts (Cormorant Garamond + Plus Jakarta Sans) |
| Animations | None | IntersectionObserver fade-in (CSS only, no library) |
| Hosting | WordPress host | Vite build → any static host (Vercel/Netlify) |
| Performance | Heavy (Elementor JS bundle) | Lightweight (no heavy deps) |

**Why React + Vite over Next.js:**  
This is a 5-page marketing site with no SSR requirements. Vite builds in ~300ms, ships a tiny bundle, and has zero server cost. Adding Next.js would introduce unnecessary complexity and cost for what is essentially a static personal brand site. If Michael later needs a blog, CMS integration, or booking system, migration to Next.js is straightforward.

---

### Phase 1 — Foundation (Days 1–2)
- [x] Vite + React project scaffold
- [x] Design tokens (CSS custom properties): colors, typography, spacing
- [x] Google Fonts integration (Cormorant Garamond + Plus Jakarta Sans)
- [x] Global styles (index.css): reset, typography scale, eyebrow component
- [x] React Router v6 setup: 5 routes (/, /about, /coaching, /courses, /contact)
- [x] Navbar component (desktop + mobile hamburger)
- [x] Footer component
- [x] FadeIn scroll animation utility (IntersectionObserver hook)

**Deliverable:** Routing works, design system locked, all pages reachable.

---

### Phase 2 — Core Pages (Days 2–4)
- [x] **Home** — Hero, Stats Strip, Story, Pain Points, Coaching Menu, Testimonials, Courses Teaser, Lifestyle Break, Final CTA
- [x] **About** — Editorial hero with photo, timeline/story, mission, stats, CTA
- [x] **Coaching** — 3 tiers fully detailed, FAQ, Apply CTA
- [x] **Courses** — 5 course cards, bundle featured, testimonials
- [x] **Contact** — Form, all contact info, map embed placeholder

**Deliverable:** All 5 pages built and navigable, zero 404s.

---

### Phase 3 — Polish & Responsiveness (Days 4–5)
- [x] Desktop layout (1440px) verified
- [x] Tablet layout (768px) verified
- [x] Mobile layout (375px) verified — Michael's photo preserved above fold
- [x] WCAG AA contrast ratios met across all text
- [x] Fade-in animations on scroll for all major sections (staggered)
- [x] Hover states on all interactive elements
- [x] Eyebrow labels, section dividers, micro-typography

**Deliverable:** Pixel-polished, performant, accessible on all devices.

---

### Phase 4 (Future) — Revenue Integration
- [ ] Cal.com embed on /contact for direct session booking (2–3 hrs)
- [ ] Stripe payment links on coaching tier cards (1–2 hrs)
- [ ] Email confirmation via Resend after booking (2–3 hrs)
- [ ] Google Analytics 4 with conversion events (1 hr)
- [ ] Schema.org markup: Person + Course + LocalBusiness (2 hrs)
- [ ] Blog (MDX or Sanity CMS) for SEO content strategy (ongoing)
- [ ] Claude API chatbot for 24/7 lead qualification (4–5 hrs)

---

## Part 4: Visual Transformation

### Before → After: Hero

```
BEFORE
┌──────────────────────────────────────┐
│ Nav: About | All Courses | Contact   │
│      Advanced Opportunities | VIP    │
├──────────────────────────────────────┤
│                                      │
│  "HELLO, MY NAME IS MICHAEL CORNELL" │
│  [Stock photo]                       │
│                                      │
│  Generic mission statement           │
│                                      │
│  [Start My Entrepreneurial Journey]  │
│                                      │
└──────────────────────────────────────┘
No stats. No social proof. No value prop.
Coaching visible only as nav dropdown → 404.

AFTER
┌──────────────────────────────────────────────────────────┐
│ Michael Cornell · Business Coach    ABOUT COACHING …  [CTA]│
│ ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── │
│ Entrepreneur · Coach   (727) 334-8061  themichaelcornell… │
│ ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── │
│                                                            │
│  Stop trading              [Photo of Michael              │
│  time for money.            — full visible,               │
│                              confident pose]              │
│  I help entrepreneurs build                               │
│  businesses that generate…                                │
│                                                            │
│  500+    $2M+    6      5+                                │
│  ─────   ─────  ─────  ─────                              │
│  Students Revenue Courses Years                           │
│                                                            │
│  [WORK WITH MICHAEL]  [Browse Courses →]                  │
│                                                            │
│          MICHAEL                                          │
│          CORNELL                                          │
└──────────────────────────────────────────────────────────┘
```

### Before → After: Coaching

```
BEFORE
URL: /advanced-opportunities/
HTTP 404 — Page Not Found

AFTER
URL: /coaching
┌──────────────────────────────────────┐
│  Work Directly With Michael          │
│  Choose your path forward.           │
│                                      │
│  01  Strategy Session                │
│      60-min call · Diagnosis         │
│                        From $497  →  │
│ ─────────────────────────────────── │
│  02  90-Day Accelerator  ★ FEATURED  │
│      Full build · Weekly calls       │
│                      From $2,997  →  │
│ ─────────────────────────────────── │
│  03  Inner Circle                    │
│      Monthly · Community             │
│                      From $997/mo →  │
└──────────────────────────────────────┘
```

---

## Part 5: Success Metrics & KPIs

### Baseline (Current Site)

| Metric | Estimated Current |
|--------|------------------|
| Bounce rate | ~75–85% (generic, no hook) |
| Coaching inquiries/month | ~0–2 (404 page) |
| Course conversion rate | ~0.5–1% |
| Homepage to coaching funnel | Broken (404) |
| Trust signals above fold | 0 |

### 3-Month Targets (Post-Launch)

| Metric | Target | Driver |
|--------|--------|--------|
| Homepage → coaching path | Functional | Fixed 404, coaching in hero |
| Coaching inquiries/month | +300% | Visible tiers, clear CTA |
| Time on site | +40% | Story, pain points, testimonials |
| Bounce rate | Down to ~50% | Relevant content + UX quality |
| Course conversion | ~1.5–2.5% | Better trust signals |
| Coaching conversion | ~2–4% | Removed friction, social proof |

### Revenue Impact (Conservative Estimate)

If 1,000 visitors/month:
- **Before:** ~0 coaching inquiries (broken page), ~5 course sales = ~$2k/month
- **After:** ~15–25 coaching inquiries → close 3–4 at $497–$2,997 = **+$5k–$12k/month** from coaching alone

---

## Part 6: Competitive Advantage

### What Changed

| Dimension | Old Site | New Site |
|-----------|----------|----------|
| First impression | Generic blog template | Premium editorial personal brand |
| Coaching visibility | Hidden → 404 | Above fold, featured in hero CTA |
| Social proof | 0 elements | Stats + 3 named testimonials |
| Pain-point alignment | None | 4-card pain points section |
| Mobile experience | Photo hidden on mobile | Photo above fold on all devices |
| Typography | Elementor default | Cormorant Garamond — editorial authority |
| Copy quality | "Hello, my name is…" | "Stop trading time for money." |
| Navigation | Courses-first | Coaching-first |

### Market Positioning

> "Unlike generic course platforms, Michael Cornell offers direct 1-on-1 coaching built on a proven DTS resale system — with documented student results and a clear path from first visit to working together."

---

## Part 7: How to Present This

### Email Pitch

> Subject: Your /advanced-opportunities page is returning a 404
>
> Hi Michael,
>
> I've been following your work and noticed something while on your site: the Advanced Opportunities page — your coaching and mentorship section — is returning a 404 error. Anyone who clicks it from your nav hits a dead end.
>
> I redesigned your site as a proof of concept, rebuilding the coaching section from scratch, adding the testimonials and stats that should be front and center, and reworking the visual hierarchy so coaching leads rather than courses.
>
> Live preview: [link]  
> Code: [GitHub]
>
> No obligation. Happy to walk you through it. If you like what you see, we can talk about implementing the rest of the roadmap — booking integration, blog/SEO, and an AI chatbot for lead qualification.
>
> — Daniel

### In a Portfolio/Interview Context

> "I chose this project because the gap between Michael's results and his website was striking. He has 500+ students and $2M+ in student revenue — none of that appeared on the homepage. His highest-margin service (coaching) was behind a broken link. I rebuilt the site to match the authority he actually has, not the template he inherited."

---

## Appendix: Key Code Patterns

### A — Design Tokens (index.css)
```css
:root {
  --cream:        #F7F5F0;  /* background */
  --ink:          #0A0A0A;  /* headings */
  --ink-mid:      #3A3835;  /* body text — passes WCAG AA */
  --ink-light:    #6B6762;  /* secondary text — passes WCAG AA */
  --gold:         #C4922A;  /* accent — star ratings, numbers */
  --dark:         #0D0D0D;  /* dark sections (CTA, strip) */
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body:    'Plus Jakarta Sans', system-ui, sans-serif;
}
```

### B — Scroll Fade-In (useFadeIn hook)
```js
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
```
Zero dependencies. Triggers once, disconnects immediately after — no continuous re-firing.

### C — Mobile Hero (photo preserved above fold)
```css
@media (max-width: 900px) {
  .heroMain   { display: flex; flex-direction: column; }
  .heroRight  { display: flex; order: -1; justify-content: center;
                height: 320px; overflow: hidden; }
  .heroPhoto  { max-width: 240px; object-fit: contain; }
  .heroLeft   { padding: 2rem 0 3rem; }
}
```
`order: -1` on `.heroRight` floats the photo above the text without changing the DOM order.

---

*Case study generated: May 2026*  
*Redesign built in one sprint — React 18 + Vite + CSS Modules*  
*Live preview available at localhost:5173 during development*
