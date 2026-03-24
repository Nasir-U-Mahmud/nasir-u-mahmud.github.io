# Agent.md — Portfolio Project Knowledge Base

This file provides a complete technical and content-level overview of the **Nasir Uddin Mahmud Portfolio** website. It is intended for LLMs and AI agents to quickly understand the entire project without reading individual files.

---

## Project Identity

| Field         | Value                                                                         |
|---------------|-------------------------------------------------------------------------------|
| **Owner**     | Nasir Uddin Mahmud                                                            |
| **Role**      | Civil Engineer & Project Coordinator                                          |
| **Website**   | [nasirumahmud.vercel.app](https://nasirumahmud.vercel.app)                   |
| **Email**     | nasiruddin320@gmail.com                                                       |
| **LinkedIn**  | [linkedin.com/in/nasir-u-mahmud](https://www.linkedin.com/in/nasir-u-mahmud) |
| **Location**  | Ontario, Canada                                                               |
| **GitHub Repo** | nasir-u-mahmud/nasir-u-mahmud.github.io                                    |

---

## Tech Stack

| Layer             | Technology                                                                    |
|-------------------|-------------------------------------------------------------------------------|
| **Framework**     | Next.js 16.1.4 (App Router)                                                   |
| **Language**      | TypeScript 5                                                                  |
| **UI Library**    | React 19                                                                      |
| **Styling**       | Tailwind CSS v4 + `globals.css` with CSS custom properties                    |
| **Animations**    | Framer Motion v12                                                             |
| **Icons**         | Lucide React                                                                  |
| **Email Service** | Resend (via API key in `RESEND_API_KEY` env variable)                         |
| **Analytics**     | Google Analytics 4 (via `@next/third-parties/google`, GA ID: `G-24LZ4LNEB0`) |
| **SEO / Sitemap** | `next-sitemap` (auto-runs post-build via `postbuild` script)                  |
| **Fonts**         | Geist Sans + Geist Mono (Google Fonts), Inter (CSS import)                    |
| **Deployment**    | Vercel                                                                        |
| **Utilities**     | `clsx`, `tailwind-merge`                                                      |

---

## Project Structure

```
Portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout with metadata, GA, StructuredData
│   │   ├── page.tsx             # Main single-page app — composes all sections
│   │   ├── globals.css          # CSS design tokens, utility classes, animations
│   │   ├── seo-config.ts        # Centralised SEO metadata (title, description, OG, keywords)
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts     # POST API route — sends email via Resend
│   │   └── projects/
│   │       ├── dmrt/
│   │       │   └── page.tsx     # DMRT Line 06 project detail page
│   │       ├── pavement/
│   │       │   └── page.tsx     # Pavement Rehabilitation project detail page
│   │       └── structural/
│   │           └── page.tsx     # Structural Detailing project detail page
│   ├── components/
│   │   ├── Navigation.tsx       # Fixed top nav, scroll-aware, mobile drawer
│   │   ├── Hero.tsx             # Hero section with parallax, CountUp, profile image
│   │   ├── About.tsx            # About bio, key achievements card, social links
│   │   ├── Services.tsx         # 6 specialisation cards with icon + code label
│   │   ├── Projects.tsx         # Filterable 3-column project grid with image overlay
│   │   ├── Experience.tsx       # Alternating timeline of 3 work experiences
│   │   ├── Skills.tsx           # 8-skill 4-column card grid
│   │   ├── Education.tsx        # Education timeline + certifications list
│   │   ├── Testimonials.tsx     # Auto-advancing testimonial carousel (2 reviews)
│   │   ├── Contact.tsx          # Contact info + email form (calls /api/contact)
│   │   ├── Footer.tsx           # 4-column footer with links and social icons
│   │   ├── StructuredData.tsx   # JSON-LD structured data for SEO (Person schema)
│   │   └── ImageCarousel.tsx    # Reusable Framer Motion image slider for project pages
│   └── lib/
│       ├── gtag.ts              # Google Analytics 4 event helper
│       └── utils.ts             # cn() utility (clsx + tailwind-merge)
├── public/
│   ├── dmrt-carousel/           # 10 site operation images for the DMRT project gallery
│   ├── pavement-carousel/       # 10 site operation images for the Pavement project gallery
│   ├── profile_v2.png           # Profile photo (used in Hero)
│   ├── dmrt.png                 # Dhaka MRT project image
│   ├── pavement.png             # Pavement rehabilitation project image
│   ├── structural.png           # Structural detailing project image
│   ├── robots.txt               # Crawler rules
│   ├── sitemap.xml              # Auto-generated sitemap
│   └── sitemap-0.xml
├── next.config.ts
├── next-sitemap.config.js
├── tsconfig.json
├── eslint.config.mjs
├── package.json
└── .env.local                   # RESEND_API_KEY, NEXT_PUBLIC_GA_MEASUREMENT_ID
```

---

## Page Architecture (`src/app/page.tsx`)

The site is a **single-page application** with all content on the root route `/`. Sections are rendered in this order:

1. `<Navigation />` — fixed, scroll-aware
2. `<Hero />` — `#home`
3. `<About />` — `#about`
4. `<Services />` — `#services`
5. `<Projects />` — `#projects`
6. `<Experience />` — `#experience`
7. `<Skills />` — (no anchor)
8. `<Education />` — (no anchor)
9. `<Testimonials />` — (no anchor)
10. `<Contact />` — `#contact`
11. `<Footer />`

### Project Detail Pages (App Router)

Three standalone case-study pages accessible from the Projects section via "View Details":

| Route | File | Description |
|---|---|---|
| `/projects/dmrt` | `src/app/projects/dmrt/page.tsx` | Dhaka Mass Rapid Transit Line 06 case study |
| `/projects/pavement` | `src/app/projects/pavement/page.tsx` | Pavement Rehabilitation Projects case study |
| `/projects/structural` | `src/app/projects/structural/page.tsx` | Structural Detailing Portfolio case study |

All three are **server components** (no `'use client'`) with individual `metadata` exports. Each page shares the same structural template:
- Sticky back nav (`← Back to Projects` → `/#projects`)
- Dark hero (`bg-[#0F172A]`) with 2×2 stats grid in `text-[var(--accent)]`
- Project overview (prose left + `.card` metadata panel right)
- Image carousel (optional) showing site operations (`<ImageCarousel />`)
- Mid-page content section (timeline / materials scope / workflow steps)
- Key contributions (6-card grid with Lucide icons)
- Measurable outcomes (stat grid with `text-[var(--primary)]` numbers)
- Tools & standards tag cloud
- Dark CTA band linking to `/#contact`

---

## Design System (`globals.css`)

### CSS Custom Properties (`:root` — Light Mode)

| Variable         | Value     | Usage                  |
|------------------|-----------|------------------------|
| `--background`   | `#FFFFFF` | Page background        |
| `--foreground`   | `#111827` | Primary text (gray-900)|
| `--primary`      | `#2563EB` | Blue-600 (brand color) |
| `--primary-dark` | `#1D4ED8` | Blue-700 (hover state) |
| `--secondary`    | `#1F2937` | Gray-800               |
| `--accent`       | `#F59E0B` | Amber-500 (highlights) |
| `--muted`        | `#6B7280` | Gray-500 (muted text)  |
| `--border`       | `#E5E7EB` | Gray-200               |
| `--card-bg`      | `#FFFFFF` | Card backgrounds       |
| `--section-bg`   | `#F9FAFB` | Alternating sections   |

Dark mode is supported via `@media (prefers-color-scheme: dark)`.

### Utility Classes

- `.section-label` — uppercase blue label above section headings
- `.section-title` — 36px/48px bold section heading
- `.section-desc` — muted gray body text, max-width 36rem
- `.btn`, `.btn-primary`, `.btn-outline` — pill-shaped buttons
- `.card`, `.card-hover` — white card with border + shadow lift
- `.container-custom` — responsive centered container (max-width: 640→1280px)
- `.fade-in-up` — keyframe animation for entry

### Dark Overlay Sections (Hero, Services)
These sections use hardcoded dark background (`#0F172A` / `--background` in dark) and accent variables `--accent-blue` (set per-component) for blueprint aesthetic.

---

## Components — Detailed Reference

### `Navigation.tsx`
- **Fixed** top nav (z-50)
- Becomes **glassmorphic** (`bg-[var(--background)]/80 backdrop-blur-md`) after scrolling 20px
- Logo: Square with "N" + "Nasir Mahmud" wordmark + "Project Coordinator" subtitle
- Desktop: 6 nav links + "Hire Me" CTA button
- Mobile: Hamburger → full-screen slide-in drawer (AnimatePresence)
- Nav links: `#home`, `#about`, `#services`, `#experience`, `#projects`, `#contact`

### `Hero.tsx`
- Full-screen hero with **parallax** scroll effects (`useScroll`, `useTransform` from Framer Motion)
- Blueprint-style decorative grid lines + diagonal beam overlay
- Left column: role badge, "PRECISION / IN ACTION" heading, description, two CTA buttons
  - "Contact Me" → `#contact`
  - "Learn More" → `#projects`
- Right column: Profile image (`/profile_v2.png`) — grayscale by default, full color on hover
  - Blueprint-style decorators: "FIG. 001" / "SCALE: 1:1" labels
- Contains `CountUp` component (internal) — animates numbers from 0 to target over 2 seconds
- GA events fired on CTA button clicks

### `About.tsx`
- Two-column layout (bio left, stats card right)
- **Bio highlights**:
  - Managed $163M USD mass transit project
  - 95% schedule adherence
  - WHMIS, Working at Heights, pursuing PMP
- **Key Achievements card** (5 stats):
  - $163M USD — Project Value Managed
  - 95% — Schedule Adherence
  - 50+ — Projects Completed
  - 20% — Financial Tracking Improvement
  - 15% — Testing Time Reduction
- Social links: LinkedIn + Email (icon buttons)

### `Services.tsx`
- 6 **specialisation cards** in a 3-column grid
- Each card has: icon (Lucide), technical code (SPC-01 to SPC-06), title, description
- Blueprint border style + hover lift animation
- Cards:
  1. **Project Coordination** (SPC-01) — MS Project, timelines/resources
  2. **Quality Control** (SPC-02) — QA/QC, ACI/ASTM standards
  3. **Structural Detailing** (SPC-03) — AutoCAD, code compliance
  4. **Budget Monitoring** (SPC-04) — cost estimation, variance analysis
  5. **Stakeholder Liaison** (SPC-05) — bridging engineers/clients/field
  6. **Field Inspection** (SPC-06) — concrete, rebar, structural installations

### `Projects.tsx`
- Filterable **3-column grid** using `AnimatePresence` + layout animations
- Filter categories: All, Infrastructure, Civil Works, Design
- TypeScript `Project` type: `id`, `title`, `category`, `image`, `description`, `achievements[]`, **`slug`**
- 3 projects (each with a `slug` for routing):
  1. **Dhaka Mass Rapid Transit Line 06** (Infrastructure) — `/dmrt.png` — slug: `dmrt`
     - $163M USD, 95% on-time delivery, 15+ subcontractors, 8 milestones
  2. **Pavement Rehabilitation Projects** (Civil Works) — `/pavement.png` — slug: `pavement`
     - 50+ ICI projects, 15% testing time reduction
  3. **Structural Detailing Portfolio** (Design) — `/structural.png` — slug: `structural`
     - Royal Bayview, Viva Leaside, Stafford; AutoCAD + Rebar CAD
- Each card: image with hover overlay — **`<Link href={/projects/${slug}}>`** "View Details" button (Next.js client-side routing)
- GA event: `view_project` fires `onClick` on View Details link before navigation

### `Experience.tsx`
- **Alternating left/right timeline** with central vertical line
- 3 entries:

  | Role | Company | Period | Location |
  |------|---------|--------|----------|
  | Field Inspector | Engtec Consulting Inc. | May 2024 – Present | Ontario, Canada |
  | Structural Detailing Engineer | Rebar Enterprises Inc. | Feb 2023 – Sept 2023 | North York, ON |
  | Project Coordinator | Tekken-AML-Abenikko JV | Jun 2018 – Aug 2021 | Dhaka, Bangladesh |

- Each card shows: date badge, location, role, company, achievement bullet list

### `Skills.tsx`
- 8 skills in a **2-col (mobile) / 4-col (desktop)** grid
- Each card: skill name + category label, hover lifts with blue border

  | Skill | Category |
  |-------|----------|
  | MS Project | Project Management |
  | Bluebeam Revu | Documentation |
  | AutoCAD | Design |
  | Rebar CAD | Design |
  | Oracle Aconex | Collaboration |
  | Excel | Analysis |
  | CSA/ACI Standards | Compliance |
  | Quality Control | Inspection |

### `Education.tsx`
- **Left column**: Education timeline (vertical border + dots)
  1. M.Eng, Civil Engineering — University of Windsor (Sep 2021 – Dec 2022), Windsor, ON
     - Note: Golden Key International Honour Society
  2. B.Sc, Civil Engineering — Ahsanullah University of Science and Technology (Apr 2014 – May 2018), Dhaka, Bangladesh
- **Right column**: Certifications list (5 items with Award icon)
  - Project Management Competencies (PMC)
  - WHMIS
  - Working at Heights (2024)
  - Radiation Safety & TDG – Portable Gauge User
  - Engineering Intern (EIT) – PEO

### `Testimonials.tsx`
- **Auto-advancing carousel** (every 8 seconds) with left/right nav buttons and dot indicators
- 2 testimonials:
  1. **Mohammad Sarfaraz Uddin** (Chief Planning Engineer) — Dhaka Metro Rail Project
  2. **Hossain Md Shovon** (Project Engineer) — Dhaka Mass Rapid Transit Line 06

### `Contact.tsx`
- Two-column layout:
  - **Left**: contact details (Email, LinkedIn, Location) — each a hoverable icon card
  - **Right**: contact form with fields: Name, Email, Subject, Message
- Form submits via `POST /api/contact`
- Status feedback: loading state on button, success/error message banners
- GA event: `contact_form_submit` on successful send

### `Footer.tsx`
- 4-column dark footer (`bg-[#111827]`):
  1. **Brand** — "Nasir." logo, tagline, LinkedIn + Email social icons
  2. **Quick Links** — Home, About, Services, Portfolio, Contact
  3. **Services** — Project Coordination, Quality Control, Structural Detailing, Budget Monitoring
  4. **Contact** — Email + Location
- Copyright: dynamic year via `new Date().getFullYear()`

### `StructuredData.tsx`
- Injects **JSON-LD** `Person` schema into the `<head>` for SEO
- Includes: name, job title, employer, education, contact, social profiles

---

## API Routes

### `POST /api/contact`
**File**: `src/app/api/contact/route.ts`

- Validates `name`, `email`, `subject`, `message` (all required)
- Uses **Resend** SDK to send email
  - From: `Portfolio Contact <onboarding@resend.dev>`
  - To: `nasiruddin320@gmail.com`
  - Reply-To: sender's email
- Returns `{ success: true, data }` on success, error JSON on failure
- Gracefully handles missing `RESEND_API_KEY` env variable

---

## Environment Variables

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | API key for Resend email service |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (defaults to `G-24LZ4LNEB0`) |

---

## SEO Configuration (`seo-config.ts`)

- **Title**: "Nasir Uddin Mahmud | Civil Engineering Project Coordinator & Field Inspector"
- **Description**: "Project Coordinator and Field Inspector with an M.Eng in Civil Engineering and EIT certification. Specializing in quality control, infrastructure projects, and construction management in Toronto, Ontario."
- **Base URL**: `https://nasirumahmud.vercel.app`
- **Keywords**: Civil Engineer Toronto, Project Coordinator, Field Inspector, Quality Control Inspector, MS Project Specialist, Civil Engineering EIT, Structural Engineering, Infrastructure Project Coordinator, etc.
- **Google Search Console verification**: `google2a8060b2994a8a94`

---

## Analytics Tracking (`lib/gtag.ts`)

GA4 events are fired on key user interactions. Known tracked events:

| Event Action | Category | Trigger |
|---|---|---|
| `click_contact_hero` | Hero | "Contact Me" CTA click |
| `click_projects_hero` | Hero | "Learn More" CTA click |
| `click_social_about` | About | LinkedIn/Email icon click |
| `click_email_about` | About | Email icon click |
| `view_project` | Projects | "View Details" on project card |
| `contact_form_submit` | Contact | Successful form submission |
| `click_social_footer` | Footer | LinkedIn icon click |
| `click_email_footer` | Footer | Email icon click |

---

## Scripts

| Script | Command |
|---|---|
| Dev server | `npm run dev` (Next.js dev mode) |
| Build | `npm run build` |
| Start (production) | `npm start` |
| Lint | `npm run lint` |
| Post-build sitemap | Runs automatically via `next-sitemap` |

---

## Content Summary (Person Profile)

**Nasir Uddin Mahmud** is a Civil Engineer and Project Coordinator based in Ontario, Canada with 5+ years of experience. Key highlights:

- **Current Role**: Field Inspector at Engtec Consulting Inc. (May 2024 – Present)
- **Notable Achievement**: Coordinated a $163M USD Dhaka Mass Rapid Transit project with 95% on-time delivery
- **Education**: M.Eng Civil Engineering, University of Windsor (2021–2022); B.Sc Civil Engineering, AUST (2014–2018)
- **Certifications**: EIT (PEO), WHMIS, Working at Heights, Radiation Safety, PMC
- **Tools**: MS Project, AutoCAD, Rebar CAD, Bluebeam Revu, Oracle Aconex, Excel
- **Standards**: CSA/ACI, ACI/ASTM, OBC
- **Pursuing**: PMP designation

---

## Key Design Patterns

1. **All components use `'use client'`** — they are client components using Framer Motion and React hooks.
2. **Scroll-triggered animations** via `whileInView={{ opacity: 1, y: 0 }}` with `viewport={{ once: true }}` for performance.
3. **CSS custom properties** power all theming — no hardcoded colors except in dark overlay sections (Hero, Footer).
4. **`container-custom`** class provides responsive max-width centering across all sections.
5. **`section-label` → `section-title` → `section-desc`** is the standard typographic hierarchy for every section heading.
6. **Framer Motion `AnimatePresence`** is used in Navigation (mobile drawer) and Projects (filter transitions) and Testimonials (slide transitions).

---

## Common Tasks for LLM Agents

- **Add a new project**: Edit `src/components/Projects.tsx` — add a new entry with a `slug` to the `projects` array, add the image to `/public/`, create `src/app/projects/[slug]/page.tsx`, and add the route to `additionalPaths` in `next-sitemap.config.js`.
- **Update work experience**: Edit `src/components/Experience.tsx` — modify the `experiences` array.
- **Change contact email**: Update `nasiruddin320@gmail.com` in `Contact.tsx`, `About.tsx`, `Footer.tsx`, and `api/contact/route.ts`.
- **Add a skill**: Edit the `skills` array in `Skills.tsx`.
- **Add a certification**: Edit the `certifications` array in `Education.tsx`.
- **Update SEO metadata**: Modify `src/app/seo-config.ts`.
- **Change color scheme**: Update CSS custom properties in `:root` block in `globals.css`.
- **Add a new page**: Create a new folder in `src/app/` (e.g., `src/app/blog/page.tsx`) — it will be auto-routed by Next.js App Router.
- **Update email service**: Set `RESEND_API_KEY` in `.env.local` and adjust `from` address in `api/contact/route.ts` if using a custom domain.
- **Update sitemap**: Add new routes to `additionalPaths` in `next-sitemap.config.js`.
- **Edit a project detail page**: Each page lives at `src/app/projects/[slug]/page.tsx` — they are self-contained server components with their own `metadata` export.
