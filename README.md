# Agam Bola — Portfolio

Built with [Vite](https://vitejs.dev), [GSAP](https://gsap.com) (ScrollTrigger), and [Three.js](https://threejs.org).

**Features:**
- Interactive circuit-trace canvas background that glows near your cursor
- Draggable 3D gear mechanism in the hero (desktop only — disabled on mobile), built with Three.js, code-split so it loads after first paint
- Hero animation tied to scroll position via GSAP ScrollTrigger `scrub`
- Live telemetry strip (clock + scroll %)
- 3D tilt effect on project cards (desktop/mouse only)
- Academics section: expandable by term, each course can link to a notes PDF
- A dedicated `/projects` page listing every project with search — "View all projects" on the homepage links there
- Click any "View project" to open a deep-dive modal (problem / approach / result) — shared between the homepage and `/projects`
- Custom favicon and Open Graph share image (`public/`)
- **Interactive PID controller simulator** — drag P/I/D sliders and watch a live simulated system respond in real time (`src/pid-sim.js` + the Simulator section)
- Above-the-fold content and all `.reveal` sections are visible by default in CSS and only hidden by JS right before animating — so a slow or broken script can never leave the page blank

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Edit `index.html` for content/structure, `src/style.css` for styling, `src/main.js` for animation behavior.

## Adding your course notes (Academics section)

1. Drop each course's PDF into `public/notes/` — e.g. `public/notes/mte202.pdf`.
2. Open `src/academics-data.js` and set that course's `notes` field to the matching path, e.g. `notes: '/notes/mte202.pdf'`.
3. Leave `notes: null` for any course you haven't uploaded yet — it'll show "Notes not uploaded yet." instead of a broken link.

This works because everything in `public/` gets copied straight into the built site and served from your own domain — no GitHub raw links or third-party file hosting needed. The only thing to watch is repo size if you have many large PDFs; a few hundred KB–few MB each (typical for compiled LaTeX notes) is completely fine.

## Content to personalize

- Replace all placeholder projects in `src/projects-data.js` — this single file now feeds both the homepage's 3 featured cards and the full `/projects` page, plus the deep-dive modal
- Edit `src/academics-data.js` to match your real terms and courses
- Update the email, LinkedIn, GitHub links, and resume link in the Contact section
- Swap the "YOUR CO." experience card once you have a real internship/co-op
- Update `View courses →` link under Education
- Regenerate `public/favicon-*.png` and `public/og-image.png` if you want a different monogram/colors

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**, and select your repo.
3. Use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Cloudflare will give you a `*.pages.dev` URL immediately.
5. Buy your domain at [domains.cloudflare.com](https://domains.cloudflare.com), then in your Pages project go to **Custom domains → Set up a custom domain** and attach it. Since both are in the same Cloudflare account, DNS is configured automatically.

From then on, every `git push` automatically rebuilds and redeploys your site.
