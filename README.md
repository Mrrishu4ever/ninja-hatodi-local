# The Last Call: Ninja & Hatodi
### Ek Adhoori Dastaan-e-Ishq

A world-class cinematic scrollytelling webpage for a personal love story, built with React + Vite + Tailwind CSS + Framer Motion.

---

## Features

- Bilingual content (Hinglish + English) with a live **EN / HI / BOTH** language toggle
- Cinematic color arc: warm amber-gold → cold desaturated slate → near-black ash, as the story darkens
- Framer Motion scroll-triggered reveals and staggered sher (couplet) animations
- Ambient gold particle dust motes in warm acts, disappearing in the breakup act
- CSS RGB glitch effect on Act IV title
- Scroll progress bar (amber line at the top of the viewport)
- `prefers-reduced-motion` respected throughout
- Fully responsive, keyboard accessible
- Song buttons (♪ suno) linking to YouTube searches — no audio hosted

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 6 | Dev server & bundler |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Cormorant Garamond | Serif title / act opener font |
| Crimson Text | Prose body font |
| Noto Nastaliq Urdu | Hinglish couplet font |
| Inter | UI chrome font |

---

## Getting Started

### Prerequisites
- **Node.js** 18 or later — [nodejs.org](https://nodejs.org)
- **npm** 9+ (comes with Node) or **pnpm** / **yarn**

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

The built files will be in the `dist/` folder — drop them on any static host (Netlify, Vercel, GitHub Pages, etc.).

---

## Project Structure

```
src/
├── App.tsx                      # Router root
├── index.css                    # Theme variables + Google Fonts
├── main.tsx                     # Entry point
├── pages/
│   ├── StoryPage.tsx            # Full cinematic story page
│   └── not-found.tsx            # 404 page
└── components/
    ├── ActSection.tsx           # Scroll-animated section wrapper
    ├── GlitchTitle.tsx          # RGB-glitch CSS title for Act IV
    ├── LanguageToggle.tsx       # EN / HI / BOTH context + pill toggle
    ├── ParticleField.tsx        # Ambient gold dust motes
    ├── ScrollProgress.tsx       # Top progress bar
    ├── Sher.tsx                 # Poetic couplet + prose components
    ├── SongButton.tsx           # YouTube search link buttons
    └── ui/                      # Radix-based shadcn/ui primitives
```

---

*This page is a personal creative narrative — a love story told in the spirit of Urdu shayari, honoring real moments between real people. Names are used with love and care. This is not journalism; it is memory shaped into poetry.*
