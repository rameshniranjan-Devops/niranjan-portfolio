# Niranjan Ramesh | DevOps & DevSecOps Portfolio

This portfolio is Niranjan's online résumé. Visitors can explore his experience, skills, projects and certifications, view release workflows, download his résumé, and send an inquiry. The admin dashboard controls which features visitors see.

## Install and run

Install Node.js 20.9 or later with npm. From the repository root, run the following in PowerShell.

```powershell
cd niranjan-portfolio
npm ci
Copy-Item .env.example .env.local
npm run dev
```

On Linux or macOS, use `cp .env.example .env.local` for the copy step. Create the file once and preserve existing settings on subsequent runs. Open [localhost:3000](http://localhost:3000). Run all further commands from this application directory, alongside `package.json`.

The example starts in `PORTFOLIO_CONTROL_MODE=env`. This lets you explore the public pages using defaults without configuring Google or Redis. Set `PORTFOLIO_UI_VERSION=interactive` to enable the release workflow by default. Restart the development server after editing environment variables.

## Pages and customization

| Area | Routes and source |
| --- | --- |
| Introduction and biography | Edit `app/page.tsx` and `app/about/page.tsx` for `/` and `/about`. |
| Professional profile | Public routes include `/skills`, `/experience`, `/projects`, and `/certifications`. Edit the corresponding folders under `app/` and shared content in `lib/data.ts`. |
| Navigation and appearance | Update social links in `components/Nav.tsx`, styling in `app/globals.css`, and the animated infinity illustration in `components/Infinity.tsx`. |
| Workflows | Edit workflow content in `config/workflows.ts` and default feature settings in `config/features.ts`. |
| Résumé | `/resume` serves the PDF through `/api/resume`. Replace `Private/Niranjan_Ramesh_Resume.pdf`, preserving the capital P for Linux deployments. The serverless tracing rule is already in `next.config.mjs`. |
| Contact | `/contact` displays the form and provides a LinkedIn fallback. Email delivery uses the server-side contact API. |
| Administration | Sign in at `/admin/login`, then use `/admin` to publish feature settings. |

The application uses Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Lucide, and React Icons.

## Configure APIs and services

Keep credentials in the application's ignored `.env.local` for development and in the hosting environment for deployment. The example file includes Google, Auth.js, and Redis settings. Add the three Resend variables yourself to enable email.

### Google sign-in for the administrator

1. In Google Cloud, configure the OAuth consent screen and create an OAuth client of type **Web application**. If the app is in external testing mode, add the administrator as a test user.
2. Register the exact authorized redirect URI `http://localhost:3000/api/auth/callback/google`. For a deployment, also register `https://YOUR-DOMAIN/api/auth/callback/google` using the actual hostname.
3. Set `AUTH_GOOGLE_ID` to the client ID, `AUTH_GOOGLE_SECRET` to the client secret, and `ADMIN_EMAIL` to the verified Google email allowed to administer this portfolio.
4. Generate a secret with the command below and store its output as `AUTH_SECRET`. Keep a stable value for each deployment environment.
5. Restart the app, open `/admin/login`, and sign in with the configured Google account.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

### Upstash Redis for dashboard publishing

Create an Upstash Redis database. Copy its REST URL to `UPSTASH_REDIS_REST_URL` and its read/write REST token to `UPSTASH_REDIS_REST_TOKEN`. Set `PORTFOLIO_CONTROL_MODE=admin` and restart. A new database starts with application defaults. Publishing from the dashboard writes the settings to the Redis key `portfolio_features`. Use separate databases if preview and production should have independent settings.

Publish a change, then refresh an already-open public page to see it. Disabling the theme toggle forces Day mode while retaining the saved preference. If a Redis read fails in admin mode, the résumé and contact endpoints return HTTP 503 and other features use defaults.

### Resend for contact email

1. Create a sending API key in Resend. For production, add your sender domain, publish Resend's DNS records with your DNS provider, and wait for verification.
2. Add the following entries to `.env.local`. Use a sender on the verified domain and the inbox where you want to receive inquiries. For a first test using `onboarding@resend.dev`, use your Resend account email as the recipient.

   ```dotenv
   RESEND_API_KEY=your-sending-api-key
   CONTACT_FROM_EMAIL=portfolio@example.com
   CONTACT_TO_EMAIL=your-inbox@example.com
   ```

3. Restart the app, enable the contact form if using admin controls, and submit a message at `/contact`. Check the recipient inbox and Resend delivery log. Replies go to the visitor's submitted address.

## API verification

| Endpoint | Expected behavior |
| --- | --- |
| `POST /api/contact` | Send JSON with string fields `name`, `email`, and `message`. A successful submission sends email. Invalid field values return 400, disabled or unconfigured delivery returns 503, and a rejection from Resend returns 502. |
| `GET /api/resume` | Streams the PDF inline. Add `?download=1` for an attachment. A disabled download returns 503 and a missing file returns 404 when enabled. |
| `GET /api/admin/status` | Reports whether the current session is an administrator. |
| `GET /api/admin/features` | Returns the current feature settings and control mode for a signed-in administrator. |
| `PATCH /api/admin/features` | The dashboard sends a same-origin JSON request with the complete settings. Publishing requires an admin session, admin control mode, and writable Redis storage. |

After disabling résumé or contact access, test the corresponding API directly and confirm 503. The old public URL `/Niranjan_Ramesh_Resume.pdf` should return 404. Previously downloaded copies remain accessible to their owners.

## Build and deployment

**Local production check.** Stop the development server and run:

```sh
npx tsc --noEmit
npm run build
npm start
```

**Vercel.** Import the repository, select Next.js, and set the Root Directory to `niranjan-portfolio`. Configure the environment variables above for each deployment environment, register its Google callback hostname, and redeploy after setting changes. Verify sign-in, dashboard publishing, résumé download, and email delivery on the deployed host.

**Docker.** Run from the application directory. The environment file supplies runtime credentials.

```sh
docker build -t niranjan-portfolio .
docker run --rm -p 3000:3000 --env-file .env.local niranjan-portfolio
```

**Jenkins.** Set the pipeline script path to `niranjan-portfolio/Jenkinsfile` and configure the NodeJS tool named `NodeJS20`. The sample runs `npm ci` and `npm run build` using a Unix shell. For a repository-root checkout, run those steps and the Docker step within `dir('niranjan-portfolio')`. Windows agents need equivalent `bat` steps. Set `BUILD_DOCKER=true` to build the optional Docker image on a Docker-capable agent.
