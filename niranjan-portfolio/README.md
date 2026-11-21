# Niranjan Ramesh — DevOps / DevSecOps Portfolio

A complete, editable multi-page portfolio starter based on the requested neon dark-theme visual concept.

## Technology
Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS 3, Framer Motion, Lucide icons, optional Resend email, Docker and Jenkins.

## Requirements
Node.js 20 LTS or later and npm.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production
```bash
npm run build
npm run start
```

## Docker
```bash
docker build -t niranjan-portfolio .
docker run --rm -p 3000:3000 niranjan-portfolio
```

## Pages
`/` Home, `/about`, `/skills`, `/experience`, `/projects`, `/certifications`, `/resume`, `/contact`.

## Customize
- Edit `lib/data.ts` for skills, projects and highlights.
- Edit `app/page.tsx` for the homepage hero and `app/about/page.tsx` for your bio.
- Update the placeholder LinkedIn/GitHub URLs in `components/Nav.tsx`.
- Put your own resume at `public/resume.pdf` (not supplied).
- Add your verified employer details, dates, certification names and project metrics.
- Logos are stylized icons/symbols rather than official vendor SVG assets. Replace with licensed vendor SVGs if you want exact logos.

## Contact form
Contact API route is implemented using Resend. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and an approved `CONTACT_FROM_EMAIL`. Verify your sender domain with Resend for production. Without configuration, the form returns a helpful 503 response rather than pretending to send an email. Add CAPTCHA, rate limiting and abuse protection before publishing publicly.

## Jenkins
A sample `Jenkinsfile` runs npm install and build, with optional Docker build. Configure the `NodeJS20` tool in Jenkins. Run `npm install` once and commit the generated `package-lock.json` before using Jenkins `npm ci`.

## Deployment
Push to GitHub/GitLab and import into Vercel, or use Docker on your own Linux server. Never commit `.env.local`.

## Notes
The page is responsive and has interactive navigation, filtering and skill details. The infinity diagram is an SVG illustration. Content is intentionally editable; no certifications, personal email, social profiles or quantified deployment claims were invented.
