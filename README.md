# Apple Vision Pro Landing Page

An Apple-style product landing page for Apple Vision Pro, built with React, Vite, Tailwind CSS, and React Three Fiber. It features a custom loading screen, an autoplaying video hero, a snap-scrolling "What's in the box" gallery, an interactive 3D Vision Pro viewer with studio lighting, GSAP scroll animations, Lenis smooth scrolling, and a fully responsive layout.

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | [React 19](https://react.dev/) |
| Build Tool | [Vite 8](https://vite.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) via [@tailwindcss/vite](https://www.npmjs.com/package/@tailwindcss/vite) |
| 3D Rendering | [React Three Fiber 9](https://r3f.docs.pmnd.rs/) + [Drei 10](https://drei.docs.pmnd.rs/) (three.js) |
| Animation | [GSAP](https://gsap.com/) + ScrollTrigger + [@gsap/react](https://gsap.com/resources/React/) |
| Smooth Scrolling | [Lenis](https://github.com/darkroomengineering/lenis) |
| Linting | [ESLint 10](https://eslint.org/) with React Hooks and React Refresh plugins |

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the Vite dev server with hot module replacement.

### Build

```bash
npm run build
```

Generates a production build in the `dist/` folder.

### Preview

```bash
npm run preview
```

Serves the production build locally.

### Lint

```bash
npm run lint
```

## Project Structure

```
├── public/                        Static assets (images, videos, model, fonts, icons)
│   ├── fonts/                     Custom Regular, Medium, SemiBold, Bold fonts
│   ├── model/
│   │   └── apple_vision_pro.glb   Apple Vision Pro 3D model
│   ├── videos/                    Hero video and poster image
│   ├── battery.jpg                "What's in the box" imagery
│   ├── digital_crown.jpg
│   ├── solo_knit_band.jpg
│   ├── spatial_audio.jpg
│   ├── eye_tracking.jpg           Technology section imagery
│   ├── sensors_all.jpg
│   ├── sensors_chips.jpg
│   ├── cart.svg, search.svg       Navbar icons
│   └── logo.svg                   Apple logo / favicon
├── src/
│   ├── main.jsx                   App entry point (mounts <App /> in StrictMode)
│   ├── App.jsx                    Loader gate, Lenis/ScrollTrigger setup, page composition
│   ├── index.css                  Global styles (fonts, Tailwind theme, utilities)
│   ├── constants/
│   │   └── index.js               Nav links, accessories, models, feature cards, footer links
│   └── components/
│       ├── Loader.jsx             Initial loading screen with progress bar
│       ├── Navbar.jsx             Fixed Apple-style navigation
│       ├── Hero.jsx               Autoplaying video hero and Buy CTA
│       ├── Accessories.jsx        "What's in the box" horizontal snap gallery
│       ├── ProductViewer.jsx      Interactive 3D Vision Pro viewer with drag-to-rotate
│       ├── Technology.jsx         Scroll-animated technology section
│       ├── Footer.jsx             Footer links and copyright
│       ├── three/
│       │   └── StudioLights.jsx   Studio environment and spotlights for the 3D scene
│       └── model/
│           └── AppleVision.jsx    GLB model loading plus meshes and materials
└── index.html                     SEO and social media metadata
```

## Features

- **Loading screen** — A progress-bar loader covers the app until fonts are ready and a minimum display time has elapsed.
- **Video hero** — A muted, looping, autoplaying Vision Pro video with a poster fallback and a Buy call to action.
- **Box gallery** — "What's in the box" cards scroll horizontally with CSS snap points and a hidden scrollbar.
- **Interactive 3D viewer** — A React Three Fiber canvas renders the Vision Pro GLB model, auto-rotates it, and lets you drag to inspect it from any angle, lit by a Drei studio environment.
- **Scroll animations** — The Technology section fades and slides its text while scaling images into view with GSAP ScrollTrigger.
- **Smooth scrolling** — Lenis is synced with GSAP's ticker so scroll-linked animations stay in step.
- **Responsive design** — Tailwind breakpoints adapt typography, layout, navigation, and the 3D canvas across screen sizes.
- **Custom theming** — Tailwind v4 `@theme` tokens and custom fonts defined in `src/index.css`.
- **SEO metadata** — `index.html` includes a description, keywords, canonical URL, Open Graph, and Twitter card tags.

## How It Works

1. **Loading and setup** — `App.jsx` shows `Loader` until `document.fonts.ready` resolves and the minimum display time has passed, then mounts the page. Lenis is created and driven from `gsap.ticker` so it stays in sync with GSAP.
2. **Smooth scrolling** — Lenis forwards scroll events to `ScrollTrigger.update`, and a `ScrollTrigger.refresh()` runs once the page mounts so trigger positions are measured against the final layout.
3. **Hero** — `Hero` plays the looping, muted video and shows the product name, tagline, price, and Buy button.
4. **Box gallery** — `Accessories` maps the `accessories` data into a horizontally scrollable, snap-aligned card row with images and labels.
5. **3D viewer** — `ProductViewer` renders a React Three Fiber `Canvas` with a `Suspense` fallback. `StudioLights` builds a Drei `Environment` from `Lightformer` panels plus spotlights, and `AppleVision` loads `apple_vision_pro.glb`. A `useFrame` hook rotates the model group, while pointer handlers pause auto-rotation during a drag and `PresentationControls` handle rotation on release.
6. **Technology** — `Technology` uses `useGSAP` to apply `fromTo` animations to its headings, paragraphs, and images, each driven by its own `ScrollTrigger`.
7. **Data-driven content** — Navigation links, box items, and footer links come from `src/constants/index.js`. The same file also exports `models`, `colors`, and `cardsList` data that are currently not rendered by any component.
8. **Styling** — Component markup uses Tailwind utility classes directly; global fonts, theme tokens, body styles, and utilities live in `src/index.css`.

## Assets

All static assets are served from `public/`:

- `model/apple_vision_pro.glb` — Apple Vision Pro 3D model
- `videos/hero.mp4` and `videos/hero.jpg` — Hero video and poster
- `battery.jpg`, `digital_crown.jpg`, `solo_knit_band.jpg`, `spatial_audio.jpg` — "What's in the box" imagery
- `eye_tracking.jpg`, `sensors_all.jpg`, `sensors_chips.jpg` — Technology section imagery
- `fonts/` — Custom Regular, Medium, SemiBold, and Bold font files
- `logo.svg`, `cart.svg`, `search.svg` — Icons and favicon

## License

No open-source license is included in this repository. Vision Pro, the Apple logo, and related product imagery are trademarks of Apple Inc.
