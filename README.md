# Navyasri Kamble — Portfolio (MERN + TypeScript)

A single-page portfolio site rebuilt from scratch with React, TypeScript, Tailwind CSS, and
Framer Motion on the frontend, and a real Express + MongoDB backend powering the contact form.

## Structure

```
portfolio/
├── client/   React + TypeScript + Vite + Tailwind v4 + Framer Motion
└── server/   Express + TypeScript + Mongoose + Nodemailer (optional email)
```

## Getting started

### 1. Backend

```bash
cd server
cp .env.example .env
# fill in MONGO_URI at minimum — get a free cluster at https://www.mongodb.com/cloud/atlas
npm install
npm run dev        # starts on http://localhost:5000
```

`RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `.env` are optional — leave them out and the contact form
still saves messages to MongoDB, it just won't email you a notification. `RESEND_FROM_EMAIL`
defaults to `Portfolio Contact <onboarding@resend.dev>` if omitted.

### 2. Frontend

```bash
cd client
npm install
npm run dev         # starts on http://localhost:5173
```

`client/.env` already points `VITE_API_URL` at `http://localhost:5000` for local dev.

## Editing content

Everything on the page — bio, experience, projects, skills, achievements, links — comes from
one file: `client/src/data/portfolio.ts`. Update that file and the whole site updates; you
never need to touch component code for a content change.

**Still needed:** the Clean Code project entry in `portfolio.ts` doesn't have `live`/`github`
links yet — add them once available.

## Deployment

- **Frontend → Vercel:** import the repo, set root directory to `client`, add an env var
  `VITE_API_URL` pointing at your deployed Render backend URL.
- **Backend → Render:** new Web Service, root directory `server`, build command `npm run build`,
  start command `npm start`. Add the same env vars from `server/.env.example` in Render's
  dashboard (use your real Atlas URI). Set `CLIENT_URL` to your Vercel domain so CORS allows it.

## Tech stack

- **Client:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, react-icons
- **Server:** Express, TypeScript, Mongoose, MongoDB Atlas, Nodemailer
- **Fonts:** Bricolage Grotesque (display), Plus Jakarta Sans (body), JetBrains Mono (accents)
