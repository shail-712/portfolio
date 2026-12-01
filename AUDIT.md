# Portfolio Audit

**Date:** 2026-12-01 · **Branch:** `main` @ `1bcca87` · **Phase:** 1 (read-only audit. Nothing in the repo was changed except adding this file.)

> **Do this first (outside this repo):** `shail-712/outlier-services` is public, and commit `163cbda` contains `outlier-backend/.env` with a full MongoDB Atlas connection string, **including username and password**. Deleting the file in a later commit did not remove it from history. Rotate that Atlas user's password (or delete the user) now. Rewriting history is optional once the credential is dead.

> **Uncommitted work already in the tree:** 7 files have changes that you haven't committed (`.gitignore` env rules, the no-flash theme script in `index.html`, the Escape-listener cleanup in `ProjectModal`, `id`/rest-prop passthrough in `SectionReveal`, the contact fallback email in `ContactForm`, security headers in `vercel.json`, and a `package-lock.json` refresh). They look like good fixes. The audit below is based on the working tree, so it includes them. Phase 3 should commit them as their own commit(s) before anything else.

---

## 1. Stack & structure

| | |
|---|---|
| Framework | React 19 + Vite 8 (SPA), React Router 7 (`BrowserRouter`), Tailwind CSS 4 via `@tailwindcss/vite` |
| Animation | framer-motion 12 |
| Contact | `@emailjs/browser` (needs `VITE_EMAILJS_*` env vars) |
| Language | Plain JS/JSX, no TypeScript, so there's no typecheck step |
| Lint | ESLint 9 flat config (`eslint.config.js`) |
| Hosting | `vercel.json` (SPA rewrite + security headers). There is **also** a GitHub Actions workflow that deploys to Azure (see H2) |
| Node used for audit | v22.14.0 / npm 11.11.0 |

```
src/
  main.jsx            entry, imports styles/tokens.css
  App.jsx             routes: / /projects /experience /about /contact + 404; lazy-loads non-home pages
  components/         Hero, Navbar, Layout (footer), ProjectCard, ProjectModal, ContactForm,
                      SectionReveal, SkillBadge, ThemeToggle (unused)
  pages/              Home, Projects, Experience, About, Contact
  hooks/              useTheme, useEmailJS, useFormValidation, useProjectModal
  data/               personal.js, projects.js, experience.js, skills.js   <- all content lives here
  styles/tokens.css   the real stylesheet (Google Fonts import, CSS vars, Tailwind)
  index.css           unused (2 comment lines)
  assets/             hero.png, vite.svg (both unused Vite-template leftovers)
public/               favicon.svg (Vite default logo), icons.svg (unused)
root *.md             PRD, architecture, logic, qa/project/improvement reports, ui_components (planning docs)
tokens.css (root)     older copy of src/styles/tokens.css, not imported
```

**How project data is stored:** a plain JS array in [src/data/projects.js](src/data/projects.js). Schema: `{ id, title, description, techStack[], githubLink, liveLink, image, category ('Web'|'ML'|...), featured }`. `featured: true` puts a project on the Home page. Categories for the filter bar are derived from the data. There is no `tagline` field yet (relevant for Phase 2).

### Command results

| Command | Result |
|---|---|
| `npm ci` | OK. Reports **9 vulnerabilities (1 critical, 6 high, 2 moderate)**. See H5 |
| `npm run build` | **Passes**, 0 warnings. Main chunk `index-*.js` 381 kB (122 kB gzip), CSS 39 kB (7 kB gzip), per-page chunks 2 to 5 kB |
| `npm run lint` | **Fails: 6 errors, 0 warnings.** See H3 |
| typecheck | N/A (no TypeScript) |
| GitHub Actions | **The last 7 runs on `main` all failed** (2026-03-31 → 2026-04-04). See H2 |

---

## 2. DONE

