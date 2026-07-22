# Deployment Guide

Your portfolio is a static site (built by Vite), so it can be hosted for free on any static host. Below are the two easiest options.

---

## Option A: Vercel (recommended, easiest)

1. Push your `portfolio` folder to a GitHub repository (see "Pushing to GitHub" below if you haven't done this yet).
2. Go to **https://vercel.com** and sign up/log in with your GitHub account.
3. Click **Add New → Project**, then select your portfolio repository.
4. Vercel auto-detects Vite — leave the defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. If you set up EmailJS, click **Environment Variables** and add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
6. Click **Deploy**. In about a minute, you'll get a live URL like `https://your-portfolio.vercel.app`.
7. **Custom domain (optional):** Project → Settings → Domains → add your domain and follow the DNS instructions.

Every time you push to GitHub after this, Vercel automatically redeploys your site.

---

## Option B: Netlify

1. Push your `portfolio` folder to a GitHub repository.
2. Go to **https://app.netlify.com** and sign up/log in with GitHub.
3. Click **Add new site → Import an existing project**, select your repository.
4. Set the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Under **Site settings → Environment variables**, add the three `VITE_EMAILJS_...` variables if you're using the contact form.
6. Click **Deploy site**.

### Important for Netlify: fixing page refresh on project pages

Because this site uses React Router, refreshing a URL like `/projects/farmfresh` directly needs a redirect rule. Create a file at `public/_redirects` with this single line:

```
/*    /index.html   200
```

This file is already served automatically from `public/` — just make sure it exists before deploying.

---

## Option C: Netlify Drop (fastest, no GitHub needed)

Good for a quick preview link to share immediately:

1. Run `npm run build` locally — this creates a `dist/` folder.
2. Go to **https://app.netlify.com/drop**.
3. Drag the `dist` folder into the browser window.
4. You'll get an instant live URL. (Note: this method doesn't auto-redeploy on future changes — re-drag `dist` each time you rebuild.)

---

## Before you deploy — checklist

- [ ] Replace `/public/images/profile.jpg` with your real photo
- [ ] Add your CV PDF at `/public/resume/Zain-Zaheer-CV.pdf`
- [ ] Add project screenshots in `/public/images/projects/`
- [ ] Double-check every link in `src/data/portfolioData.js` (GitHub repo links, live demo links)
- [ ] Set up EmailJS (see README section 4) so the contact form actually sends you emails
- [ ] Update `personalInfo.resumeUrl` if you rename your CV file
- [ ] Run `npm run build` locally once to make sure there are no errors before pushing
- [ ] Update the canonical URL and Open Graph image references in `index.html` once you have a real domain

---

## Pushing to GitHub (if you haven't already)

```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME/YOUR_REPO_NAME` with your actual GitHub repository. If the repository doesn't exist yet, create it first at **https://github.com/new** (don't initialize it with a README, since your project already has one).

---

## Custom Domain

Once you own a domain (e.g. from Namecheap, GoDaddy, or Google Domains):

- **Vercel:** Project → Settings → Domains → Add → follow the DNS records Vercel gives you (usually an `A` record or `CNAME`)
- **Netlify:** Site settings → Domain management → Add a domain → follow the DNS instructions

DNS changes can take anywhere from a few minutes to 24 hours to fully propagate.
