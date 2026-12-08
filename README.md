# Igor PC

A small desktop-style web app (Vite) with windowed apps, start menu, and a virtual filesystem.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Apps

- `Dateien` (file manager)
- `Galerie` (albums from `Bilder` subfolders)
- `Notizen`
- `Kalender`
- `Browser`
- `Papierkorb`

## Gallery behavior

- Gallery reads from `Bilder` in the virtual filesystem (`src/igor/files.js`).
- **Only subfolders of `Bilder` are treated as albums.**
- Image files directly inside `Bilder/` are intentionally ignored by Gallery (still visible in `Dateien`).
- Fixed-size grid cards with image thumbnails.
- Double-click (and click fallback) opens an in-app image viewer.
- Viewer supports previous/next navigation and keyboard (`←`, `→`, `Esc`).

## Context menus

- Native browser right-click menu is disabled globally.
- Custom OS context menu system lives in `src/ui/ContextMenu.js`.
- Right-click on a **window title bar** shows window actions (minimize/maximize/close).
- Right-click inside **app content** shows only app-specific actions.

## Notes

- This project currently uses placeholder image assets duplicated from `src/assets/wallpaper.jpg` for gallery thumbnails.
- Replace them in `src/assets/` and update `src/igor/files.js` (`src` fields) for real content.
