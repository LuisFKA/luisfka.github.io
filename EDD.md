# Portfolio Execution Design Document

## Current state

The landing page and résumé preview are implemented on `master`. The local Astro build generated `/` and `/resume/`. The résumé page includes an embedded PDF, a direct **Open PDF** link, and a **Download PDF** action.

## Next milestone — GitHub Pages deployment

**Status** Planned.

1. Set `site` to `https://luisfka.github.io` in `astro.config.mjs`. Use Astro’s default root base path because `LuisFKA/luisfka.github.io` is a GitHub Pages user site.
2. Add a workflow under `.github/workflows/` that installs from the npm lockfile, builds Astro with a Node version compatible with `package.json`, and deploys the static output on pushes to `master`.
3. Run `npm run build` locally and commit the configuration and workflow together.
4. In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Push the deployment commit and check the workflow run.

Deployment is complete when the workflow succeeds and the live homepage, résumé preview, and PDF open and download links work. Check the résumé preview on desktop and mobile.

## Resume work on another machine

Open the latest checkout of `LuisFKA/luisfka.github.io` in Codex. Read `AGENTS.md` and `PROJECT_CONTEXT.md`, check the branch status, and use this document to pick up the next milestone.
