# Zain Zaheer — Personal Portfolio

A modern, premium, fully responsive portfolio website built with **React, Vite, Tailwind CSS, and Framer Motion**. Dark theme, glassmorphism, animated hero, and a fully data-driven content system so you can update everything yourself without touching component code.

**Sections included:** Hero · About · Skills · Projects · Experience · Education · Certifications · Services · GitHub Stats · Testimonials · Contact

---

## 1. Quick Start (Run it locally)

You need **Node.js 18 or newer** installed. Check with:

```bash
node -v
```

If you don't have Node installed, download it from [nodejs.org](https://nodejs.org) (LTS version).

### Steps

```bash
# 1. Open a terminal inside the "portfolio" folder
cd portfolio

# 2. Install all dependencies (only needed once, or after changing dependencies)
npm install

# 3. Start the local development server
npm run dev
```

Vite will print a local URL, usually:

```
Local:   http://localhost:5173/
```

Open that link in your browser. The site will **hot-reload automatically** — any file you save updates instantly in the browser, no restart needed.

### Other commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local dev server (use this while editing) |
| `npm run build` | Builds the production-ready site into a `dist/` folder |
| `npm run preview` | Serves the built `dist/` folder locally, so you can preview the production version |
| `npm run lint` | Checks your code for common mistakes |

---

## 2. How to Edit Your Content (No coding needed for most of it)

**99% of what you'll ever want to change lives in one file:**

```
src/data/portfolioData.js
```

Open it in any code editor (VS Code recommended). It's split into numbered, commented sections:

1. **Personal Info** — name, title, tagline, email, phone, social links, resume path, photo path
2. **About Me** — summary, journey, career objective, stats
3. **Skills** — categories and skill levels (0–100)
4. **Featured Projects** — title, description, tech stack, features, challenges, GitHub/live links
5. **Experience** — timeline items
6. **Education** — timeline items
7. **Certifications** — cards
8. **Services** — what you offer
9. **GitHub Stats** — just your GitHub username
10. **Testimonials** — quotes from people you've worked with
11. **Navigation** — the menu links
12. **EmailJS config** — contact form settings (see section 4 below)

### Example: changing your tagline

Open `src/data/portfolioData.js`, find:

```js
tagline:
  "I build real-world software and AI-powered applications — from full-stack web platforms to local LLM tools — turning ideas into products that actually ship.",
```

Replace the text between the quotes with your own sentence, save the file — the browser updates instantly if `npm run dev` is running.

### Example: adding a new project

Find the `projects` array and copy an existing project block (from `{` to `},`), paste it, then edit every field:

```js
{
  slug: 'my-new-project',       // used in the URL: /projects/my-new-project
  title: 'My New Project',
  subtitle: 'One-line description',
  description: 'A longer paragraph about what it does.',
  image: '/images/projects/my-new-project-cover.jpg',
  tech: ['React', 'Node.js'],
  features: ['Feature one', 'Feature two'],
  challenges: 'What was hard, and how you solved it.',
  github: 'https://github.com/your-username/repo',
  live: 'https://your-live-demo.com', // leave as '' if none
  featured: true, // true = shown by default, false = only shown after "View All"
},
```

### Example: adding a skill

Find `skillCategories`, locate the right category (e.g. `'frontend'`), and add:

```js
{ name: 'Next.js', level: 75, icon: SiNextdotjs },
```

If the icon isn't already imported at the top of the file, browse available icons at **https://react-icons.github.io/react-icons** (search "Simple Icons" or "Font Awesome"), then add it to the `import` list at the top of the file.

---

## 3. Adding Your Photos, CV, and Images

Put your files in the `public/` folder — anything placed there is served directly by its path.

| What | Where to put it | Path to use in `portfolioData.js` |
|---|---|---|
| Profile photo | `public/images/profile.jpg` | `/images/profile.jpg` |
| CV / Resume (PDF) | `public/resume/Zain-Zaheer-CV.pdf` | `/resume/Zain-Zaheer-CV.pdf` |
| Project screenshots | `public/images/projects/your-project.jpg` | `/images/projects/your-project.jpg` |
| Certificate images | `public/images/certs/your-cert.png` | `/images/certs/your-cert.png` |
| Testimonial avatars | `public/images/testimonials/name.jpg` | `/images/testimonials/name.jpg` |

**If an image is missing**, the site automatically shows a clean styled placeholder instead of a broken image icon — so nothing ever looks broken while you're still adding assets.

