# Michael Cornell — Product Brief

**Tagline:** Stop trading time for money.
**Domain:** themichaelcornell.com
**Owner:** Michael Cornell (Saint Petersburg, FL)

---

## Register

**Brand.** This is a personal brand surface where the design IS the product. Every page is a marketing surface; there is no app shell, no authenticated dashboard, no settings. The entire site exists to convert a visitor into either (a) a coaching applicant or (b) a course buyer.

Treat every design decision through that lens: if it doesn't build authority or move the visitor toward booking, it doesn't ship.

---

## Users & Purpose

### Three personas, segmented by tier

The site serves three distinct entrepreneur profiles. Each maps to a coaching tier and a different stage of the funnel.

| Persona | Tier | Pain | Trigger to book |
|---------|------|------|----------------|
| **The Aspirant** | Strategy Session ($497) | Stuck in 9-5, no business yet. Has cash to invest but no validated playbook. | Wants a proven model + handholding. The pitch: "Get clarity in 60 minutes." |
| **The Plateaued Operator** | 90-Day Accelerator ($2,997) | Runs a business doing $5k-$20k/mo. Bottlenecked by themselves. Can't delegate. | Needs systems + VA framework + accountability. The pitch: "Full build in 90 days." |
| **The Scaler** | Inner Circle ($997/mo) | Already at $50k+/mo. Wants peer network + ongoing strategy + status. | Mastermind energy + ongoing access. The pitch: "Surround yourself with operators." |

Job-to-be-done: **"Help me build a business that funds my life — and prove you've done it for people like me."**

Context-of-use: visitor arrives from a YouTube link, Instagram bio, podcast mention, or word-of-mouth. Mobile traffic likely > 60%. Reading mode: skimming first 3 seconds, deep-read if hooked. Decision happens in one session or never.

### Primary outcome

**Two-tier funnel, both critical:**

1. **Coaching application / booking** (primary KPI) — the highest-margin path. Every page should keep this option visible above the fold or one click away. CTA verb: "Apply" or "Book a Call."
2. **Course purchase** (secondary, volume KPI) — for visitors not ready to commit to coaching. Lower-friction, lower-ticket, but the funnel still works. CTA verb: "Browse Courses" or "Enroll."

Newsletter capture and YouTube traffic are explicitly NOT goals. The site is a closer, not a top-of-funnel net.

---

## Brand Personality

**Polished hustler.**

The discipline and craft of editorial premium (Bloomberg, Monocle, Aesop) crossed with the direct urgency of a real operator who has done it. Energy comes from **copy and emphasis**, never from cheap visual tricks.

### What this means in practice

| Dimension | Approach |
|-----------|----------|
| **Copy voice** | First person, declarative, zero fluff. "I help entrepreneurs build businesses that run without them." No corporate hedging. Short sentences. Numbers when possible. |
| **Tone** | Confident without being arrogant. Earned, not borrowed. Show the work (500+ students, $2M+ revenue) instead of claiming it. |
| **Pacing** | Headlines hit hard, body breathes. Use line breaks and italic emphasis to create rhythm. |
| **Urgency** | "Limited spots" is fine when true. Countdown timers and "expires in 4 hours" are forbidden. |
| **Proof** | Named testimonials with locations and specific outcomes. Vague praise ("Michael is great!") is worse than no testimonial. |
| **CTA language** | Action verbs: Apply, Book, Build, Start. Not "Learn More" or "Get Info." |

### Reference points (positive)

- **Codie Sanchez / Contrarian Thinking** — direct, numbers-forward, refined
- **Iman Gadzhi / Educate** — premium production + operator energy
- **Bloomberg Businessweek covers** — editorial discipline applied to commercial content
- **Aesop product pages** — extreme typographic restraint with high-confidence copy

---

## Anti-references (Forbidden territory)

The user explicitly rejected ALL of these. Treat them as bright lines.

### 1. ClickFunnels / saturated sales pages
- ❌ Yellow highlight banners
- ❌ Countdown timers
- ❌ Exit-intent popups
- ❌ "Only 3 spots left!!!" repeated 4 times
- ❌ Wall-of-testimonials with no breathing room
- ❌ Stripe-orange + black + neon-yellow color palette
- ❌ Fonts that shout: Bebas Neue, Anton, Oswald in 96pt all-caps

### 2. Classic guru tropes
- ❌ Lambo, mansion, fanned-out cash in any photo
- ❌ Gold gradients, embossed text effects
- ❌ "I went from broke to millionaire in 90 days" copy
- ❌ Wing-it sales letter copy with red headlines
- ❌ Yacht backgrounds, private-jet selfies
- ❌ Curved arrows pointing at the buy button

### 3. Generic WordPress template
- ❌ Elementor block-builder aesthetic (the original site)
- ❌ Stock business handshake photos
- ❌ Three-column "features" with circular icons in pastel colors
- ❌ Helvetica/Arial/Roboto for everything

### 4. Boring corporate
- ❌ Risk-free, voice-of-the-committee copy
- ❌ Symmetric grids with zero personality
- ❌ Blue-and-grey enterprise palette
- ❌ Stock images of diverse teams pointing at laptops
- ❌ "We are a thought-leader in the space" anywhere on the site

---

## Strategic Principles

These are non-negotiables that override any single design choice.

1. **Coaching first, courses second.** Navigation, hero CTA, hierarchy — coaching is always the primary path. Courses are an alternative for visitors not ready to commit.

2. **Authority through proof, not adjectives.** Show the number (500+, $2M+, 6 figures in 6 months) rather than claiming the quality ("world-class," "leading"). Every claim must have a specific number, person, or outcome attached.

3. **Editorial restraint, hustler emphasis.** Most of the page reads like a magazine. The CTA and key proof points hit like a sales letter. The contrast makes both stronger.

4. **One screen, one decision.** Each section asks the visitor to do ONE thing. No competing CTAs in the same viewport. The dark sections (strip, final CTA) close decisions. The light sections (story, pain points, courses) open them.

5. **Mobile parity, not mobile-second.** Michael's photo, stats, and primary CTA must be visible above the fold on a 375px viewport. No element that the desktop user sees should disappear on mobile.

6. **Speed is a brand asset.** The visual aesthetic claims premium; the load time must back it up. No animation libraries when CSS suffices. No image library when `<img loading="lazy">` does the job. The site loads in under 2 seconds or we have a problem.

---

## Accessibility

**Target: WCAG 2.1 AA strict.**

- All text passes 4.5:1 contrast minimum against its background (validated)
- All interactive elements reachable by keyboard (Tab/Shift+Tab/Enter)
- Skip link "Skip to main content" on every page
- Focus states visible on every interactive element (not removed by `outline: none`)
- Form labels associated with inputs
- All images have meaningful alt text (decorative ones get `alt=""`)
- `aria-label` on icon-only buttons (burger, social icons)
- `aria-expanded` and `aria-controls` on the mobile nav toggle
- Heading hierarchy is strict: one H1 per page, no skipping levels
- Reduced-motion preferences respected: animations gate behind `prefers-reduced-motion: no-preference`

Accessibility is not retrofitted. It's a constraint that shapes every component from the first commit.

---

*Document version: 1.0 · Owned by: Daniel Londoño (Lead Designer/Developer)*
