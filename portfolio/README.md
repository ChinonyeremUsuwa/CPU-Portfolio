# Portfolio — Chinonyerem Precious Usuwa

Built with React + Vite + Framer Motion. Deploys free on Vercel.

## Run locally / on Replit
```
npm install
npm run dev
```

## Add your lab photo
1. Put your image at `src/assets/lab-photo.jpg`
2. Open `src/components/About.jsx`
3. Add near the top: `import labPhoto from '../assets/lab-photo.jpg';`
4. Replace the `background:` line in the section style with:
```
background: `linear-gradient(180deg, rgba(8,25,24,0.35) 0%, rgba(8,25,24,0.75) 65%, var(--navy-deep) 100%), url(${labPhoto})`,
backgroundSize: 'cover',
backgroundPosition: 'center',
```
5. Delete the "[ lab photo placeholder ]" div in the same file.

## Add certification PDFs / docs
Drop files into `public/certs/`, then reference them in
`src/components/Certifications.jsx` as `file: '/certs/yourfile.pdf'`.

## Deploy to Vercel (free)
1. Push this project to a GitHub repo.
2. Go to vercel.com, sign in with GitHub, "Add New Project," pick the repo.
3. Vercel auto-detects Vite — build command `npm run build`, output `dist`. Click Deploy.
4. You get a live public link like `yourproject.vercel.app`.