- Routing for 5 pages + a 404 catch-all. Lazy-loaded pages with a Suspense loader, and scroll-to-top on route change.
- Dark/light theme with localStorage persistence, plus a no-flash inline script (uncommitted).
- Responsive navbar with a mobile hamburger menu (`aria-expanded`, labelled buttons).
- Animated hero with name, role, tagline and bio, and CTAs to Projects and Contact.
- Project cards with a category filter, an initials fallback when there's no image, keyboard activation, and a modal with an Escape handler, focus trap and auto-focus.
- Contact form with per-field validation, aria-invalid/aria-describedby, and an EmailJS send plus a mailto fallback on error.
- About page with bio, socials and grouped skills.
- Global `:focus-visible` outline, labelled inputs, `lang="en"`, and one `<h1>` per page.
- Vercel SPA rewrite and security headers (CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).
- No hardcoded secrets in source or git history. EmailJS keys come from env, and `.env` is gitignored.

## 3. LEFT (placeholders / missing)

| What | Where | Notes |
|---|---|---|
| **Fabricated experience entries** | [src/data/experience.js:2-15](src/data/experience.js#L2-L15) | "Tech Innovations Inc., 2023–Present" and "Creative Solutions Studio, 2021–2023". These are template filler and are shown live on `/experience`. I need your real roles (VFS Global internship?) |
| **Projects that don't exist / wrong facts** | [src/data/projects.js:26,38,62](src/data/projects.js#L26) | `ai-truth-weaver`, `echonote-ai`, `captcha-system` all **404 on GitHub**. Their descriptions and stacks (Neo4j, PyTorch, Redux…) aren't backed by any repo. `investment-research-assistant` lists TensorFlow and React, but the repo uses neither (it's AWS SAM + Gemini + FAISS) |
| Resume PDF | [src/data/personal.js:15](src/data/personal.js#L15) `resumeUrl: null` | Shows "Resume coming soon." on About ([About.jsx:85](src/pages/About.jsx#L85)) and Experience ([Experience.jsx:62](src/pages/Experience.jsx#L62)) |
| Profile photo | [src/components/Hero.jsx:157-160](src/components/Hero.jsx#L157-L160) | Initials "SS" placeholder with a "swap for an `<img />`" comment |
| Project images | every entry in `projects.js` has `image: null` | Initials fallback everywhere |
| Favicon | [index.html:10](index.html#L10) | Points to `/vite.svg`, which **404s** (that file is in `src/assets/`, not `public/`). `public/favicon.svg` exists but is the Vite logo |
| Bio mentions a nonexistent project | [src/data/personal.js:10](src/data/personal.js#L10) | "From voice-powered apps to AI fact-checkers": there's no fact-checker repo. Bio and role also don't mention that you're a student (KJ Somaiya, B.Tech CE '27). Your call |
| Live site URL | repo `homepageUrl` is empty | Needed for OG tags, canonical and sitemap. **[VERIFY]: what's the deployed URL?** |
| README | [README.md](README.md) | Unmodified Vite template boilerplate |
| Unused placeholder files | `src/components/ThemeToggle.jsx`, `src/index.css`, `src/assets/hero.png`, `src/assets/vite.svg`, `public/icons.svg`, root `tokens.css` | Not imported anywhere. I won't delete them without your OK |

---

## 4. ISSUES

### High

| # | File:line | Problem | Suggested fix |
|---|---|---|---|
| H1 | [src/data/experience.js:2-15](src/data/experience.js#L2-L15), [src/data/projects.js](src/data/projects.js) | Fake jobs and 3 dead/invented projects are live on the site. To a recruiter this reads as fabrication, which is worse than an empty section | Replace with real data (Phase 2 + your input). Until then, hide `/experience` rather than show filler |
| H2 | [.github/workflows/main_myexpressapp.yml](.github/workflows/main_myexpressapp.yml) | Deploys the whole repo (incl. `node_modules`) to an Azure Web App called **`myExpressApp`** on every push. This site is a static SPA set up for Vercel. Every run since 2026-03-31 has failed, so each push sends a failure email and shows a red ❌ on the repo | Replace it with a CI workflow that runs `npm ci && npm run lint && npm run build`, and leave deployment to Vercel. **Needs your OK** because it removes the Azure deploy. If you *do* use that Azure app, tell me |
| H3 | [eslint.config.js:26](eslint.config.js#L26); [Hero.jsx:1](src/components/Hero.jsx#L1), [ProjectCard.jsx:14](src/components/ProjectCard.jsx#L14), [ProjectModal.jsx:18](src/components/ProjectModal.jsx#L18), [SectionReveal.jsx:7](src/components/SectionReveal.jsx#L7) | `npm run lint` fails. 4 errors are false positives: core `no-unused-vars` in ESLint 9 doesn't see `<motion.div>` JSX usage | Add `motion` to `varsIgnorePattern` (`'^([A-Z_]|motion$)'`). No new dependency needed |
| H3b | [ProjectCard.jsx:35](src/components/ProjectCard.jsx#L35), [useEmailJS.js:1](src/hooks/useEmailJS.js#L1) | Real unused vars: the `index` prop and the `useRef` import | Remove them (`index` is also passed from Home/Projects. It can stay there harmlessly or be dropped too) |
| H4 | [index.html:10](index.html#L10) | Broken favicon (404) | Point to `/favicon.svg`. That shows the Vite logo, so a custom "SS" SVG would be better (I can make a simple one in your brand colours if you want) |
| H5 | `package-lock.json` | `npm audit`: react-router 7.13 (**prod dep**, 3 high advisories: XSS / prototype pollution / DoS). Most target SSR/framework mode, which this SPA doesn't use, but it ships to users. Also vite 8.2.1 (high, dev server), cross-spawn (critical, dev-only), and 5 more transitive dev deps | `npm audit fix`. All fixes are within semver ranges, so no `package.json` changes are needed. Re-run build + lint afterwards |
| H6 | Dark mode (the **default** theme). See list below | Brand blau `#004D98` and grana `#A50044` used as **text** on dark backgrounds give 1.95 to 2.39:1 contrast (WCAG AA needs 4.5:1, or 3:1 for large text). In light mode, gold `#EDBB00` text gives 1.66 to 1.79:1 | Add `dark:` variants that reuse colours the site **already** uses for the same job in dark mode (`dark:text-[var(--color-fcb-gold)]` or `dark:text-[var(--color-text-primary)]`, as Navbar/Home headings already do), and a light-mode variant for the gold text. No new colours. **This touches colours, so I'll only do it with your sign-off** |
| H7 | [index.html](index.html) | No Open Graph / Twitter tags. Links shared on LinkedIn or WhatsApp show no preview | Add `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `twitter:card`. `og:url`/`og:image` need the live URL (**[VERIFY]**) and an image (could be a 1200×630 card) |

**H6 locations (dark-mode failures):** eyebrow labels in grana at [Hero.jsx:78](src/components/Hero.jsx#L78), [Home.jsx:32](src/pages/Home.jsx#L32), [About.jsx:30](src/pages/About.jsx#L30), [About.jsx:101](src/pages/About.jsx#L101), [Projects.jsx:26](src/pages/Projects.jsx#L26), [Experience.jsx:19](src/pages/Experience.jsx#L19), [Contact.jsx:18](src/pages/Contact.jsx#L18); card category [ProjectCard.jsx:91](src/components/ProjectCard.jsx#L91); form errors [ContactForm.jsx:109,137,165](src/components/ContactForm.jsx#L109); blau text with no dark variant at [Contact.jsx:19](src/pages/Contact.jsx#L19) (h1), [Contact.jsx:38](src/pages/Contact.jsx#L38) (email link), [ProjectModal.jsx:127](src/components/ProjectModal.jsx#L127) (title), [ProjectModal.jsx:137](src/components/ProjectModal.jsx#L137), [ProjectModal.jsx:158](src/components/ProjectModal.jsx#L158), [App.jsx:36-37](src/App.jsx#L36-L37) (404); Experience company line [Experience.jsx:37](src/pages/Experience.jsx#L37) is fine in dark mode. **Light-mode failures:** gold initials [Hero.jsx:158](src/components/Hero.jsx#L158), footer name [Layout.jsx:55](src/components/Layout.jsx#L55).

### Medium

| # | File:line | Problem | Suggested fix |
|---|---|---|---|
| M1 | [src/hooks/useEmailJS.js:43-47](src/hooks/useEmailJS.js#L43-L47) | There's no local `.env`, and I can't see the Vercel env settings. If the `VITE_EMAILJS_*` vars aren't set in Vercel, every submission shows an error. The error branch also `console.error`s the config object | Check the Vercel project env vars, then send a test message on the live site. Drop the config from the log |
| M2 | [index.html:11](index.html#L11) | One static `<title>`/description for every route | Set `document.title` per page (a tiny `useEffect` per page or a `usePageTitle` hook, no dependency) |
| M3 | `public/` | No `robots.txt` or `sitemap.xml` | Add both (static files, 5 routes). They need the live URL |
| M4 | [ProjectCard.jsx:49-61](src/components/ProjectCard.jsx#L49-L61) | `<article role="button">` contains `<a>` links: interactive content nested inside a button. Screen readers announce it oddly, and the links sit inside the button's tab stop | Remove `role="button"` from the article and make the title (or a "Details" button) the trigger |
| M5 | [ProjectModal.jsx:80-82](src/components/ProjectModal.jsx#L80-L82), [useProjectModal.js:24-30](src/hooks/useProjectModal.js#L24-L30) | `role="dialog"` is on the backdrop, not the panel. Focus isn't returned to the card that opened the modal after it closes | Move `role`/`aria-modal`/`aria-labelledby` to `#project-modal-content`. Store `document.activeElement` on open and refocus it on close |
| M6 | [Hero.jsx:42-65](src/components/Hero.jsx#L42-L65), [tokens.css:109-136](src/styles/tokens.css#L109-L136) | Infinite SVG path, gradient-text and aura animations ignore `prefers-reduced-motion` | framer-motion `MotionConfig reducedMotion="user"` plus a CSS `@media (prefers-reduced-motion: reduce)` block that pauses the keyframe animations |
| M7 | [src/data/personal.js:9-10](src/data/personal.js#L9-L10) | Role "Full-Stack Developer & ML Engineer" with no student context, and the bio cites a project that doesn't exist | Your wording. Suggest "B.Tech CE student (KJ Somaiya '27) · full-stack & AI" or similar |
| M8 | [README.md](README.md) | Vite boilerplate. This repo is itself a portfolio piece | Short README: what it is, stack, how to run, env vars |
| M9 | [src/styles/tokens.css:3](src/styles/tokens.css#L3) | Google Fonts loaded via CSS `@import`, so the browser can't start fetching fonts until the CSS arrives (render-blocking chain) | Move it to `<link rel="preconnect">` + `<link rel="stylesheet">` in `index.html`. Same fonts, same look |

### Low

| # | File:line | Problem | Suggested fix |
|---|---|---|---|
| L1 | main chunk 381 kB / 122 kB gzip | framer-motion is the bulk of it | `LazyMotion` + `m` components can cut ~25 to 30 kB gzip. Optional |
| L2 | [Projects.jsx:34-44](src/pages/Projects.jsx#L34-L44) | `role="tablist"`/`tab` without tabpanels or arrow-key support | Use plain buttons with `aria-pressed` |
| L3 | [App.jsx:43](src/App.jsx#L43) | 404 "Go Home" is `<a href="/">`, which does a full page reload | `<Link to="/">` |
| L4 | [Hero.jsx:29](src/components/Hero.jsx#L29) | Decorative SVG not hidden from assistive tech | `aria-hidden="true"` |
| L5 | [Layout.jsx](src/components/Layout.jsx) | No "skip to content" link | Add a visually-hidden-until-focused link to `#main-content` |
| L6 | [index.html:9](index.html#L9) | `theme-color` `#0A192F` doesn't match the dark bg `#0A1128`. `data-theme="dark"` on `<html>` is unused | Align / remove |
| L7 | [vercel.json:13](vercel.json#L13) | CSP needs `'unsafe-inline'` scripts only for the theme script | Optionally swap in a `sha256-` hash of that script |
| L8 | [SkillBadge.jsx:12](src/components/SkillBadge.jsx#L12) | `aria-label="Skill: X"` overrides the visible text (redundant) | Drop the aria-label |
| L9 | repo root | 8 planning/report `.md` files, a duplicate `tokens.css`, and unused assets/components clutter the public repo | Move docs to `docs/` or delete. **Your call, I won't delete them** |
| L10 | [src/data/skills.js](src/data/skills.js) | Several listed skills (Next.js, TypeScript, PostgreSQL, Docker, Figma, PyTorch, TensorFlow…) aren't all evidenced in your public repos | Worth a pass. Recruiters do click through. (Docker, Next.js, TS, TensorFlow/Keras *are* evidenced in image-processing-cicd, outlier-services, AI-ML-Projects) |

**Responsiveness:** reviewed statically only (I didn't open a browser). Grids collapse 3→2→1, the nav switches to a hamburger below `md`, and nothing has a fixed width wider than 320 px. I found nothing that would obviously break, but this hasn't been verified on a device.

---

## 5. GitHub repos (`gh repo list shail-712`)

32 repos: 1 fork (`cs249r_book`, skipped) and 4 private (`ai-voice-summarizer`, `practice`, `2.4-QR-Code-Project`, `Simon-Game-Challenge-Starting-Files`). Rated from README, dependency files, file tree, recent commits and contributor list.

| Repo | Lang | Last push | Commits (you / total) | Rating | Notes |
|---|---|---|---|---|---|
| **research-desk** | Python | 2026-11-18 | 87 / 87 | **complete** | AI investment research assistant on AWS (Lambda, API GW, DynamoDB, S3, EventBridge, SQS, SNS) + Gemini. Quick + multi-agent Deep modes, fact-checker, Telegram watchdog. Published eval (40/40 answered, ~1% untraceable numbers), 442 tests per commit msg. Streamlit UI live, behind an access code |
| investment-research-assistant | Python | 2026-08-23 | 22 / 22 | partial (superseded) | SAM + Gemini + FAISS v1 of the above. 68 MB repo |
| **film_sphere** | Dart | 2026-11-24 | 5 / 12 | **complete** (team) | Flutter + Firebase + TMDB social movie tracker. Honors programme team project. README lists screenshots under `docs/screenshots/`, **but those files aren't in the repo**. Profile stats are placeholders (per README) |
| **outlier-services** | TypeScript | 2026-07-24 | 11 / 11 | **complete** (open items listed) | Next.js 16 + Express + MongoDB Atlas VAC service-booking tool "built for VFS operations staff". ⚠️ leaked DB credential in history (see top) |
| **image-processing-cicd** | Python | 2026-10-08 | 15 / 16 | **complete** | Flask + Pillow image API, pytest, Docker → Docker Hub → Render via GitHub Actions with post-deploy health check. **Live:** https://image-processing-service-wob4.onrender.com/health |
| **LearnWise** | Swift | 2026-11-06 | 12 / 12 | partial | SwiftUI + Gemini resource recommender with an offline catalog + Core ML fallback, ~75 unit tests. README says it was never built on a Mac yet; no screenshots |
| logic-lens | TypeScript | 2026-04-28 | **0** / 5 | complete | Expo/React Native web app: Groq LLM grades your explanation of a coding problem. **Live:** https://logic-lens-beige.vercel.app/. Commits are by `23f3000699` and `saun09`. **[VERIFY]: is one of those you?** |
| ai-voice-summarizer *(private)* | JS | 2026-04-24 | 11 / 11 | partial | README describes a FastAPI + Whisper + Gemini web app. The latest commits are a React Native "EchoNoteApp" with Redux on mock data. This is probably what the site calls "EchoNote AI" |
| Eventify | PHP | 2025-04-17 | 32 / 72 | complete-ish (team) | PHP event management site. No README |
| smart_pricing_repo | Python | 2025-10-13 | 8 / 9 | complete (team) | Product price regression (TF-IDF + tabular stacking). README is still the starter template |
| AI-ML-Projects | Jupyter | 2026-02-16 | 40 / 40 | partial (learning) | Titanic, fraud detection, house prices, MNIST MLP/CNN, cats-vs-dogs CNN. No README |
| Greenify | HTML | 2025-05-19 | – | complete (team) | Flask + MySQL eco-products site. Original repo is under a teammate |
| sentimental_analysis | Jupyter | 2025-01-29 | – | complete (small) | TextBlob/VADER review sentiment. Install section still says `your-username/your-repository` |
| urban-nexus | JS | 2025-11-28 | **0** / 1 | partial | Only commit is by `shauncode24` |
| Oceanus / Contact_Management_Application | C# | 2025-01-27 | – | complete (team) | **The same Godot ocean-literacy game (SIH 2024) in two repos.** The second repo's name is wrong |
| Dice_Game | CSS | 2025-02-01 | – | complete (trivial) | Live on GitHub Pages |
| smart_subscription_tracker, smart-subscription-manager, flutterdoc, practice | – | 2025–26 | 2–5 | abandoned | Scaffolds / template READMEs |
| forensics-case26 | Shell | 2026-10-10 | 1 | abandoned | README checklist only, all items unchecked |
| jenkins-cicd, JenkinsExp2, expt3_devops, devops-expt4 | – | 2026 | 1–2 | abandoned (lab exercises) | |
| dagger-demo, devops_expt4 | – | 2026 | 0 | empty | Empty repos |
| 2.4-QR-Code-Project, Simon-Game-Challenge-Starting-Files *(private)* | JS | 2025 | 1 | course exercises | |

## 6. Recommended projects to feature

1. **Research Desk.** Your strongest by far: a real deployed serverless multi-agent system with measured eval results, tests and ops (alarms, DLQ, budgets). This is the flagship.
2. **FilmSphere.** It's a full-featured mobile app (Flutter/Firebase, auth, real-time Firestore, social feed). It's a team project, so the description should say what *you* built. **[VERIFY your part]**
3. **Outlier Services.** A full-stack Next.js 16 + Express + MongoDB app built for a real business workflow. **Before featuring it:** rotate the leaked credential, and confirm you're allowed to show VFS-related work publicly.
4. **Image Processing CI/CD.** Small, but it's live and shows a complete test → Docker → deploy → health-check pipeline. It's good DevOps evidence.
5. **LearnWise.** A thoughtful AI app design (structured Gemini output, offline/Core ML fallback, link allow-listing, ~75 tests). Label it "in progress" until it has been built and screenshotted.
6. *(Conditional)* **LogicLens.** It has a live demo, but none of the commits are under `shail-712`. Feature it only if you confirm it's yours.

**Skip:**
- **investment-research-assistant.** Superseded by Research Desk. Mention it as "v1" inside Research Desk's description instead.
- **ai-voice-summarizer / "EchoNote AI".** The repo is private, the README doesn't match the code, and it's mostly mock data.
- **AI Truth Weaver, Captcha System** (currently on the site). No repos exist.
- **urban-nexus.** None of the commits are yours.
- **Eventify, Greenify, Oceanus.** Older team projects with no README / thin content. Could go in a small "earlier work" list if you want volume.
- **smart_pricing_repo, AI-ML-Projects, sentimental_analysis.** Learning or competition work with template READMEs. Fine to keep on GitHub, but too weak to feature.
- **All DevOps lab repos, empty repos, scaffolds and course exercises.**

---

## 7. Fix log (Phase 3)

**Run:** 2026-12-01 · Phase 2 (project content) **skipped by request**. All commits are local on `main` and have **not been pushed**.
**Final check:** `npm run lint` → 0 problems · `npm run build` → passes · `npm audit` → 0 vulnerabilities.

### Fabricated content / placeholders

| Item | Status | Notes |
|---|---|---|
| Pre-existing uncommitted changes | **Fixed** | Committed unchanged as `WIP: pre-audit changes` |
| H1: fake experience | **Fixed** | Replaced with VFS Global, Mindgate Solutions and MicroDot Softwares, from your resume. `description` may now be an array, which renders as bullets. **[VERIFY]** MicroDot: your brief said "PHP/JS", the resume says JS/Bootstrap/HTML/CSS (see the comment in `experience.js`) |
| H1: fake projects | **Fixed** | Removed `ai-truth-weaver`, `echonote-ai`, `captcha-system`. Data structure and helpers unchanged; empty lists are handled (Home hides the section, Projects shows its empty-state message) |
| `investment-research-assistant` wrong stack | **Open** | Not touched: projects are yours to edit |
| Bio fact-checker mention | **Fixed** | Removed the clause "From voice-powered apps to AI fact-checkers,". The rest of the bio is unchanged |
| M7: role / student context | **Skipped** | Your wording |
| Resume PDF, profile photo, project images | **Open** | Need your files |
| Unused placeholder files | **Open** | Not deleted (not on the approved list) |

### High

| # | Status | Notes |
|---|---|---|
| H2 | **Fixed** | Azure `main_myexpressapp.yml` deleted. New `.github/workflows/ci.yml`: Node 22, `npm ci` → `npm run lint` → `npm run build` on push to `main` and on PRs |
| H3 | **Fixed** | `varsIgnorePattern: '^(?:[A-Z_]\|motion$)'`; the rule stays on |
| H3b | **Fixed** | Removed `index` prop (and the callers that passed it) and the `useRef` import |
| H4 | **Fixed** | Link now `/favicon.svg`. **Open:** that file is still the Vite logo, so a custom favicon is a design choice for you |
| H5 | **Fixed** | `npm audit fix` (no `--force`): lockfile only, `package.json` unchanged, 0 vulnerabilities left |
| H6 | **Fixed (dark mode)** | Dark-mode variants reuse existing pairings: gold `#EDBB00` (10.4:1 on bg, 9.1:1 on surface) for eyebrow labels, category tags, form errors, the 404 label and hover states; `--color-text-primary` (≥15.5:1) for the Contact/404/modal headings, modal "Tech Stack" label, Contact email link and modal link buttons. Light mode unchanged. **Open:** light-mode gold text (Hero initials, footer name) still ~1.7:1. Not in this pass's scope (dark mode only), and fixing it changes the look |
| H7 | **Partly fixed** | Added title, description, `og:type`, `og:site_name`, `og:title`, `og:description` and `twitter:card` (`summary`)/title/description. Created `public/og-image.png` (1200×630 placeholder). **Open:** `og:url`, `og:image`, `<link rel="canonical">` (no live URL yet, by request). Once you have a URL, add `og:url`, `og:image` = `https://<domain>/og-image.png` and switch `twitter:card` to `summary_large_image` |

### Medium

| # | Status | Notes |
|---|---|---|
| M1 | **Partly fixed** | The console log no longer prints config values. **Open:** check the `VITE_EMAILJS_*` vars in Vercel and send a test message |
| M2 | **Fixed** | Per-route `document.title` set in `Layout.jsx` (404 included) |
| M3 | **Partly fixed** | `public/robots.txt` added (allow all). **Open:** `sitemap.xml` and its `Sitemap:` line need the live URL |
| M4 | **Skipped** | Fixing nested-interactive cards changes how cards are clicked (the trigger moves to the title or a "Details" button): an interaction/design change. Needs your call |
| M5 | **Fixed** | Dialog role/`aria-modal`/`aria-labelledby` moved to the panel. Focus returns to the opener on close |
| M6 | **Fixed** | `MotionConfig reducedMotion="user"`, static hero paths via `useReducedMotion`, and a CSS media query that stops the looping keyframes. No change unless the OS setting is on |
| M7 | **Skipped** | Your wording (see above) |
| M8 | **Fixed** | README: stack, scripts, env vars, where content lives, CI |
| M9 | **Fixed** | Fonts load via `<link>` + `preconnect` in `index.html`. Same fonts/weights, and the CSP already allowed both hosts |

### Low

L1–L10: **Open**, not in scope for this pass.
