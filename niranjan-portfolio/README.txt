Copy the five replacement files into the matching paths in your repository. Do not overwrite .env.local with .env.example.
Use a dedicated development Redis database and its read/write REST token. Set PORTFOLIO_CONTROL_MODE=admin in .env.local. Preserve auth and contact credentials.
A missing portfolio_features key uses existing defaults until the first successful publish. Existing Global Config values are not automatically migrated.
Run npm install, npx tsc --noEmit, npm run dev. Sign in, toggle a workflow, publish, reload the admin and homepage. Run npm run build before committing. Keep production Redis separate.
The full application and live Redis were not available for integration testing.
