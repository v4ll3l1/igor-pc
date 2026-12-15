# Igor PC

A small desktop-style web app (Vite) with windowed apps, start menu, and a virtual filesystem.

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

## Build

```bash
npm run build
```

## Login / Profile via environment

The login/profile values are configured via Vite env vars in `.env`:

- `VITE_IGOR_USERNAME`
- `VITE_IGOR_PASSWORD`
- `VITE_IGOR_PASSWORD_HINT`
- `VITE_IGOR_DISPLAY_NAME`
- `VITE_IGOR_PC_NAME`

Start by copying `.env.example` to `.env` and adjust values as needed.

Note: this is still a frontend app, so these values are bundled client-side for production builds and are not secure secrets.

## Apps

- `Dateien` (file manager)
- `Galerie` (albums from `Bilder` subfolders)
- `Editor` (read-only text viewer, opens text files from `Dateien`)
- `Kalender`
- `Browser`
- `Zeiterfassung` (time tracking terminals)
- `Papierkorb` (restorable files, progress saved in `localStorage`)
- `Hilfe` ("Erste Schritte" guide, opens automatically after every login; steps in `src/apps/help/help.js`)

## Gallery behavior

- Gallery reads from `Bilder` in the virtual filesystem (`src/igor/files.js`).
- **Only subfolders of `Bilder` are treated as albums.**
- A virtual album **`Alle Bilder`** is always shown first and contains the images of all albums, sorted by date (`modified`).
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

- Trash restores are saved client-side in `localStorage` (key `igor-trash-restored`), so they survive reloads and logout.
  To reset for the next group, run `localStorage.removeItem('igor-trash-restored')` in the browser console (or clear site data) and reload.
- The report form on `polizei-nordpol.de` (Browser app) saves its draft in `localStorage` (key `igor-report-draft`).
  Players can clear it with the "Formular leeren" button. Questions are defined in `src/sites/nordpol-polizei/NordpolPolizei.js` (`QUESTIONS`).
- Gallery images live in `public/gallery/` and must be registered in `src/igor/files.js` (`src` fields) to show up.

## Websites (Browser app)

- `polizei-nordpol.de` – investigation report form (see above)
- `nordpol-kurier.de` – local newspaper (filler)
- `rezeptbox.de` – Christmas cookie recipes with tray calculator (filler)
- `rentierhof-nordpol.de` – reindeer stable, plain HTML in `src/sites/html/` (filler)
