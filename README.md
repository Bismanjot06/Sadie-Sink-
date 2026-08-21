# Sadie Sink — Her Story · An Online Retrospective

An editorial, scroll-driven fan retrospective of the career of actress **Sadie Sink** —
from Brenham, Texas to Broadway to Hawkins, Indiana (and beyond). It is built as a
multi-page website with a 3D storytelling element, smooth page transitions, and a
design inspired by print magazines: ivory paper, warm beige, espresso ink, and
champagne gold.

> This is an **unofficial, fan-made** project. All photographs are sourced from the
> public archives of Wikimedia Commons under Creative Commons licences. No image is
> used for profit.

---

## What's inside

| Page | What you'll find |
|------|------------------|
| `/` **Home** | An artistic banner of overlapping portraits, her career timeline, a beauty gallery, a 3D "presence" you can nudge with your cursor, and the latest frames. |
| `/prologue` | Where it began — Texas, Broadway, and the dossier. |
| `/filmography` | A pinned, horizontal "reel" of every role, scrolling as you descend. |
| `/upside-down` | The Hawkins chapter, with a Three.js "gate" that wakes as you scroll. |
| `/frames` | A gallery of press & red-carpet photography. |
| `/epilogue` | The closing thought. |
| `/credits` | Photograph credits and the colophon. |

---

## How to run it (for beginners)

You don't need to be a programmer to run this locally, but you do need two free tools:

1. **Node.js** (version 18 or newer) — download from <https://nodejs.org> (the "LTS" button).
2. A terminal / command prompt.

### Steps

```bash
# 1. Open a terminal in this project's folder, then install the building blocks:
npm install

# 2. Start the website on your computer:
npm run dev
```

Now open your browser and visit **http://localhost:5173** — the site is live.
Press `Ctrl + C` in the terminal to stop it.

### Make a shareable version (optional)

```bash
npm run build     # creates a "dist" folder with the finished site
npm run preview   # previews that finished site locally
```

Upload the `dist` folder to any static host (Netlify, Vercel, GitHub Pages, etc.) to put it online.

---

## Adding your own photos

All images live in:

```
public/images/opt/
```

To add a picture (for example, a new portrait):

1. Drop the file into that folder (`.jpg`, `.png`, or `.webp` all work).
2. Use it in a page by referencing it like this in the code:

   ```jsx
   <img src="/images/opt/your-file.jpg" alt="Description" />
   ```

The **homepage banner** already shows a curated collage of portraits. To change
which photos appear there, open `src/pages/Home.jsx` and edit the
`<figure className="banner__photo banner__photo--...">` blocks near the top.

---

## Project structure (quick map)

```
sink/
├─ index.html              # entry point
├─ public/images/opt/      # ← all the photos live here
├─ src/
│  ├─ main.jsx             # boots the app
│  ├─ App.jsx              # layout, routing, page transitions (the "curtain")
│  ├─ index.css            # all the styling (colours, fonts, animations)
│  ├─ components/          # reusable pieces (header, footer, cursor, 3D scenes…)
│  ├─ pages/               # one file per page (Home, Prologue, Filmography…)
│  └─ lib/                 # small shared data (chapter list)
└─ package.json            # project info + commands
```

---

## Tech used

- **React** — the user-interface library.
- **Vite** — the dev server / build tool.
- **Tailwind CSS** — utility styling.
- **Framer Motion** — page transitions and scroll animations.
- **React Three Fiber / Three.js** — the 3D "presence" and "gate" scenes.
- **React Router** — the multiple pages.

---

## Notes & thanks

- Photographs: Gage Skidmore, Super Festivals, Pietro Luca Cassarino, Chris Roth
  (all via Wikimedia Commons, CC licences).
- Built as a study in editorial motion design. Made with restraint, butter, and
  champagne-gold ✦.
