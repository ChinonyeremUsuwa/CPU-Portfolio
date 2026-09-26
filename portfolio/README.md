# Portfolio — Chinonyerem Precious Usuwa

Built with React + Vite + Framer Motion. Deploys free on Vercel.

## Run locally / on Replit
```
npm install
npm run dev
```

## Lab photo

The hero section uses `src/assets/lab-photo.jpg` as its background image, with a dark
gradient overlay to keep the text readable.

## Add certification PDFs / docs
Drop files into `public/certs/`, then reference them in
`src/components/Certifications.jsx` as `file: '/certs/yourfile.pdf'`.

## Deploy to Vercel (free)
1. Push this project to a GitHub repo.
2. Go to vercel.com, sign in with GitHub, "Add New Project," pick the repo.
3. Vercel auto-detects Vite — build command `npm run build`, output `dist`. Click Deploy.
4. You get a live public link like `yourproject.vercel.app`.
