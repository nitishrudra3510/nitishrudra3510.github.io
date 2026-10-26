# Nitish Kumar — Software Developer & AI/ML Engineer

A premium, responsive personal portfolio built with semantic HTML, CSS, and JavaScript. It runs without a build step and is suitable for GitHub Pages.

## Features

- Dark premium visual design with responsive layouts and subtle motion.
- Software Development and AI/ML project filtering.
- Keyboard-accessible quick-jump palette (Ctrl/⌘ + K).
- Interactive project case-study dialogs with engineering context, focus areas, and repository links.
- Copy-email and contact-detail interactions with graceful fallback.
- Premium contact dashboard with phone, email, profile links, and a mailto-based contact form.
- SmartSupport AI project card with a CSS-built product preview and a repository-linked case study.
- Dedicated Software Developer and AI/ML resume downloads.
- Reading progress indicator, section-aware navigation, and back-to-top control.
- Reduced-motion support, focus states, and mobile navigation.
- Software Developer and AI/ML resume PDFs.
- GitHub Pages GitHub Actions workflow at `.github/workflows/pages.yml`.

## Run locally

Open `index.html`, or run a local server from the project root:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create `nitishrudra3510.github.io` in your GitHub account.
2. Upload the **contents** of this folder to the repository root and push to `main`.
3. Open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
4. The workflow deploys on every push to `main`; check the Actions tab for status.
5. After successful deployment, the site should be available at `https://nitishrudra3510.github.io/`.

If you use a repository with a different name, the URL will include that repository name. This static site uses relative asset paths.

## Personal details and accuracy checks

- Check work dates, titles, skills, and achievements against your final resume before publishing.
- Project summaries are based on resume descriptions; verify repository contents and current functionality before making strong claims.
- The Multi-Agent Fraud Detection card currently links to the GitHub profile because its direct repository URL has not been confirmed. Replace it with the exact repository URL when available.
- No generic LeetCode link is shown because a verified personal profile URL was not available.
- Contact phone is `+91 6202455919`; email is `nitishyadav4006@gmail.com`; LinkedIn is `https://www.linkedin.com/in/nitish-rudra/`.
- Replace the resume PDFs in `assets/` when updating your CV, keeping the existing filenames or updating the corresponding links in `index.html`.

## Project case studies

Project cards open case-study dialogs with problem framing, engineering focus, implementation notes, and evidence/next steps. These summaries are based on resume descriptions; verify the exact implementation in each repository before making claims about production readiness or measured results. The fraud-detection card intentionally links to the GitHub profile until its exact repository URL is confirmed.

## Structure

- `index.html` — page structure and project content
- `style.css` — design system, responsive styling, animations
- `script.js` — navigation, filters, reveal effects, quick-jump palette
- `assets/` — resume PDFs and favicon
- `.github/workflows/pages.yml` — automated GitHub Pages deployment

## SmartSupport AI accuracy note

The public README for [SmartSupport AI](https://github.com/nitishrudra3510/smartsupport-ai) describes ticket management, role-based access, LLM-assisted classification/summaries/replies, RAG knowledge retrieval, and developer assistance. It lists React, Vite, TypeScript, FastAPI, PostgreSQL/pgvector, LLM/RAG, Docker, GitHub Actions, and Coolify. The repository says the project is under development; Redis, rate limiting, and production deployment are not claimed in this portfolio because they are not confirmed in that README.
