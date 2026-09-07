# Agam Bola — Portfolio

Built with [Vite](https://vitejs.dev), [GSAP](https://gsap.com) (ScrollTrigger), and [Three.js](https://threejs.org).

**Features:**
- Interactive circuit-trace canvas background that glows near your cursor
- Draggable 3D gear mechanism in the hero, built with Three.js (code-split so it loads after first paint)
- Hero animation tied to scroll position (the gears tumble away as you scroll past), via GSAP ScrollTrigger `scrub`
- Live telemetry strip (clock + scroll %)
- 3D tilt effect on project cards that follows the cursor
- Click any "View project" to open a deep-dive modal (problem / approach / result)
- Custom favicon and Open Graph share image (`public/`)

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Edit `index.html` for content/structure, `src/style.css` for styling, `src/main.js` for animation behavior.

## Content to personalize

- Replace all placeholder projects in `index.html` **and** `src/projects-data.js` (the modal reads from the data file — keep the `data-project` id the same in both places, or update both)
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
