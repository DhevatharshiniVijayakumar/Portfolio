# Dhevatharshini V: portfolio

Next.js 15 site with a talking AI assistant, dark and light themes, and a Ctrl+K quick-search menu.

## Where to edit

- `lib/data.js`: all your details and links. The AI assistant answers from this file too, so it always matches the site.
- `public/photo.jpg`: your photo. `public/resume.pdf`: your resume.
- `lib/assistant.js`: the assistant's greeting, suggested questions and the rotating roles under your name.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy to Vercel (free)

```bash
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

Then at vercel.com choose Add New > Project, import the repository and click Deploy.
To update later: `git add .`, `git commit -m "Update"`, `git push`.
