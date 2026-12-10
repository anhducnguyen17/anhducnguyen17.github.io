# Portfolio: guide for future sessions

Personal portfolio of Nguyen Anh Duc (Data Science student, AI/ML). React 19 + Vite 7, plain CSS, no router library, no TypeScript. Deployed to GitHub Pages at **`https://anhducnguyen17.github.io/`** (free GitHub organization `anhducnguyen17`, repo `anhducnguyen17.github.io`) by `.github/workflows/deploy.yml` on every push to `main`. The old Vercel site (`anhduc.vercel.app`) may still exist.

```
npm run dev      # local preview at http://localhost:5173/
npm run build    # must pass before you report work as done
npm run lint     # 10 pre-existing errors in PictureStack.jsx, SplitText.jsx, dot-pattern.jsx are known; add no new ones
```

## How updates go live (publishing rule)

Edit the site in this folder, then publish. The public repo `anhducnguyen17/anhducnguyen17.github.io` auto-deploys to `https://anhducnguyen17.github.io/` about a minute after each push. There are no other steps.

1. `npm run build` must pass.
2. `bash scripts/publish-site.sh "<what changed>"`: this is **the only way** to push to the public repo.
3. Confirm the deploy finished (`"conclusion": "success"`) at `https://api.github.com/repos/anhducnguyen17/anhducnguyen17.github.io/actions/runs?per_page=1`, then spot-check the live page.

- When the owner says "publish the site" (or similar), do steps 1–3.
- **Never `git push` the local repo to the public repo** (no `git remote add` + push, no force-push). The local history (remote `origin` = private `AnhDuc174/portfolio`) contains the owner's CV PDF, and `test.tex` / `cv_text.txt` include a phone number. The script pushes only a snapshot of the current website files and always excludes `test.tex`, `cv_text.txt`, `TODO.md`, `STORIES.md` and every `*.pdf`. If new private files appear, add them to `EXCLUDE_REGEX` in the script first.
- Don't push to the old private repo / Vercel unless the owner asks.

## Source of truth and working files

| File | Role |
|---|---|
| `test.tex` | The owner's CV. Source for facts, dates, links and metrics. **Never edit without the owner's explicit OK.** |
| `TODO.md` | Requirements list. When the owner says "add it to TODO first", record the request there before building anything. |
| `STORIES.md` | Drafts of every detail-page story plus visual specs. Draft here first, get the owner's approval, then copy into `src/data/`. |
| `src/data/workExperience.js` | Content of the Work Experience pages (one entry per company). |
| `src/data/publications.js` | Content of the Publication pages and the main-page Publications list (one entry per paper). |
| `cv_text.txt`, `IMPLEMENTATION_PLAN.md` | Outdated history; don't use as sources. |

## Site structure

- **Main page** (`/`): Hero/About → Research Experience → Work Experience → Education → Skills → Projects → Publications. It follows the section order of `test.tex`, rewritten in portfolio tone.
- **`/work-experience`**: a list only: one full-width row per company (logo, name, role, date, one-line summary, →). Companies listed here are only those in the CV's *Work Experience* section (industry), **not** the research labs (CEI, CMIT stay on the main page only).
- **`/work-experience/<id>`**: that company's detail page: "← All companies" back link, header, then one story card per item in `stories[]`.
- **`/publications`**: a list only: one row per paper showing the **full original paper title**, venue, role + status badges.
- **`/publications/<id>`**: that paper's detail page with a "← All publications" back link.
- Unknown ids fall back to the list. Main-page entries link straight to detail pages ("Read the full story →" / "Read the story →").
- **Top nav (`PillNav`)**: exactly three items: Home, Work Experience, Publication. No logo, no in-page jump links. **Bottom dock (`DockNav`)**: Home, LinkedIn, GitHub, Kaggle, Email.
- **Keep the two detail areas compact**: the owner found large text overwhelming. Body text ≈ 0.88rem, story titles ≈ 1.1–1.3rem, page heading ≈ 1.6–2.1rem, content column max 900px (styles under `.app--detail` / `.story-*` / `.detail-*` in `src/index.css`). Don't scale these back up.
- **Routing** uses clean paths (History API) in `src/hooks/useRoute.js`; `App.jsx` intercepts clicks on internal `<a href="/...">` links so they don't reload the page. Old `#/...` links are rewritten on load. Because GitHub Pages only serves files that exist, the `prerender-routes` plugin in `vite.config.js` writes `dist/<route>/index.html` (with its own `<title>`) for every company and paper in `src/data/`, plus `dist/404.html`, so new entries get their own URL automatically. Keep internal links as plain root-relative paths (`/publications/<id>`); the site lives at the domain root, so no Vite `base` is needed.
- Key code: `src/hooks/useRoute.js`, `src/App.jsx`, `src/pages/*Page.jsx`, `src/components/story/StoryBlocks.jsx` (renders content blocks), `src/components/visuals/` (animations).

