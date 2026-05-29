---
name: video-scrub-lp-gen
description: Generate a Vite + React + TypeScript landing page from one MP4 file using the orbis-nft-hero template. Use when Codex needs to create or update a full-screen video-background LP where the user provides only an MP4 and answers questions for title, catchcopy, CTA text, and optional accent copy; the result should be GitHub-pushable and Vercel-deployable.
---

# Video Scrub LP Generator

Use this skill to turn one MP4 into a full-screen landing page with a mouse-scrub video hero.

## Inputs

Require exactly one MP4 file from the user.

Ask these questions before generating final copy:

1. Site title
2. Hero title
3. Catchcopy
4. CTA button text
5. Accent label, if useful

If the user does not answer an optional item, use a short sensible default.

## Output

Create or update a Vite + React + TypeScript project with:

- `public/video/hero.mp4`
- `src/siteConfig.ts`
- `src/App.tsx`
- `scripts/setup-lp.mjs`
- `README.md`
- `.gitignore`
- `package.json`

The project must build with:

```powershell
npm run build
```

## Workflow

1. Confirm the MP4 path exists and ends with `.mp4`.
2. Copy the MP4 to `public/video/hero.mp4`.
3. Ask the user for title, hero title, catchcopy, CTA text, and accent label.
4. Write the answers into `src/siteConfig.ts`.
5. Keep `src/App.tsx` generic. Do not hard-code campaign-specific text there.
6. Run `npm install` if dependencies are missing.
7. Run `npm run build`.
8. Confirm the project is ready for GitHub push.
9. If the user provides a repository URL, add it as `origin` and push `main`.
10. Tell the user the Vercel settings:
    - Framework Preset: Vite
    - Install Command: `npm install`
    - Build Command: `npm run build`
    - Output Directory: `dist`

## Design Rules

- Keep the first viewport as the product: a full-screen video hero.
- Use the MP4 as the visual anchor.
- Do not create a marketing explanation page before the hero.
- Keep the video non-autoplaying when using mouse scrub.
- If the video cannot load, show the animated fallback background.
- Avoid project-specific brand text in reusable files except `src/siteConfig.ts`.

## GitHub and Vercel Readiness

Before push:

- Ensure `.gitignore` excludes `node_modules/`, `dist/`, logs, and env files.
- Check MP4 size. If the MP4 is over 100MB, warn the user before normal GitHub push.
- Commit only source files and intended public assets.

For Vercel:

- The project should work as a standard Vite app.
- No environment variables are required unless a future version adds external APIs.
- Pushes to `main` should trigger automatic redeploys after Vercel import.

## Completion Checklist

- `public/video/hero.mp4` exists
- `src/siteConfig.ts` reflects the user's answers
- `npm run build` passes
- `README.md` explains beginner usage
- Git status is clean after commit, if the user asked for GitHub push
