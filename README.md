# Apple Global School — React + Tailwind CSS

## 📁 Folder Structure

```
ags-school/
├── index.html                        ← Vite HTML entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
│
└── src/
    ├── main.jsx                      ← React root render
    ├── App.jsx                       ← Root component, assembles all sections
    │
    ├── data/
    │   └── index.js                  ← All static data (nav items, events, testimonials, etc.)
    │
    ├── hooks/
    │   └── index.js                  ← Custom hooks (useReveal, useStatCounter, useScrollTop, useNavShadow)
    │
    ├── styles/
    │   └── global.css                ← All global CSS (sliders, masonry, event cards, animations)
    │
    └── components/
        ├── Navbar.jsx                ← Sticky navbar with desktop dropdowns + mobile accordion
        ├── Hero.jsx                  ← Full-screen autoplay video hero
        ├── AboutUs.jsx               ← About section with scroll reveal
        ├── MissionVision.jsx         ← Auto-cycling Mission/Vision slider
        ├── Academics.jsx             ← 4-column curriculum cards
        ├── Awards.jsx                ← Infinite scrolling awards carousel
        ├── Facilities.jsx            ← Masonry grid of facility images
        ├── GreenCampus.jsx           ← Green stats with count-up animation
        ├── GrandEvents.jsx           ← Full-width infinite events carousel
        ├── Affiliations.jsx          ← CBSE & Cambridge affiliation logos
        ├── Testimonials.jsx          ← 3-column parent testimonials
        ├── Footer.jsx                ← Footer with contact, quick links, Google Map
        └── FloatingElements.jsx      ← Enquire tab, WhatsApp FAB, scroll-to-top
```

## 🚀 Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🧩 Tech Stack

| Tool         | Purpose                          |
|--------------|----------------------------------|
| React 18     | UI framework                     |
| Vite 5       | Build tool & dev server          |
| Tailwind CSS | Utility-first styling            |
| PostCSS      | CSS processing                   |
| Vanilla JS   | Animations via useEffect + rAF   |

## ⚙️ Architecture Notes

- **Data layer** (`src/data/index.js`) — all text, images, links in one file. Easy to update.
- **Custom hooks** (`src/hooks/index.js`) — reusable logic for scroll reveal, counters, nav shadow.
- **Global CSS** (`src/styles/global.css`) — all animation-heavy CSS that Tailwind can't handle (masonry, event sliders, award track, mobile menu transitions).
- **All animations** use `IntersectionObserver` + `requestAnimationFrame` inside `useEffect`, matching the original vanilla JS behaviour exactly.
- **No external animation libraries** — pure React + browser APIs.
