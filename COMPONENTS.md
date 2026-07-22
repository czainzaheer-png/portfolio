# Component & Folder Documentation

A description of every folder and file in the project, and what it's responsible for.

---

## Root files

| File | Purpose |
|---|---|
| `index.html` | The single HTML page the whole app mounts into. Contains SEO meta tags, Open Graph tags, and Google Fonts links. |
| `vite.config.js` | Vite build tool configuration (React plugin). |
| `tailwind.config.js` | All design tokens: colors, fonts, animations, gradients, shadows. Edit this to re-theme the whole site. |
| `postcss.config.js` | Wires Tailwind into the CSS build pipeline. Rarely needs editing. |
| `package.json` | Lists dependencies and npm scripts (`dev`, `build`, `preview`, `lint`). |
| `.env.example` | Template showing which environment variables to set for EmailJS. Copy to `.env` and fill in real values. |
| `vercel.json` | Tells Vercel to redirect all routes to `index.html` so React Router's client-side routes work. |
| `public/_redirects` | Same purpose as `vercel.json`, but for Netlify. |

---

## `public/`

Static files that are copied as-is into the final build. Anything here is available at the root URL (e.g. `public/images/profile.jpg` → `https://yoursite.com/images/profile.jpg`).

- `favicon.svg` — the browser tab icon
- `images/` — profile photo, project screenshots, certificate images, testimonial avatars
- `resume/` — your downloadable CV

---

## `src/data/portfolioData.js`

**The single source of truth for all content on the site.** Every section component imports from here instead of hard-coding text. This is intentional: it means you can update your entire portfolio by editing one well-commented file, without needing to understand React.

---

## `src/components/layout/`

Structural pieces that appear on every page.

| Component | Purpose |
|---|---|
| `Navbar.jsx` | Sticky top navigation. Turns into a glass pill on scroll, collapses into a hamburger menu on mobile, and smooth-scrolls to sections. |
| `Footer.jsx` | Bottom-of-page footer with social links, quick nav, and a "back to top" button. |
| `Loader.jsx` | Full-screen loading animation shown for ~1 second on first page load. |
| `ScrollToTop.jsx` | Utility component (renders nothing) that scrolls the window to the top whenever you navigate to a new route, like a project detail page. |

---

## `src/components/ui/`

Small, reusable building blocks used across multiple sections. None of these contain your personal content — they just define *how things look*.

| Component | Purpose |
|---|---|
| `SectionHeading.jsx` | The "eyebrow label + big title + description" heading pattern used at the top of every section. |
| `GlassCard.jsx` | The frosted-glass card container (glassmorphism) used everywhere — About stats, skill cards, timeline items, service cards, etc. Animates in on scroll. |
| `ProgressBar.jsx` | Animated horizontal bar used in the Skills section to show proficiency level. |
| `Badge.jsx` | Small pill-shaped tag, used for technology names on project cards. |
| `Timeline.jsx` | The vertical connected-line layout used by both Experience and Education sections. Takes a list of items and a `renderItem` function so both sections can reuse the exact same timeline visuals with different content. |
| `NodeNetworkCanvas.jsx` | The signature animated background in the Hero section — a canvas-drawn network of drifting, connected nodes (a visual nod to both neural networks and system architecture). Automatically renders as a static frame if the visitor has "reduce motion" enabled in their OS settings. |

---

## `src/components/projects/`

| Component | Purpose |
|---|---|
| `ProjectCard.jsx` | The card shown in the Projects grid — screenshot, title, short description, tech badges, and links to the GitHub repo, live demo, and the full detail page. |

---

## `src/components/sections/`

One file per homepage section, in the order they appear on the page. Each of these:
1. Pulls its content from `src/data/portfolioData.js`
2. Uses the shared `ui/` components for layout
3. Is wrapped in a `<section id="...">` so the navbar can smooth-scroll to it

| Component | Section |
|---|---|
| `Hero.jsx` | Landing section — name, rotating role titles, tagline, CTA buttons, social icons, animated background |
| `About.jsx` | Summary, journey, career objective, quick stats, CV download button |
| `Skills.jsx` | Categorized skill cards with animated progress bars |
| `Projects.jsx` | Featured projects grid with a "View All" toggle |
| `Experience.jsx` | Work/project experience timeline |
| `Education.jsx` | Academic timeline |
| `Certifications.jsx` | Certification cards |
| `Services.jsx` | What services you offer (Web Dev, AI Apps, Full Stack, API Integration, UI Dev) |
| `GithubStats.jsx` | Live GitHub contribution graph, stats, top languages, and streak — powered by free image APIs, no GitHub token needed |
| `Testimonials.jsx` | Quote cards from people you've worked with |
| `Contact.jsx` | Contact form (EmailJS) plus direct contact links (email, LinkedIn, GitHub, WhatsApp) |

---

## `src/pages/`

Route-level components — each one corresponds to a URL.

| Page | Route | Purpose |
|---|---|---|
| `Home.jsx` | `/` | Assembles every section above, in order, into the single-page scrolling homepage. |
| `ProjectDetailPage.jsx` | `/projects/:slug` | Full case-study view for one project — larger screenshot, key features, challenges & solutions, tech stack, and links to other projects. Reads the `slug` from the URL and looks up the matching project in `portfolioData.js`. |
| `NotFound.jsx` | any unmatched route | Simple 404 page with a link back home. |

---

## `src/App.jsx`

The root component. Sets up:
- The page loader (shown briefly on first load)
- The Navbar and Footer (shown on every page)
- `<Routes>` — maps URLs to pages using React Router

## `src/main.jsx`

The actual entry point that React starts from. Wraps `<App />` in `<BrowserRouter>` so routing works, and mounts everything into the `#root` div in `index.html`.

## `src/index.css`

Global styles: Tailwind's base/components/utilities layers, custom scrollbar styling, focus-visible outlines for accessibility, and a small set of reusable classes (`.glass`, `.glass-panel`, `.btn-primary`, `.btn-secondary`, `.gradient-text`, `.section-shell`, `.eyebrow`, `.status-pill`) used throughout the components.

---

## How data flows through the app

```
portfolioData.js  (your content)
        │
        ▼
components/sections/*.jsx   (reads data, renders UI using ui/ components)
        │
        ▼
pages/Home.jsx   (assembles all sections in order)
        │
        ▼
App.jsx   (routing: Home for "/", ProjectDetailPage for "/projects/:slug")
        │
        ▼
main.jsx   (mounts App into the page)
```

If you only ever edit `portfolioData.js`, every layer above automatically reflects your changes — that's the whole point of this structure.
