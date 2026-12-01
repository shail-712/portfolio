# Shail Shaji — Portfolio

Personal portfolio site: projects, experience, about and a contact form.

## Stack

- React 19 + Vite, React Router 7
- Tailwind CSS 4, Framer Motion
- EmailJS for the contact form
- Deployed on Vercel (`vercel.json` holds the SPA rewrite and security headers)

## Running locally

```bash
npm ci
cp .env.example .env   # then fill in the EmailJS values
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

| Variable | Purpose |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |

Without these, submitting the contact form shows an error with an "Email directly instead" `mailto:` link.

## Editing content

All site content lives in `src/data/`:

- `personal.js` — name, role, bio, social links, resume URL
- `projects.js` — project cards (`featured: true` shows a project on the home page)
- `experience.js` — experience timeline (newest first)
- `skills.js` — skill groups on the About page

## CI

`.github/workflows/ci.yml` runs `npm ci`, `npm run lint` and `npm run build` on pushes to `main` and on pull requests.
