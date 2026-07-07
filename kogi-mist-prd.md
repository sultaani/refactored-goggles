# Kogi State Ministry of Innovation, Science & Technology
## Official Website — Product Requirements Document
**Version:** 1.2  
**Date:** June 2026  
**Commissioner:** Dr. Helen Adeniyi Aderibigbe  
**Location:** State Secretariat Complex, Lokoja, Kogi State

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Information Architecture](#2-information-architecture)
3. [Design System — Grounded Authority](#3-design-system--grounded-authority)
4. [Content Models (CMS Schema)](#4-content-models-cms-schema)
5. [Admin Dashboard & CMS](#5-admin-dashboard--cms)
6. [Recommended Tech Stack](#6-recommended-tech-stack)
7. [Launch Plan & Checklist](#7-launch-plan--checklist)

---

## 1. Project Overview

### Mission Statement

Build a modern, secure, accessible, and fully manageable official website that positions the Kogi State Ministry of Innovation, Science and Technology as a credible driver of the state's technology-led growth agenda under the Kogi State Development Plan 2024–2056.

### Ministry at a Glance

| Field | Details |
|---|---|
| Ministry name | Ministry of Innovation, Science and Technology, Kogi State |
| Commissioner | Dr. Helen Adeniyi Aderibigbe |
| Status | Newly established under Gov. Ahmed Usman Ododo |
| Strategic plan | Kogi State Development Plan 2024–2056 |
| Office | State Secretariat Complex, Lokoja |
| Public contact | info@kogistate.gov.ng |

### Core Objectives

1. **Innovation ecosystem** — Showcase and support startups, grants, incubators, and tech-driven initiatives across the state.
2. **Government credibility** — Official communication hub for news, press releases, policies, and transparent reporting.
3. **Citizen engagement** — E-services, event registration, grant applications, and direct ministry contact.
4. **Research visibility** — Publish STEM partnerships, publications, and NASRDA/university collaboration updates.

### Key Stakeholders

| Stakeholder | Role | Interest |
|---|---|---|
| Commissioner's office | Executive sponsor | Brand credibility, comms control |
| Ministry editorial staff | Primary CMS users | Easy content publishing |
| Kogi State citizens | Primary audience | Services, programs, news |
| Startups & innovators | Secondary audience | Grants, incubators, programs |
| Universities & research orgs | Partner audience | Partnership info, publications |
| Press & media | Tertiary audience | Press releases, media gallery |
| Kogi State Government IT | Technical stakeholder | Hosting, security, integrations |

### Notable Initiatives to Feature

- AI & Security Lecture (April 2024, National Institute for Security Studies)
- Youth tech engagement events
- Kogi State University / Kabba ICT and digital literacy collaboration
- NASRDA space research partnership
- Digital literacy and AI awareness programs

---

## 2. Information Architecture

### Primary Navigation

| Top-level | Subsections |
|---|---|
| Home | Overview, highlights, quick actions |
| About | Mandate, vision/mission, history, org structure |
| Leadership | Commissioner, management team, profiles |
| Innovation Hub | Programs, grants, startups, incubators |
| Science & Research | Research, STEM, partnerships, publications |
| Digital Services | E-services, applications, downloadable forms |
| News & Media | News, press releases, photo/video gallery |
| Resources | Policies, reports, budgets, downloads |
| Events | Calendar, conferences, workshops, hackathons |
| Contact | Address, map, inquiry form, social links |

### Homepage Sections

The homepage uses a disciplined column-based layout — not a bento grid. Sections stack vertically with generous white space between them. Each section has a clear singular purpose and a clean typographic hierarchy.

1. **Hero** — Full-width; ministry headline, one-line descriptor, and a single primary CTA. No carousel. No animation on load. A single atmospheric image or a muted geometric background derived from the IST pattern.
2. **Quick actions** — Four text-forward tiles in a horizontal row: Apply for Grant · Download Policy · View Programs · Contact Ministry.
3. **Latest news** — Three article cards in a clean row with headline, date, and a one-line excerpt.
4. **Upcoming events** — A minimal two-column list view with date, title, and location.
5. **Innovation spotlight** — A single full-width editorial feature for one initiative, startup, or researcher per cycle.
6. **Partners** — Greyscale logos on a white strip, displayed at consistent size.
7. **Newsletter signup** — A single-line email input with one CTA. No decorative elements.

### Public Routes

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/about` | Ministry overview |
| `/about/mandate` | Mandate and responsibilities |
| `/about/vision-mission` | Vision and mission statement |
| `/about/structure` | Organizational chart |
| `/leadership` | Leadership directory |
| `/leadership/[slug]` | Individual profile pages |
| `/innovation-hub` | Innovation ecosystem overview |
| `/innovation-hub/programs` | Programs listing |
| `/innovation-hub/programs/[slug]` | Program detail page |
| `/innovation-hub/grants` | Funding opportunities |
| `/innovation-hub/startups` | Startup directory |
| `/science-research` | Research and STEM overview |
| `/science-research/partnerships` | Active collaborations |
| `/science-research/publications` | Research outputs and papers |
| `/digital-services` | E-services and forms |
| `/news` | News listing |
| `/news/[slug]` | Article detail |
| `/press-releases` | Official press releases |
| `/events` | Events listing and calendar |
| `/events/[slug]` | Event detail and registration |
| `/resources` | Document library |
| `/resources/[slug]` | Document detail and download |
| `/gallery` | Photos and videos |
| `/contact` | Contact details, map, inquiry form |
| `/search` | Full-text search results |
| `/sitemap.xml` | SEO sitemap (auto-generated) |
| `/robots.txt` | Search engine directives |

### AI-Assisted Search

The search bar accepts natural language queries and routes users to the most relevant page or document automatically. It appears in the site header as a discreet icon that expands to a full-width input overlay — not a prominent search bar that clutters the navigation.

Example queries:
- "Find startup funding opportunities"
- "Show AI-related initiatives"
- "Open the 2026 budget document"
- "Find all university partnerships"

---

## 3. Design System — Grounded Authority

### Design Philosophy

**Grounded Authority** — the visual language of serious government work. This is a ministry website for an institution, not a tech product or a startup. Every design decision prioritises clarity, restraint, and institutional credibility over novelty.

The guiding principle is: *if a visual element does not serve information, remove it.* No gradients, no shadows competing for attention, no hero carousels, no floating decorative shapes, no stock-photo textures. What remains is space, type, and structure.

The IST ministry insignia pattern is extracted from the official badge and used as a subtle structural motif — applied only as a very low-opacity SVG background on section dividers, the site header, page hero banners, and selected UI containers. It reads as texture, not decoration. It is never animated, never coloured loudly, and never reproduced at a size that competes with content.

**Reference bar** — the Federal Ministry of Innovation, Science and Technology website (scienceandtech.gov.ng) establishes the correct institutional tone for this class of site: clean header, clear navigation, structured content sections, restrained colour use. The Kogi MIST site should meet that standard or exceed it.

---

### Color Palette

The palette is deliberately narrow. Three functional colours do all the work. Everything else is neutral.

| Token | Hex | Role |
|---|---|---|
| Kogi Green | `#1A4731` | Primary brand colour. Used on the site header, primary buttons, active navigation states, and section accents. Deep, authoritative, and easy to read against white. |
| Warm White | `#F7F5F0` | Page background. Off-white with a barely perceptible warm undertone — less clinical than pure white, more refined. |
| Ink | `#1C1C1C` | All body text, headings, and labels. Near-black, not true black — softer on screen. |
| Muted Stone | `#6B6B6B` | Secondary text, captions, metadata, breadcrumbs, footer text. |
| Divider | `#E2E0DB` | Horizontal rules, card borders, table lines. Barely visible. |
| Gold Accent | `#8A6C00` | Used sparingly: one badge on the homepage spotlight, deadline labels, and the active tab underline. Not a primary colour — an occasional signal. |
| White | `#FFFFFF` | Card surfaces, modal backgrounds, form fields. |

**Colour rules:**
- Green and Gold never appear side-by-side as filled surfaces.
- Buttons come in exactly two variants: green-filled (primary) and white with a green border (secondary). No other button colours exist.
- Background colours alternate between Warm White (`#F7F5F0`) and White (`#FFFFFF`) across page sections to create quiet visual rhythm without any additional styling.
- Dark mode is intentionally deferred to Phase 2 unless explicitly commissioned. A government content site should launch in a single, well-executed light theme before complexity is layered in.

---

### Typography

One typeface system. No decorative display fonts.

| Role | Font | Weight | Size |
|---|---|---|---|
| Site-wide body | Inter | 400 | 16px, 1.75 leading |
| Navigation labels | Inter | 500 | 14px |
| Section headings (H2) | Inter | 700 | 28–32px |
| Card headings (H3) | Inter | 600 | 18–20px |
| Hero display | Inter | 700 | 40–48px |
| Meta / captions | Inter | 400 | 13px |
| Code / file paths | Fira Code | 400 | 13px |

**Typography rules:**
- All headings are set in Ink (`#1C1C1C`). No green headings.
- Body text line length is capped at 68 characters (~700px) on article and policy pages for readability.
- Uppercase is used only for navigation labels and small section eyebrows (e.g. "LATEST NEWS"). Never for headings or body text.
- No more than two typographic weights on any single page view.

Inter is loaded from Google Fonts with `font-display: swap`. It renders cleanly at all sizes, is WCAG-tested, and is widely used in credible government and institutional sites.

---

### IST Pattern — Implementation Specification

The ministry insignia contains a distinctive geometric form that is extracted as a scalable SVG motif and applied as follows.

**What is extracted:** The central geometric/heraldic pattern from the IST badge — shapes and outlines only. No colour fill, no text, no imagery from the badge itself.

**Where it appears:**
- Site header background — at 4% opacity, Kogi Green on Kogi Green. Reads as a very subtle embossed texture.
- Page hero banners — at 5% opacity, Ink on Warm White.
- Section divider bands (full-width colour bands between content sections) — at 6% opacity.
- Primary buttons on hover state — pattern appears as a ghost overlay at 8% opacity inside the button background.
- Active tab/navigation underline area — the pattern is clipped to a thin 3px strip at full opacity in Kogi Green.

**What it never does:**
- Never appears on card surfaces or form fields.
- Never appears at opacity above 10%.
- Never appears in Gold.
- Never animates.
- Never tiles with visible seams — the SVG is designed as a seamless repeat at a large cell size (minimum 320px × 320px grid).

**Technical approach:** The extracted pattern is saved as a single SVG file (`/assets/patterns/ist-motif.svg`) and referenced as a CSS `background-image` using `background-size: cover` or a defined tile size. The opacity is controlled via a CSS variable `--pattern-opacity` so it can be adjusted centrally.

---

### Layout Patterns

**Column grid, not bento.** The site uses a standard 12-column grid with a max content width of 1200px, centred on the page. Sections are full-width containers with 80px top and bottom padding on desktop, 48px on mobile.

- **Standard content sections** — single-column heading + two or three-column card grid beneath.
- **Article and policy pages** — 8-column content + 4-column sticky sidebar.
- **Full-width hero** — bleeds to viewport edge; content constrained to 1200px container within.
- **Tight header** — fixed-position header with the ministry logo on the left, navigation in the centre, and a search icon + social links on the right. Header background is Kogi Green with the IST pattern at 4% opacity. No megamenus. Dropdown items appear as a clean white panel beneath the nav item.

**Spacing tokens:**
| Token | Value | Use |
|---|---|---|
| `--space-xs` | 8px | Gap between related inline elements |
| `--space-sm` | 16px | Internal card padding |
| `--space-md` | 32px | Between cards in a grid |
| `--space-lg` | 64px | Between page sections |
| `--space-xl` | 96px | Hero top/bottom padding |

---

### Component Rules

**Cards** — White background, 1px border in Divider (`#E2E0DB`), 6px border-radius. No box-shadows. On hover, the left border-left becomes 3px in Kogi Green. Card title is Ink, meta text is Muted Stone.

**Buttons** — 
- Primary: Kogi Green fill, White text, 4px border-radius, 48px height, 16px–20px horizontal padding. On hover: IST pattern overlay at 8% opacity inside button, no colour shift.
- Secondary: White fill, 1px Kogi Green border, Kogi Green text. On hover: Warm White background.
- Destructive or warning states: `#8B0000` (deep red), used only in the CMS admin interface.
- No rounded-pill buttons. No ghost-only buttons without visible borders.

**Navigation tabs** — White background, Ink text, 2px bottom border in Divider. Active state: 3px bottom border in Kogi Green, text weight shifts to 600.

**Forms** — White input backgrounds, 1px Divider border, 4px border-radius. On focus: border becomes 2px Kogi Green. Labels sit above fields, not inside them. No floating labels.

**Tables** — Minimal. Header row has a Warm White background and a 1px Divider border beneath. No zebra striping on the public site (apply only in the CMS data tables).

---

### Motion & Interaction

Motion is used only to aid comprehension, never for decoration.

- **Page transitions:** None. Instant navigation.
- **Dropdown menus:** 150ms ease-out fade-in. No slide or bounce.
- **Cards on hover:** Border-left colour change is instantaneous (0ms). No scale, no lift, no shadow grow.
- **Modals / overlays:** 200ms opacity fade. No zoom or slide.
- **Scroll-triggered animations:** None. Content is visible on load, not revealed through scroll.
- **Loading states:** A simple linear progress bar at the top of the page (like YouTube/GitHub). No spinners or skeleton screens on initial page load (SSG means content is instant).

The `prefers-reduced-motion` media query is respected unconditionally. All transitions are removed for users who have set this preference.

---

### Accessibility Standards

- WCAG AA minimum; AAA target for text contrast.
- Color contrast ratios ≥ 4.5:1 for body text, ≥ 3:1 for large text.
- Kogi Green (`#1A4731`) on White (`#FFFFFF`) passes AAA at all text sizes.
- Semantic HTML5 with proper heading hierarchy and landmark regions.
- All interactive elements keyboard-navigable and operable without a mouse.
- Alt text required on all media uploads in the CMS.
- Video content requires closed captions and text transcripts.
- The IST pattern backgrounds carry `aria-hidden="true"` and `role="presentation"` — they are invisible to screen readers.
- Tested with NVDA (Windows) and VoiceOver (macOS/iOS).

---

### Performance Targets

| Metric | Target |
|---|---|
| Lighthouse score | 90+ (all core pages) |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |
| First Input Delay | < 100ms |
| Image format | WebP with AVIF fallback |

---

## 4. Content Models (CMS Schema)

### News Article

| Field | Type | Notes |
|---|---|---|
| title | String | Max 100 chars |
| slug | Slug | Auto-generated from title |
| summary | Text | Max 200 chars; used in list cards |
| content | Rich Text | Full article body with blocks |
| featuredImage | Image | Alt text required |
| gallery | Image[] | Optional inline gallery |
| category | Reference | Taxonomy reference |
| tags | String[] | Free-form tag array |
| author | Reference | Staff profile reference |
| publishedAt | DateTime | Supports scheduled publishing |
| status | Enum | Draft / Pending Approval / Published |
| seoTitle | String | Overrides title for `<title>` tag |
| seoDescription | Text | Meta description, max 160 chars |

### Event

| Field | Type | Notes |
|---|---|---|
| title | String | |
| slug | Slug | |
| description | Rich Text | |
| startDate | DateTime | Timezone-aware |
| endDate | DateTime | Timezone-aware |
| location | String | Physical address or "Virtual" |
| featuredImage | Image | |
| registrationUrl | URL | Optional external form link |
| status | Enum | Upcoming / Ongoing / Past |

### Program / Project

| Field | Type | Notes |
|---|---|---|
| title | String | |
| slug | Slug | |
| overview | Text | Summary for listing cards |
| objectives | Rich Text | |
| eligibility | Rich Text | Who can apply |
| benefits | Rich Text | What applicants receive |
| applicationUrl | URL | External or internal form |
| documents | Reference[] | Related resource downloads |
| featuredImage | Image | |
| status | Enum | Open / Closed / Archived |

### Document Resource

| Field | Type | Notes |
|---|---|---|
| title | String | |
| slug | Slug | |
| description | Text | |
| file | File | PDF preferred; versioned |
| category | Reference | Policy / Report / Budget / Form |
| publishedAt | Date | |
| featured | Boolean | Pin to resources homepage |

### Leadership Profile

| Field | Type | Notes |
|---|---|---|
| name | String | |
| slug | Slug | |
| position | String | Official title |
| bio | Rich Text | Full biography |
| photo | Image | Professional portrait; alt text required |
| email | String | Official contact only |
| phone | String | Official contact only |
| socialLinks | Object | LinkedIn, Twitter keys |
| order | Number | Display sort order |

---

## 5. Admin Dashboard & CMS

### Core Principle

Every piece of content is manageable from the CMS — no hardcoded articles, images, menus, or homepage sections. All changes are tracked with full audit logs. Managers create and prepare content; Administrators review and approve before anything goes live.

### Approval Workflow

```
Manager creates → Manager submits for review → Administrator approves → Published
```

Managers cannot publish directly. Every submission must pass through Administrator review. Administrators cannot create or edit content — only review, approve, reject, or unpublish. Super Admins can intervene at any stage.

Rejected submissions return to the Manager with a required rejection note explaining what needs to change before resubmission.

### Roles & Permissions

There are three roles in the system. Permissions are strictly separated so that the people creating content are never the same people approving it.

---

#### Super Admin

Full, unrestricted access to every part of the system.

| Area | Permission |
|---|---|
| Content | Create, edit, delete, archive, approve, publish, unpublish, schedule |
| Media library | Upload, replace, delete, manage all assets |
| User management | Create, edit, suspend, and delete all user accounts and roles |
| Site settings | Modify navigation menus, homepage layout, integrations, and system config |
| SEO & metadata | Edit all page-level SEO fields, Open Graph settings, and canonical URLs |
| Analytics | Full access to all dashboards and reports |
| Form submissions | View, export, and delete all contact and inquiry submissions |
| Audit logs | View complete audit history across all users and content |
| Version history | Restore any previous revision of any content item |
| Approval workflow | Approve, reject, or bypass the workflow entirely |

---

#### Administrator

Administrators are the gatekeepers. They review content submitted by Managers and decide what gets published. They have no content creation responsibilities — their job is quality control and publication authority.

| Area | Permission |
|---|---|
| Content | Read all drafts and submissions; approve, reject, publish, unpublish, and schedule content; cannot create or edit content |
| Media library | View all assets; cannot upload or delete |
| User management | View user list; cannot create, edit, or delete users |
| Site settings | No access |
| SEO & metadata | Edit SEO fields on content at the point of approval |
| Analytics | Full access to all dashboards and reports |
| Form submissions | View and export contact and inquiry submissions |
| Audit logs | View audit history for content actions |
| Version history | View version history; can restore a previous revision if rejecting a Manager's edit |
| Approval workflow | Approve or reject submissions; must provide a note when rejecting |

---

#### Manager

Managers are the content team. They create, write, upload, and organise all content across the site, then submit it to an Administrator for approval before it can go live.

| Area | Permission |
|---|---|
| Content | Create, edit, and delete their own drafts; submit content for Administrator review; cannot publish directly |
| Media library | Upload, tag, and replace media assets; cannot delete assets uploaded by others |
| User management | No access |
| Site settings | No access |
| SEO & metadata | Fill in SEO fields on content they create |
| Analytics | View page-level traffic data only; no access to form submissions or full reports |
| Form submissions | No access |
| Audit logs | No access |
| Version history | View version history of their own content items |
| Approval workflow | Submit drafts for review; receive approval or rejection notifications; resubmit after addressing rejection notes |

---

### Permission Summary Table

| Permission | Super Admin | Administrator | Manager |
|---|---|---|---|
| Create content | ✅ | ❌ | ✅ |
| Edit content | ✅ | ❌ | ✅ (own drafts) |
| Submit for review | ✅ | ❌ | ✅ |
| Approve & publish | ✅ | ✅ | ❌ |
| Reject submission | ✅ | ✅ | ❌ |
| Unpublish content | ✅ | ✅ | ❌ |
| Upload media | ✅ | ❌ | ✅ |
| Delete media | ✅ | ❌ | ❌ |
| Manage users | ✅ | ❌ | ❌ |
| Edit site settings | ✅ | ❌ | ❌ |
| View analytics | ✅ | ✅ (full) | ✅ (limited) |
| View form submissions | ✅ | ✅ | ❌ |
| View audit logs | ✅ | ✅ | ❌ |
| Restore versions | ✅ | ✅ | ❌ |

### Security Requirements

- **HTTPS everywhere** — TLS 1.3 minimum. HTTP redirects to HTTPS automatically.
- **MFA on all admin accounts** — TOTP or WebAuthn required for Super Admin and Administrator roles. Strongly recommended for Managers.
- **CSRF and XSS protection** — All forms use CSRF tokens. Content sanitized before storage and render.
- **Rate limiting** — API endpoints and contact forms rate-limited per IP.
- **Regular backups** — Daily automated backups with 30-day retention and tested restore procedure.
- **CMS isolation** — Admin CMS runs on a separate subdomain, not exposed in public traffic.

---

## 6. Recommended Tech Stack

### Architecture

Headless Jamstack — decoupled frontend (Next.js) from backend CMS. The public site is statically generated and served via CDN. The CMS admin interface is isolated, secured separately, and never exposed to public traffic.

### Full Stack

| Layer | Recommendation | Notes |
|---|---|---|
| Frontend | Next.js 15 + TypeScript | App Router, SSG + ISR for dynamic content |
| Styling | Tailwind CSS + CSS variables | Grounded Authority design tokens |
| CMS | Sanity.io (preferred) or Strapi | Structured content, real-time preview, webhooks |
| Search | Meilisearch or Algolia | Full-text + AI query routing |
| Hosting | Vercel | Edge CDN, ISR, preview deployments |
| Media | Cloudinary or CMS native | Automatic image optimization and transforms |
| Analytics | Google Analytics 4 + Plausible | GA4 for depth, Plausible for privacy compliance |
| Email | Resend or Postmark | Transactional email for forms and workflow notifications |
| CI/CD | GitHub Actions + Vercel | Automated preview deploys on every PR |

### ISR Revalidation Strategy

| Content type | Revalidation interval | Rationale |
|---|---|---|
| News articles | 60 seconds | Frequent updates expected |
| Events | 5 minutes | Status changes (upcoming → past) |
| Programs / grants | 10 minutes | Deadline-sensitive |
| Resources / documents | 1 hour | Infrequent changes |
| Leadership profiles | 1 day | Rarely updated |
| About / static pages | On-demand (webhook) | Manual publish only |

### CMS Recommendation: Sanity.io

Sanity offers real-time collaborative editing, a fully customizable Studio UI, a powerful GROQ query language, webhooks for ISR cache invalidation, and a generous free tier. It is the strongest fit for a government ministry content team of this scale.

Strapi is the self-hosted fallback if data sovereignty is a hard requirement from Kogi State Government IT.

---
IST Circuit Motif — Developer Specification
The image contains a PCB (printed circuit board) hex-and-trace pattern — not a traditional textile or logo. It has three distinct visual layers that should all be reproduced in SVG.
Layer 1 — Concentric Hexagonal Rings
Three nested regular hexagons sharing the same centre point, flat-side up (point at 3 o'clock, rotated –30°). Outer radius approximately 58px, mid ring at 38px, inner ring at 18px (in a 320×160 tile unit). These are the dominant structural shape. Stroke only, no fill. Outer ring stroke-width 1.2px, mid 1px, inner 0.8px.
Layer 2 — Radial Spoke Traces
Six line segments radiating outward from the inner hex vertices through the mid and outer rings, continuing as short extensions beyond the outer hex into open space. At each outer vertex where the spoke meets the hex, place a small filled circle (r=2.5px) — these are the connector pads or junction nodes. The spokes run at exactly 60° intervals.
Layer 3 — Horizontal PCB Trace Lines
Short horizontal dashed lines (stroke-dasharray 6 5, stroke-width 0.5px) running across the top and bottom of the tile, close to the edges. At regular intervals along each trace line, place a short perpendicular tick mark (5px tall) and a tiny filled circle underneath it — these represent via holes on a circuit board.
Layer 4 — L-shaped Corner Traces
At the four corners of the tile, an L-shaped polyline runs inward from the edge and terminates with a small filled dot. These are the anchor/routing traces that connect the hex pattern to surrounding tiles when repeated.
Tile & Repeat
The tile unit is 320×160px, designed to tile seamlessly horizontally and vertically using patternUnits="userSpaceOnUse". Use background-image: url(ist-motif.svg) or an inline SVG <pattern> element referenced from a <rect>.
Application Rules (from PRD)
SurfaceStroke colourOpacitySite header (green bg)#ffffff4%Page hero (warm white bg)#1A47315%Section divider bands (green bg)#ffffff6%Primary button (hover state)#ffffff8%Active tab underline area#1A47316%Filled green badges#ffffff10%
The widget above is a live demo — you can click the tabs to see the active state pattern switch, hover the button, and see every surface where the pattern is applied.

check out the ist.png file attached.
---
kmist logo.png is the logo of the ministry and should be included in the navbar.
kogi state logo.png is the official logo of the state.

use both of them strategically and appropriately.

helen.png is the picture of the honorable commissioner for Innovation,science and technology. enhance the picture and use it in the website accordingly.
---
## 7. Launch Plan & Checklist

### Phased Delivery

| Phase | Deliverables | Duration |
|---|---|---|
| **Phase 1 — Foundation** | Design system, component library, Next.js scaffold, CMS setup and schemas, core pages (Home, About, Leadership, Contact) | 4–6 weeks |
| **Phase 2 — Content** | Innovation Hub, Science & Research, News & Media, Events, Resources — all CMS-managed. Admin workflows and RBAC configured. | 4–6 weeks |
| **Phase 3 — Enhancement** | AI-assisted search, Digital Services / e-forms, analytics dashboard, performance audit, accessibility audit, SEO optimization. | 3–4 weeks |
| **Phase 4 — Launch** | Stakeholder review, content migration, security review, staging → production cutover, DNS transfer. | 1–2 weeks |

**Total estimated duration: 12–18 weeks**

### Pre-Launch Checklist

- [ ] **Content readiness** — Collect all ministry documents, official photos, approved logos, and commissioner biography from the ministry team.
- [ ] **IST pattern extraction** — Extract the geometric motif from the official IST badge as a clean SVG. Verify seamless tiling and confirm it reads correctly at 4–8% opacity on all background colours.
- [ ] **Design system implementation** — Build the Grounded Authority component library: tokens, Inter typeface loading, the two button variants, card components, the fixed header, and the IST pattern CSS utility.
- [ ] **CMS schemas and workflows** — Deploy all content models, configure the three roles, and test the Manager → Administrator → Published workflow end-to-end.
- [ ] **Accessibility audit** — Run automated WCAG checks (axe, Lighthouse) plus manual keyboard navigation and screen reader testing. Confirm IST pattern backgrounds carry `aria-hidden` attributes.
- [ ] **Performance audit** — Lighthouse 90+ on all core pages. Optimize images, configure CDN caching headers, verify ISR intervals.
- [ ] **Security review** — Enable MFA on Super Admin and Administrator accounts, verify RBAC boundaries, test rate limiting, confirm backup and restore procedure.
- [ ] **SEO setup** — Verify sitemap.xml, robots.txt, canonical URLs, Open Graph tags, and Google Search Console verification.
- [ ] **Stakeholder review** — Present staging site to Commissioner's office for sign-off before production deployment.
- [ ] **DNS cutover** — Coordinate with Kogi State Government IT for DNS transfer to Vercel. Pre-reduce TTL 24 hours before cutover for zero-downtime switchover.

### Post-Launch Priorities

1. **Content population sprint** — Work with ministry Managers to populate all empty content types (programs, partners, gallery, resources) within the first 30 days.
2. **CMS training** — Run separate training sessions for Administrators (review and approval flow) and Managers (content creation and submission). Document both workflows in a ministry-specific CMS guide.
3. **Analytics baseline** — Establish a 30-day traffic baseline before any optimization decisions. Monitor search queries to identify content gaps.
4. **AI search fine-tuning** — Review the first month's search queries and refine AI intent routing for ministry-specific query patterns.

### Open Items — Content to Collect from Ministry

The following items are needed before the site can launch and are not publicly available. The ministry team must supply them directly:

- Internal org chart and full management team profiles
- Official ministry photographs (events, activities, team)
- Budget documents and procurement notices
- Full program descriptions and eligibility criteria
- Partner organization logos and MOU details
- Commissioner's official biography and professional portrait
- Any existing policy documents, strategic plans, or reports
- High-resolution scan or vector export of the IST ministry badge for pattern extraction

---

*Document prepared for the Kogi State Ministry of Innovation, Science and Technology. Version 1.2 — design system revised from "Rooted Futurism" to "Grounded Authority"; homepage layout revised from bento grid to structured column layout; colour palette reduced and refined; IST pattern implementation fully specified; motion and interaction principles added; typography simplified to Inter. All architecture and technology recommendations are based on publicly available ministry information and standard government website best practices.*