## Content rules (most important)

1. **Portfolio ≠ CV.** The site speaks to *all* visitors, not just technical interviewers. Keep dense metrics (R², CER, C-index, parameter deltas…) and heavy jargon in the CV. Say what the work is and why it matters in plain language. Example: CV "Augmented 3D neural operators with a stratified k-NN boundary module…" → portfolio "I research a new way to help AI predict how air moves through a room…".
2. **Detail pages tell stories** that hold a general reader's interest, not bullet lists.
   - **Company stories:** hook (a concrete moment anyone can picture) → why it mattered → what I did → result → (takeaway). One story per project at the company.
   - **Paper stories:** written as if explaining to a friend with no background, always in three parts: **Why** (motivation/question) → **How** (method, using analogies) → **What we found** (results as 1–2 memorable takeaways), plus a closing **Takeaway** callout.
3. **Numbers:** a few memorable ones are fine (e.g. "93 out of 100", a before → after pair the owner asked for). The owner may explicitly ask for specific metrics; include those.
4. **Never invent facts.** Every detail must come from the owner, the CV, the paper, or a public page (e.g. a Hugging Face model card). If something isn't stated (e.g. "v1.3.1 *couldn't* fix X"), phrase it to match what the source actually supports. Ask instead of guessing.
5. **Credit honestly:** use "we" for team or co-authored work; "I" only for the owner's own part. Show role badges (First author / Co-first author / Co-author).
6. **English** for all text and labels; Vietnamese examples get a short English gloss.
7. **Removed on purpose; never reintroduce:** the ProtonX synthetic TTS corpus / "built the training data from scratch" work.
8. Mock content inside visuals (social posts, documents, recipes) must be generic placeholders, never real people's posts. Illustrative visuals carry a small "Illustration" note.

## How to add a new company

1. Collect the facts from the owner (and the CV). Draft each project as a story in `STORIES.md` with visual ideas; get approval.
2. Add an object to `workExperiences` in `src/data/workExperience.js`: `id` (url slug), `name`, `role`, `date`, `logo` (import from `src/assets/`), `link`, `summary` (one plain sentence), `stories: [{ id, title, badge?, blocks }]`. Newest company first.
3. Add the company to the main-page `workExperiences` array in `src/components/Experience.jsx` with the same `id` (that drives the "Read the full story" link), using short plain-language bullets.
4. Build any new visuals (see below) and reference them with `{ type: 'visual', name: '<key>' }` blocks.

## How to add a new publication

