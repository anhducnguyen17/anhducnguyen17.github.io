# Portfolio CV Alignment Plan

## Goal

Update the portfolio so its professional summary, experience, skills, and projects accurately reflect the current CV while preserving the existing design and interactions.

## Source of truth

- `test.tex` is the source for the new content, dates, links, and quantitative results.
- Existing portfolio copy should be retained only where it does not conflict with the CV.

## Planned changes

### 1. Refresh the hero and About section

**File:** `src/components/Hero.jsx`

- Update the title from a general Data Science student/research assistant label to a junior Data Science student focused on AI/ML engineering.
- Rewrite the About copy into a concise, outcome-led summary.
- Include the core strengths from the CV: SOTA deep learning, LLM benchmarking, predictive modelling, and the demonstrated 20,000x simulation acceleration.
- Retain the existing profile card, photo stack, contact action, and skills ticker.

### 2. Separate research and industry experience clearly

**File:** `src/components/Experience.jsx`

- Add the new ProtonX role as a separate Work Experience section:
  - AI Engineer Intern (Model Training), Aug 2026–Present.
  - Speech-recognition fine-tuning for 14 English SaaS app names in Vietnamese speech, including the CV’s before/after detection metrics.
- Upgrade CEI bullets with the neural-operator/k-NN boundary module, the 20,000x acceleration, R²/stability results, Airflow-design AI Agent, and accepted HORIZONS 2026 abstract.
- Upgrade CMIT bullets with the 92% material-prediction result, raw-text data pipeline, and accepted paper/presentation.
- Use the updated dates: CEI is `Feb 2025 – Present`; CMIT is `Dec 2025 – Jun 2026`.
- Keep external research-project links where they already exist. Add a ProtonX external link only if an appropriate public link is supplied.

### 3. Update technical skills

**File:** `src/components/Skills.jsx`

- Add `R`.
- Add an AI-agents/tools group or entries for `Antigravity` and `Codex CLI`.
- Preserve the current ML-framework and neural-network skills unless intentionally reduced for clarity.

### 4. Strengthen existing project descriptions with results

**File:** `src/components/Projects.jsx`

- **Ninja Battle:** Specify YOLOv11, 13 hand-sign classes, sub-50 ms inference latency, and 99.5% recognition accuracy.
- **Smart-IndoorCARE:** Add 65,000+ sensor readings and LightGBM MAE of 13.81.
- **NFL Prediction:** Add 4.8 million tracking-data rows, Transformer + GNN ensemble, RMSE 1.035, and Top 24% Big Data Bowl 2026 ranking.
- Preserve existing images, tags, and GitHub links unless a more suitable asset/link is provided.

### 5. Add OncoPredictAI

**Files:** `src/components/Projects.jsx`; a new image asset only if one is available.

- Add an OncoPredictAI project card.
- Describe the dual-stage analysis across 11 tumour types.
- Include CV metrics: Stage 1 100% holdout / 96.6% cross-validated accuracy; Stage 2 breast-cancer survival C-index 0.723 and time-dependent AUC 0.788.
- Use the supplied `OncoPredict.jpg` asset; add a Source button only when a public repository URL is supplied.

## Confirmed implementation decisions

1. Research Experience and Work Experience are separate on-page sections.
2. CEI, CMIT, ProtonX, and OncoPredictAI use the supplied organization/project images.
3. ProtonX links to its LinkedIn company page from the TeX source.
4. OncoPredictAI has no source button because the TeX source does not provide a public repository URL.
5. The apparent `Antgigravity` typo is normalized to `Antigravity` in the portfolio.

## Quality checks after implementation

- Verify all experience dates, metrics, paper/conference names, and project results against the PDF.
- Confirm every external link opens safely in a new tab with `rel="noopener noreferrer"`.
- Check desktop and mobile layouts, particularly the expanded experience copy and five-project grid.
- Run `npm install` if needed, then `npm run lint` and `npm run build`.
- Review the deployed Vercel preview before production promotion.

## Out of scope

- Changes to the visual system, navigation behavior, deployment configuration, or unrelated repository cleanup.
- Inventing public links, screenshots, paper URLs, or claims not present in the CV.
