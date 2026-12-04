# Niranjan Ramesh | DevOps & DevSecOps Portfolio

This virtual résumé presents Niranjan's experience, projects, and skills. Visitors can explore the toolset, switch between day and night themes, download the résumé, and send an inquiry through the contact form. The site uses Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Lucide, and React Icons.

## Install and run locally

1. Install Node.js with npm. The locked Next.js version requires Node.js 20.9.0 or newer. Check your installation with `node -v` and `npm -v`.
2. From the repository root, enter the application folder and install the versions recorded in the lockfile.

   ```sh
   cd niranjan-portfolio
   npm ci
   npm run dev
   ```

3. Open [the local portfolio](http://localhost:3000). The public pages work without credentials. Follow the email setup below to enable delivery from the contact page.

Run the remaining shell commands from the application folder, which contains `package.json`. To run a production build locally, stop the development server first.

```sh
npm run build
npm start
```

## Pages and content

Paths in this table are relative to the application folder.

| Page | Where to make changes |
| --- | --- |
| Home (`/`) | Edit the introduction in `app/page.tsx`, the infinity animation in `components/Infinity.tsx`, and the optional workflow in `components/ReleaseWorkflow.tsx`. |
| About (`/about`) | Update the biography in `app/about/page.tsx`. |
| Skills (`/skills`) | Edit tool data in `lib/data.ts` and the interactive grid in `components/SkillsGrid.tsx`. |
| Experience (`/experience`) | Update the career information in `app/experience/page.tsx` and any data it imports. |
| Projects (`/projects`) | Update project entries in `lib/data.ts` and their presentation in `app/projects/page.tsx`. |
| Certifications (`/certifications`) | Update credential details in `app/certifications/page.tsx`. |
| Résumé (`/resume`) | Replace `public/Niranjan_Ramesh_Resume.pdf`. If renaming it, update the PDF path and download filename in `app/resume/page.tsx`. |
| Contact (`/contact`) | Edit the form in `components/ContactForm.tsx` and email handling in `app/api/contact/route.ts`. |

Update navigation and social profile links in `components/Nav.tsx`, site metadata in `app/layout.tsx`, and theme styling in `app/globals.css`. To show the interactive release workflow on the homepage, set `PORTFOLIO_UI_VERSION=interactive` before starting development or building for production. The default is `classic`.

## Configure the contact API

The browser posts to the site's own `/api/contact` endpoint. The server calls Resend, delivers the inquiry to the configured inbox, and sets the visitor's address as Reply-To. The email service is the only external API that requires credentials in this checkout.

1. Sign in to Resend and create a sending API key. For an initial test using `onboarding@resend.dev`, use your Resend account email as the recipient.
2. For production, add your sending domain in Resend. In the DNS service that manages that domain, enter the records Resend supplies, then wait for Resend to mark the domain verified. Use a From address on that exact domain or verified subdomain. [Resend setup guide](https://resend.com/docs/send-with-nextjs) · [Test sender restrictions](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain)
3. Create `.env.local` alongside `package.json` from the supplied template. Run this once. Use `Copy-Item .env.example .env.local` in PowerShell or `cp .env.example .env.local` on Linux/macOS. If the file already exists, edit it in place.
4. Set all three values. Replace the examples with your actual settings.

   ```dotenv
   RESEND_API_KEY=re_replace_with_your_sending_key
   CONTACT_TO_EMAIL=your-inbox@example.com
   CONTACT_FROM_EMAIL="Niranjan Portfolio <portfolio@example.com>"
   ```

5. Restart the local server. Open `/contact`, submit a message using an email address you control, and check both the recipient inbox and the Resend email log. Reply to the delivered message to verify that replies go to the visitor. Keep the API key server-side and keep `.env.local` out of Git.

### Test and troubleshoot

To test the endpoint directly from PowerShell, start the app and run the following in a second terminal. A successful request sends one real email to `CONTACT_TO_EMAIL`.

```powershell
$body = @{
    name = 'Portfolio test'
    email = 'visitor@example.com'
    message = 'Checking the portfolio contact form.'
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri 'http://localhost:3000/api/contact' -ContentType 'application/json' -Body $body
```

| HTTP status | Meaning and next check |
| --- | --- |
| 200 | Resend accepted the request. If the inbox is empty, check delivery status in Resend and the spam folder. |
| 400 | Check the JSON fields. All three must be strings. Name and message must contain text. Maximum lengths are 100 for name, 254 for a valid email, and 5,000 for message. |
| 503 | At least one email setting is empty. Check all three in the running environment and restart or redeploy. |
| 502 | Resend returned an error. Check the server log, key permissions, sender verification, and test recipient restriction. |
| 500 | The handler encountered an exception. Check server logs and confirm the body is valid JSON. |

The form can display the generic “Unable to submit.” for API errors. Inspect the POST response in the browser's Network panel for the specific status and error.

## Deployment

**Vercel.** Import the Git repository, select the Next.js framework, and set the project's Root Directory to `niranjan-portfolio` (the folder containing `package.json`). Add the three email variables to each environment where contact delivery should work. Enter the From value as plain text, e.g. `Niranjan Portfolio <portfolio@example.com>`. Set the optional UI version before building. Deploy or redeploy after changing settings, then test the deployed contact page.

**Docker.** Build from the application folder. To run the image with contact delivery, pass the settings at container startup. The example assumes PowerShell or a POSIX shell and uses a plain sender address to avoid quoting differences between dotenv and Docker.

```sh
docker build -t niranjan-portfolio .
docker run --rm -p 3000:3000 --env-file .env.local niranjan-portfolio
```

For this command, set `CONTACT_FROM_EMAIL` in the env file to the bare verified email address without surrounding quotes. To run only the public pages, omit `--env-file .env.local`. Open [localhost:3000](http://localhost:3000). The Docker build excludes environment files and builds the default classic homepage.

**Jenkins.** Configure a Pipeline from SCM with Script Path `niranjan-portfolio/Jenkinsfile`. Configure the Jenkins NodeJS tool named `NodeJS20` with a compatible Node version. The sample uses `sh` and assumes the application is the working directory. With a repository-root checkout, wrap the install, build, and optional Docker shell steps in `dir('niranjan-portfolio') { ... }`. Use a Unix agent or adapt the shell steps to `bat` on Windows. The pipeline runs `npm ci` and `npm run build`. Set `BUILD_DOCKER=true` and provide Docker on the agent to build an image tagged with the Jenkins build number. Publishing the image and deploying it are separate steps.