1. Read the paper (the owner can give a PDF path). Draft Why / How / What we found in `STORIES.md`; get approval.
2. Add an object to `publications` in `src/data/publications.js`: `id`, `shortTitle`, `title` (exact original title), `authors` (the owner's name is auto-underlined if written "Nguyen A. Duc" or "Anh Duc Nguyen"; extend `src/components/story/Authors.jsx` for other spellings), `role`, `venue`, `status` (Published / Accepted / Under review), `link` (DOI or venue page; `''` hides it), optional `code`, `blocks`.
3. Paper figures: render the page and crop, then save to `src/assets/publications/<paper>-figN-<what>.png`:
   - `pdftoppm -r 250 -f <page> -l <page> -png paper.pdf out` (MiKTeX `pdftoppm` is on PATH)
   - crop with Pillow: `~/miniconda3/envs/label/python.exe` has PIL (and pypdfium2)
   - Use `{ type: 'image', src, alt, caption, size: 'narrow' }`; `narrow` is for charts/plots so they don't render huge. Captions explain the figure in plain words and cite "(Fig. N from the paper)".
4. **Papers under double-blind review** (e.g. LGO / ICLR 2027): no figures from the submission, keep the text high-level, and remind the owner to confirm with co-authors before publishing.

## Content block types (`StoryBlocks.jsx`)

`hook` (large opening line) · `heading` · `paragraph` · `list` · `callout` (highlighted takeaway/milestone) · `stats` (`items: [{ label, before, after }]`) · `image` (`src, alt, caption, link?, size?`) · `visual` (`name` → registry) · `video` (self-hosted `src, poster?` or YouTube `youtubeId, start?, end?`; plus `title, caption?, link?`).

**Video clips:** YouTube embeds only work if the uploader allows embedding. VTV broadcast content is blocked off YouTube, so the ProtonX VTV1 clip is self-hosted in `src/assets/videos/`. To cut a clip: install `yt-dlp` in a throwaway venv in the scratchpad, download with yt-dlp's own downloader (720p mp4 + m4a), then cut locally with ffmpeg (`~/miniconda3/envs/trustcall-ffmpeg/Library/bin/ffmpeg.exe`, H.264 CRF ~24, 720p, AAC 128k, `-movflags +faststart`). Use scene detection (`select='gt(scene,0.25)'`) to start and end on shot boundaries, and extract a poster frame. Don't use yt-dlp `--download-sections` here (ffmpeg's TLS check fails on this network), and never disable TLS verification. Always credit the source in the caption (e.g. "Source: VTV1 … © VTV / ProtonX") and link to the full video. Text fields support inline `**bold**` and `*italic*` (parsed safely, no HTML).

## Visual / animation rules

Every visual explains one idea to a non-technical visitor. Existing ones (`speech-pipeline`, `text-correction`, `model-size-speed`, `document-layout`, `recipe-machine`, `recipe-card-model`, `fair-test`, `zno-scoreboard`, `evidence-vs-fingerprint`, `comment-swap`, `silent-category`, `room-vents`, `local-view`, `jet-sharpness`) are the style references.

- One component per file in `src/components/visuals/`, registered in `src/components/visuals/index.js` under a kebab-case key. Unknown keys fall back to `VisualPlaceholder`.
- Wrap in `VisualCard` (title + one-line plain-English description + status line) and drive time with `useVisualPlayback()` (`elapsed`, `inView`, `reducedMotion`, `seek`, `replay`).
- Animate with `motion` (`import { motion } from 'motion/react'`) or CSS. Typical pattern: a looped, phased timeline derived from `elapsed`.
- **Playback pauses only when the card is scrolled out of view.** Never pause on hover or focus, and don't give the card wrapper a `tabIndex`; that made animations look frozen/random to the owner.
- Only looping decorative animations may pause off-screen; **entrance animations must always complete** (otherwise content can freeze invisible).
- Loop smoothly: ease in, hold the finished state ~3 s, fade out, restart. No hard remounts (`key` changes) to reset.
- `prefers-reduced-motion` → render a static, complete, fully annotated final state.
- Controls are real `<button>`s with `aria-label`s (e.g. Before/After, Prev/Next, phase buttons that `seek`). Manual control takes over from autoplay; offer "Auto-play ↻" to resume.
- Visual language: white/very light cards, Inter, navy `#1a1a2e` accents, CSS variables from `src/index.css`; green ✓ = good/after, red ✗ = wrong/before. Brand logos are not used inside visuals; use plain text labels.
- Show only numbers from the sources; illustrative-only visuals get an "Illustration (not a result from the paper)" style note.
- Must fit a **375 px** wide screen with no horizontal page overflow (stack pipelines vertically under ~640 px).

## Verification checklist (do this yourself before reporting)

1. `npm run build` passes; `npx eslint src` shows no errors beyond the 3 known legacy files.
2. Serve the build: `npx vite preview --port 4173`.
3. Static layout: `msedge --headless=new --window-size=1400,<h> --virtual-time-budget=6000 --screenshot=<png> "http://localhost:4173/publications/<id>"`. Add `--force-prefers-reduced-motion` to see every visual's final state.
4. **Animations:** headless virtual-time screenshots freeze compositor animations (CSS keyframes, Motion opacity/transform), so frames look blank or stuck. Check motion in real time with `scripts/capture-realtime.mjs` (instructions at the top of the file).
5. **Mobile:** headless windows can't go below ~500 px. Instead serve a small HTML page inside `dist/` (same origin) with `<iframe style="width:375px">` pointing at each route and print `contentDocument.documentElement.scrollWidth` (must be 375). Delete that test page afterwards.
6. Use a fresh `--user-data-dir` per headless run (a stale profile can hang), and kill leftover headless Edge processes when done.

## Delegating with /commander

The owner likes using `/commander` (agent-bridge). Prefer the `codex` (GPT) worker since it's on a paid plan; use `antigravity` sparingly (limited free quota). Codex's sandbox here **cannot run `npm run build` or a browser** (esbuild `spawn EPERM`), so the commander must build and do the visual checks above itself. Write content yourself (data files and copy) and delegate structural or animation code; snapshot `src/` before each task to diff the worker's changes.

## Git / publishing cautions

- Commit, push or publish only when the owner asks. Publishing follows "How updates go live" above.
- Don't commit `Manuscript.pdf` (an unpublished paper PDF). Ask before committing `TODO.md` / `STORIES.md` (planning notes).
- Pushing makes the LGO story public while it's under double-blind review; confirm first.
