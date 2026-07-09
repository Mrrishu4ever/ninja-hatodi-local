# 🎬 The Last Call: Ninja & Hatodi
### *Ek Adhoori Dastaan-e-Ishq*

A world-class, cinematic scrollytelling web experience crafted to narrate a deeply personal love story. Built with React, Vite, Tailwind CSS v4, and Framer Motion, it blends modern design aesthetics with the timeless soul of Urdu shayari.

---

## 🚀 Live Deployment

The project is fully compiled, optimized, and deployed globally:
🔗 **Live Link:** [https://ninja-hatodi-local.vercel.app](https://ninja-hatodi-local.vercel.app)

---

## ✨ Cinematic Features

- 🌐 **Bilingual Experience:** Seamless content delivery in Hinglish and English with a responsive **EN / HI / BOTH** live language toggle mode.
- 🎨 **Dynamic Color Arc:** Visual emotion tracking that shifts from warm amber-golds to cold desaturated slates, and finally near-black ash as the narrative transitions.
- 🎭 **Framer Motion Sorcery:** Staggered text reveals, scroll-triggered section transitions, and elegant animations tailored for poetic *shers* (couplets).
- 🌌 **Ambient Particle Field:** Immersive gold dust particles floating in the background during warmer acts, which dissipate dynamically as the mood darkens.
- ⚡ **Glitch Typography:** Custom CSS RGB-split glitch interaction designed specifically for the climax in Act IV.
- 🏎️ **Performance Optimized:** Clean code splitting via Vite, responsive layout grids, keyboard accessibility, and respect for `prefers-reduced-motion` settings.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | React 18 | Declarative component architecture |
| **Bundler** | Vite 6 | Ultra-fast HMR and production tree-shaking |
| **Styling** | Tailwind CSS v4 | Native utility-first UI building & theme management |
| **Animation** | Framer Motion | Fluid scroll-linked micro-interactions & orchestrations |
| **Typography** | Google Fonts | *Cormorant Garamond* (Serif titles), *Crimson Text* (Prose), *Noto Nastaliq Urdu* (Shayari) |

---

## 📁 Architecture & Structure

```text
src/
├── App.tsx                  # Application core & router configuration
├── index.css                # Base Tailwind layer, variables & font declarations
├── main.tsx                 # Client entry point
├── pages/
│   ├── StoryPage.tsx        # Main full-screen scrollytelling experience
│   └── not-found.tsx        # Custom fallback 404 router screen
└── components/
    ├── ActSection.tsx       # Motion wrapper for section scroll tracking
    ├── GlitchTitle.tsx      # RGB chromatic aberration text effect component
    ├── LanguageToggle.tsx   # Global state provider and switch UI pill
    ├── ParticleField.tsx    # Lightweight canvas gold dust effect
    ├── ScrollProgress.tsx   # Top viewport viewport reading indicator
    ├── Sher.tsx             # Typographic layouts for poetry and narrative prose
    ├── SongButton.tsx       # External link abstraction tracking localized audio intents
    └── ui/                  # Component library design tokens (Shadcn primitives)
