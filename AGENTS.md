# Project Handoff Notes

Updated December 2, 2026. This is the Astro source for `liorabitbol.com`.

## Development

- Astro, plain pages and scoped CSS; no UI framework or Tailwind.
- Node.js >=22.12.0. Use `npm.cmd` in PowerShell.
- Build: `$env:ASTRO_TELEMETRY_DISABLED='1'; npm.cmd run build`
- Dev: `$env:ASTRO_TELEMETRY_DISABLED='1'; npm.cmd run dev -- --host 127.0.0.1 --port 4321`
- Always run the build before considering work complete. Generated output is in `dist`; edit source instead.

## Source Structure

- `src/layouts/BaseLayout.astro`: metadata, global styles, navigation, footer.
- `src/pages/index.astro`: hero, Independent engineering, Featured projects, Professional experience.
- `src/pages/resume.astro`: introduction/contact links, Core Capabilities, Professional Experience, Independent Software Engineering, Technologies, Education.
- `src/data/projects.ts`: project card metadata. Detail content is authored in explicit project pages; keep duplicated summaries consistent.
- `src/components/ProjectDetailLayout.astro`: shared project shell and styles; props are name, label, summary. No status pill.
- `src/pages/projects/`: ticket-desk, policy-mesh, stacklayer, linktuate, terralens `.astro` pages. There is no dynamic `[slug].astro` template.
- `src/pages/blog/`: Engineering Notes index and two explicit article pages: `terraform-modules-are-an-operating-model.astro` and `beyond-crud-designing-workflow-driven-backend-services.astro`. Preserve `/blog` URLs.
- `public/favicon.svg`: LA favicon.

## Approved Positioning and Homepage

Lead with hands-on software engineering, Python backend services, APIs, enterprise integrations, and developer platforms. Platform engineering remains a substantial specialty.

- Hero label: Principal Software Engineer.
- H1: Building backend services, APIs, and developer platforms.
- Introduction spans the section; no focus cards or focus bullets.
- Current AI work: AI-assisted development, MCP integrations, and agents. Evaluations are planned; do not claim established AI infrastructure expertise.
- Independent engineering: Abitbol Labs (`https://github.com/abitbol-labs`) and Linktuate (`https://linktuate.com`).
- Featured projects: Ticket Desk, Policy Mesh, StackLayer; three desktop columns, one on mobile. No status badges.
- Professional experience is a full-width short summary with a View resume link.
- No homepage blog teaser or bottom contact section. Engineering Notes remains in navigation; contact remains available through email links.
- Navigation: Projects, Experience, Engineering Notes, Resume, Contact. Section targets are `/#projects` and `/#experience`; Contact uses mailto, not a removed contact anchor.

## Project Content

- Ticket Desk: experimental FastAPI/PostgreSQL approval-workflow service. Repository: `https://github.com/abitbol-labs/ticket-desk`.
- Policy Mesh: experimental policy-driven gateway across local and cloud LLM providers. Routing is configurable; do not describe it as strictly local-first or imply production adoption.
- StackLayer: reproducible Kubernetes lab for application delivery, GitOps, and observability.
- Linktuate: experimental website intelligence and automated analysis initiative.
- TerraLens: planned Terraform analysis; retain its route, but it is not featured.
- Distinguish implemented capabilities, experiments, and future plans. Claims require repository/documentation evidence or explicit owner attribution.
- Project pages use `← Back to projects` and consistent section labels. Ticket Desk follows the detailed narrative format of Policy Mesh and StackLayer, including goals, problem/solution, architecture, capabilities, workflow, current state, roadmap, learnings, technology, and links.

## Resume

The private Word resume in `.tmp/` is the source of truth. The owner approved the web content revision and subsequent editorial/layout changes. Keep the document private and unchanged; do not publish it or copy its telephone number to the site. `.tmp/` also contains backups and is Git-ignored.

- Headline: Principal Software Engineer | Backend Services, APIs & Platform Engineering.
- Omit VP/AVP and Director-level IC qualifiers. Keep Platform Automation Director as the actual role title.
- Employers/titles: Freddie Mac Senior Technical Lead / Principal Engineer; Freddie Mac Platform Automation Director; CIT Group Senior Platform Automation Lead; CIT Group Senior Infrastructure Engineer; Humble Monkey Head of Engineering; Lord Abbett System Engineer.
- Preserve source-supported dates, metrics, and degree wording. Independent work is undated and separate from employment history.
- Compact full-width introduction; inline email/GitHub/LinkedIn links.
- Experience bullets span the section, with dates to the right on desktop and below titles on mobile.
- Technologies: Languages; Backend & Data; Cloud & Infrastructure; Developer Platforms & Delivery. Two-by-two grid on desktop, one column on mobile; headings above lists. Supporting libraries and a standalone Pytest row were intentionally removed.
- Education ends the resume. No bottom contact CTA; certifications remain omitted.

## Design and Collaboration

- Clean, restrained engineering-focused design; white surfaces, soft gray background, charcoal headings, slate body text, and a single muted blue accent. Palette accepted by the owner December 2, 2026; preserve layout and spacing. Roughly 8px card radii.
- No decorative global header/footer icons. Small resume contact icons are acceptable.
- Use shared `.section-kicker` for section labels; resume section headings intentionally use `.resume-section-title`.
- User prefers concise iterative edits and visual review. Make requested edits, preserve approved content, and avoid marketing fluff.
- Build before completion; report checks accurately. Commit, push, and deploy only when requested. Cloudflare Pages builds from GitHub when changes reach the configured production branch (`main` per the runbook). Commit source files, not `dist`; no manual upload is needed for this flow. Account settings have not been independently verified.

## Engineering Notes and Validation

The retained article is Terraform Modules Are an Operating Model, referencing `https://github.com/liorabitbol/terraform-modules-strategy`. Source currently says June 3, 2026. Older notes said February 10; the intended publication date remains unconfirmed. Preserve the source date pending owner clarification.

The second article, Beyond CRUD: Designing Workflow-Driven Backend Services, is dated December 2, 2026 and appears first in the index. Its owner-supplied wording, ten sections, and eleven code examples were preserved and verified against generated HTML. Code blocks scroll horizontally and are keyboard-focusable. When adding an article, update the index metadata and deployment route checklist.

Latest production build: ten pages passed and generated `dist`. The earlier nine-page version passed 60 internal links and fragment targets; that count predates the new article. Homepage and resume were visually reviewed at 400px in Edge. This was not a complete all-page, all-width, keyboard, zoom, accessibility, or production review.

See `docs/website-modernization.md` for completed work, deferred enhancements, and historical assessment; `docs/deployment.md` for the publishing runbook.
