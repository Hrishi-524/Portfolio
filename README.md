# Portfolio (Desktop-like React UI)

This repository is a React + Vite portfolio that mimics a desktop/windowed environment. It demonstrates small, composable UI systems: a lightweight `store` for app/window state, Higher-Order Components for shared window behavior, and a set of dumb (presentational) components wired by smart wrappers.

**Quick Start**

- Install: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`

**Tech**: Vite, React (JSX), simple local JS stores, CSS

**Core Concepts**

- **HOC (`WindowWrapper`)**: Wraps every window view so it can animate, mount, and participate in focus/z-index management. It grabs the current `isOpen`/`zIndex` for the `windowKey`, animates entrance with `gsap`, hooks `Draggable` to call `focusWindow` on press, and toggles `display` via `useLayoutEffect`. See [src/hoc/WindowWrapper.jsx](src/hoc/WindowWrapper.jsx).
- **Window store (`window.js`)**: Uses `zustand` + `immer` to seed `WINDOW_CONFIG`, track `nextZIndex`, and expose actions (`openWindow`, `closeWindow`, `focusWindow`) that mutate a window's `isOpen`, `data`, and stacking order. It also manages `imgWindows`, a dynamic list of multi-instance image windows with their own open/close/focus helpers. See [src/store/window.js](src/store/window.js).
- **Location store (`location.js`)**: Centers workspaces around `locations.work`. `setActiveLocation`/`resetActiveLocation` keep the dock/navbar aligned with the chosen node without importing heavy services. See [src/store/location.js](src/store/location.js).
- **WindowControls**: Tiny, dumb UI that renders close/minimize/maximize knobs. It takes a `target` prop and only calls `closeWindow` from the store, keeping its markup free of modal logic. See [src/components/WindowControls.jsx](src/components/WindowControls.jsx).
- **Dumb (Presentational) Components**: `Dock`, `Navbar`, `Welcome`, and similar pieces under [src/components](src/components) only take props/callbacks or receive data from their parent HOC — they never reach into global stores directly. This keeps styling/layout components reusable and easy to test.

**How these patterns work together**

- `WindowWrapper` orchestrates every view by pulling `isOpen`/`zIndex` from the store, animating in with `gsap`, and re-focusing through `Draggable.create` so the window stays on top without duplicating stack logic in each screen.
- The `window` store is the single source of truth: `openWindow`/`closeWindow` reuse the same `WINDOW_CONFIG`, and each call increments `nextZIndex` so focus order is consistent, even for multi-instance `imgWindows` that are stored in their own array.
- Presentational components and `WindowControls` remain passive, receiving callbacks or props from the HOC/parent; `WindowControls` simply renders buttons wired to `closeWindow`, leaving the actual closing logic in the store and wrapper.

**Immediate Code Context**

- Active file you were looking at: [src/store/window.js](src/store/window.js). It seeds every window from the `WINDOW_CONFIG`, tracks `nextZIndex`, and exposes open/close/focus helpers plus `imgWindows` for multi-instance assets.
- The location store at [src/store/location.js](src/store/location.js) keeps workspace sections tied to the `locations` constant and exposes `setActiveLocation`/`resetActiveLocation` for UI wiring.
- UI entry: [src/App.jsx](src/App.jsx) and [src/main.jsx](src/main.jsx) wire components together.
- Window components live under [src/windows](src/windows) and are lightweight views wrapped by the HOC.

**Guidelines for contributors / future you**

- Keep components dumb: prefer props + callbacks over direct store access inside presentational components.
- Put cross-cutting window behavior into `WindowWrapper` rather than duplicating logic across windows.
- Use the `window` store for global window concerns; keep local component state for purely local UI (form inputs, ephemeral states).

**Files of interest**

- [src/hoc/WindowWrapper.jsx](src/hoc/WindowWrapper.jsx) — HOC adding window mechanics
- [src/store/window.js](src/store/window.js) — window state manager
- [src/components/WindowControls.jsx](src/components/WindowControls.jsx) — presentational window control buttons
- [src/components](src/components) — dumb UI components (Dock, Navbar, Welcome...)
- [src/windows](src/windows) — window views (Finder, Safari, Terminal, etc.)

**Next steps / tips**

- If adding a new window: create the presentational view in `src/windows`, then wrap it with `WindowWrapper` where it's mounted.
- For unit testing components: test dumb components in isolation by passing mock props; test HOC behavior by mounting a small wrapped component.

If you want, I can also:

- Add a short CONTRIBUTING section and code-style notes.
- Generate a short CHANGELOG or developer quick-start with common edits (e.g., how to add a new window).

---

Below is the original project tree for reference (kept from previous README):

```
.
├── README.md
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package-lock.json
├── package.json
├── public
│   ├── files
│   │   └── resume.pdf
│   ├── icons
│   │   ├── atom.svg
│   │   ├── edit.svg
│   │   ├── file.svg
│   │   ├── gicon1.svg
│   │   ├── gicon2.svg
│   │   ├── gicon4.svg
│   │   ├── gicon5.svg
│   │   ├── github.svg
│   │   ├── info.svg
│   │   ├── linkedin.svg
│   │   ├── mode.svg
│   │   ├── rotate.svg
│   │   ├── search.svg
│   │   ├── share.svg
│   │   ├── trash.svg
│   │   ├── twitter.svg
│   │   ├── user.slvg
│   │   ├── wifi.svg
│   │   └── work.svg
│   ├── images
│   │   ├── adrian-2.jpg
│   │   ├── adrian-3.jpeg
│   │   ├── adrian.jpg
│   │   ├── blog1.png
│   │   ├── blog2.png
│   │   ├── blog3.png
│   │   ├── contact.png
│   │   ├── figma.png
│   │   ├── finder.png
│   │   ├── folder.png
│   │   ├── gal1.png
│   │   ├── gal2.png
│   │   ├── gal3.png
│   │   ├── gal4.png
│   │   ├── image.png
│   │   ├── logo.svg
│   │   ├── pdf.png
│   │   ├── photos.png
│   │   ├── plain.png
│   │   ├── project-1.png
│   │   ├── project-2.png
│   │   ├── project-3.png
│   │   ├── safari.png
│   │   ├── terminal.png
│   │   ├── trash-1.png
│   │   ├── trash-2.png
│   │   ├── trash.png
│   │   ├── txt.png
│   │   └── wallpaper.jpg
│   ├── macbook.png
│   └── vite.svg
├── src
│   ├── App.jsx
│   ├── components
│   │   ├── Dock.jsx
│   │   ├── Home.jsx
│   │   ├── Navbar.jsx
│   │   ├── Welcome.jsx
│   │   ├── WindowControls.jsx
│   │   └── index.js
│   ├── constants
│   │   └── index.js
│   ├── hoc
│   │   └── WindowWrapper.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── store
│   │   ├── location.js
│   │   └── window.js
│   └── windows
│       ├── Contact.jsx
│       ├── Finder.jsx
│       ├── Image.jsx
│       ├── Resume.jsx
│       ├── Safari.jsx
│       ├── Terminal.jsx
│       ├── Text.jsx
│       └── index.js
└── vite.config.js
```
**package.json**
```
{
  "name": "macfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@gsap/react": "^2.1.2",
    "@tailwindcss/vite": "^4.2.0",
    "clsx": "^2.1.1",
    "dayjs": "^1.11.19",
    "gsap": "^3.14.2",
    "immer": "^11.1.4",
    "lucide-react": "^0.575.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-pdf": "^10.4.1",
    "react-tooltip": "^5.30.0",
    "tailwindcss": "^4.2.0",
    "zustand": "^5.0.11"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@types/react": "^19.2.7",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "vite": "^7.3.1"
  }
}
```
