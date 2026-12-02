# Deployment Runbook

This site is deployed through Cloudflare Pages from the GitHub repository. Cloudflare generates `dist` from committed source; the local `dist` folder is for build verification/preview and does not need to be uploaded or committed. A push to the production branch triggers Cloudflare to build and publish the site.

## Normal Publish Flow

Only commit, push, or deploy when explicitly requested. A push to `main` may immediately publish the site; review the final diff first. The settings below are documented expectations, not verified account state.

Before publishing, build and preview locally, check all routes and mobile layouts, and review the owner-approved content. Keep `.tmp/`, private resumes, backups, and generated `dist/` out of the commit. Stage only reviewed files by name.

From the repository root, after authorization:

```powershell
$env:ASTRO_TELEMETRY_DISABLED='1'; npm.cmd run build
git status
git diff
git ls-files --others --exclude-standard
# Replace these example paths with the exact reviewed files for this release.
git add -- src/pages/index.astro src/pages/resume.astro
git diff --cached --check
git diff --cached
git commit -m "Modernize portfolio and resume, refresh styling, and add Engineering Notes article"
git push
```

Include newly created source files such as the Ticket Desk page and Beyond CRUD article in the reviewed staging list; the two-file command above is only an example.

Cloudflare Pages automatically deploys after the pushed commit lands on the production branch. Check the deployment result in Cloudflare before treating publication as complete.

## Cloudflare Build Settings

These settings should already be configured in Cloudflare Pages:

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root
- Production branch: `main`
- Environment variable: `NODE_VERSION=22.12.0`

Cloudflare builds on Linux, so the Cloudflare build command uses `npm run build`. Local PowerShell examples use `npm.cmd` because PowerShell may block `npm.ps1`.

## Post-Deploy Checks

After Cloudflare finishes deploying, verify:

- `https://liorabitbol.com/`
- `https://liorabitbol.com/resume`
- `https://liorabitbol.com/blog`
- `https://liorabitbol.com/blog/terraform-modules-are-an-operating-model`
- `https://liorabitbol.com/blog/beyond-crud-designing-workflow-driven-backend-services`
- `https://liorabitbol.com/projects/ticket-desk`
- `https://liorabitbol.com/projects/linktuate`
- `https://liorabitbol.com/projects/terralens`
- `https://liorabitbol.com/projects/policy-mesh`
- `https://liorabitbol.com/projects/stacklayer`

Also check homepage Projects/Experience anchors, project back links, favicon, GitHub, LinkedIn, Abitbol Labs, Linktuate, and email links. Compare the production homepage and resume against the reviewed local version in an ordinary browser; verify desktop/mobile layout and page titles/descriptions.

## Rollback

If a deployment breaks the site:

1. Open the Cloudflare Pages project.
2. Go to **Deployments**.
3. Select the previous working deployment.
4. Roll back or promote the previous deployment.

Then fix the issue locally, run the build, commit, and push again.
