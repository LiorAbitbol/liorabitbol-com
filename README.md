# liorabitbol.com

Personal professional website for Lior Abitbol, built with Astro and plain CSS. Focused on software engineering, Python backend services, APIs, enterprise integrations, and developer platforms.

## Site Sections

- `/`: introduction, Abitbol Labs and Linktuate, three featured projects, and professional experience summary.
- `/resume`: experience, capabilities, independent work, categorized technologies, and education.
- `/projects/ticket-desk`, `/projects/policy-mesh`, `/projects/stacklayer`: featured projects.
- `/projects/linktuate`, `/projects/terralens`: additional project pages.
- `/blog`: Engineering Notes index (the URL is intentionally unchanged).
- `/blog/beyond-crud-designing-workflow-driven-backend-services`: Beyond CRUD, dated December 2, 2026.
- `/blog/terraform-modules-are-an-operating-model`: Terraform module strategy article.

## Source Structure

- `src/layouts/BaseLayout.astro`: shared shell, metadata, navigation, footer, and global styles.
- `src/data/projects.ts`: project card metadata.
- `src/components/ProjectDetailLayout.astro`: shared project page shell/styles.
- `src/pages/projects/*.astro`: five explicit project pages with authored detail content; no dynamic route template.
- `src/pages/index.astro` and `src/pages/resume.astro`: homepage and resume content/layout.
- `src/pages/blog/`: Engineering Notes index and two articles.
- `public/favicon.svg`: custom favicon.

Project cards and page summaries should remain consistent. Ticket Desk is an experimental approval-workflow API; Policy Mesh is an experimental LLM routing gateway; StackLayer is a Kubernetes lab. Linktuate is an experimental product initiative; TerraLens is planned work.

## Development

Requires Node.js `>=22.12.0`.

Install dependencies:

```powershell
npm.cmd install
```

Start the dev server:

```powershell
$env:ASTRO_TELEMETRY_DISABLED='1'; npm.cmd run dev -- --host 127.0.0.1 --port 4321
```

Build the site:

```powershell
$env:ASTRO_TELEMETRY_DISABLED='1'; npm.cmd run build
```

Preview the production build:

```powershell
$env:ASTRO_TELEMETRY_DISABLED='1'; npm.cmd run preview
```

PowerShell may block `npm.ps1`, so `npm.cmd` is used in the examples.

## Appearance and Publishing

The approved palette uses white surfaces, a soft gray background, charcoal headings, slate body text, and muted blue accents. Color tokens live in `BaseLayout.astro`; layout and spacing were preserved during the palette change.

The production build generates ten static pages in `dist`. Cloudflare Pages builds from the GitHub source when changes reach the configured production branch (`main` per the runbook); there is no need to commit or manually upload `dist`. See the [deployment runbook](docs/deployment.md) for release and verification steps.

## Maintenance

- Run the build before considering work complete; do not edit generated `dist` output.
- Keep `.tmp/` private and ignored. It contains the authoritative Word resume and local backups, not public assets.
- Follow [AGENTS.md](AGENTS.md) for approved content and design decisions.
- See [documentation](docs/README.md) for modernization status and deployment instructions.
- Commit, push, and deployment require an explicit request; changes are currently local.