Recommended image sizes:
- Profile photo: square, at least 500×500px
- Project screenshots: 16:10 ratio, at least 1280×800px

---

## 4. Setting Up the Contact Form (EmailJS)

The contact form uses **EmailJS** so messages get sent straight to your inbox — no backend server required, and it's free for up to 200 emails/month.

### Steps

1. Create a free account at **https://www.emailjs.com**
2. Go to **Email Services** → **Add New Service** → connect your Gmail (or any provider) → copy the **Service ID**
3. Go to **Email Templates** → **Create New Template**. Use these variable names in your template body so the form data fills in correctly:
   ```
   From: {{from_name}} <{{from_email}}>
   Subject: {{subject}}
   Message: {{message}}
   ```
   Copy the **Template ID**
4. Go to **Account** → **General** → copy your **Public Key**
5. In the `portfolio` folder, copy `.env.example` to a new file named `.env`:
   ```bash
   cp .env.example .env
   ```
6. Open `.env` and paste your three values:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
   ```
7. Restart `npm run dev` so Vite picks up the new environment variables.

**Note:** `.env` is already excluded from Git (see `.gitignore`), so your keys will never be accidentally uploaded to GitHub. If you deploy to Vercel/Netlify, add the same three variables in their dashboard under **Environment Variables** (see `DEPLOYMENT.md`).

If you skip this setup entirely, the form still works — it just falls back to opening the visitor's email app with a pre-filled message instead of sending silently.

---

## 5. Project Structure

```
portfolio/
├── public/                      # Static files served as-is (images, CV, favicon)
│   ├── images/
│   │   ├── projects/             # Project screenshots
│   │   ├── certs/                # Certification images
│   │   └── testimonials/         # Testimonial avatars
│   ├── resume/                   # Your downloadable CV
│   └── favicon.svg
├── src/
│   ├── assets/                   # Images/icons imported directly into components
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, Loader, ScrollToTop
│   │   ├── sections/               # One file per homepage section (Hero, About, Skills...)
│   │   ├── ui/                    # Reusable building blocks (Button, GlassCard, Badge...)
│   │   └── projects/               # Project-specific components (ProjectCard)
│   ├── data/
│   │   └── portfolioData.js        # <-- YOUR CONTENT LIVES HERE
│   ├── pages/                     # Route-level pages (Home, ProjectDetailPage, NotFound)
│   ├── App.jsx                    # Root component, sets up routing
│   ├── main.jsx                   # Entry point, mounts the app
│   └── index.css                  # Tailwind + global styles
├── .env.example                  # Template for your EmailJS keys
├── tailwind.config.js             # Design tokens: colors, fonts, animations
├── COMPONENTS.md                  # What every component does
├── DEPLOYMENT.md                  # How to publish the site for free
└── README.md                      # You are here
```

See `COMPONENTS.md` for a description of every file and folder.

---

## 6. Design System (in case you want to change colors/fonts)

All design tokens live in `tailwind.config.js`:

- **Colors:** `void` (background), `panel` (card backgrounds), `violet` / `cyan` (primary gradient accents), `amber` (status/signal accent), `ink` (text shades)
- **Fonts:** `font-display` (Space Grotesk, for headings), `font-body` (Inter, for paragraphs), `font-mono` (JetBrains Mono, for labels/tags)

To change your accent colors site-wide, edit the `violet` and `cyan` hex values in `tailwind.config.js` — every gradient, button, and glow updates automatically.

---

## 7. Deployment

See **`DEPLOYMENT.md`** for step-by-step instructions to publish your site for free on Vercel or Netlify.

---

## 8. Tech Stack

- [React 19](https://react.dev) + [Vite](https://vitejs.dev) — UI and build tooling
- [Tailwind CSS](https://tailwindcss.com) — styling
- [Framer Motion](https://www.framer.com/motion) — animations
- [React Icons](https://react-icons.github.io/react-icons) — icon library
- [React Router](https://reactrouter.com) — client-side routing (project detail pages)
- [EmailJS](https://www.emailjs.com) — contact form email delivery

---

## 9. Credits

Built for **Zain Zaheer** — Software Engineering student at Riphah International University, Lahore.

- GitHub: [github.com/czainzaheer-png](https://github.com/czainzaheer-png)
- LinkedIn: [linkedin.com/in/zain-zaheer-ch-b4589a3b6](https://www.linkedin.com/in/zain-zaheer-ch-b4589a3b6/)
