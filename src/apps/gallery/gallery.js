import { AppWindow } from '../../ui/AppWindow.js';
import { findNode } from '../../igor/index.js';
import { esc } from '../../utils.js';
import './gallery.css';

const isImage = (node) => node?.type === 'file' && node.kind === 'image';

const albumImages = (album) => album.children.filter(isImage)
  .sort((a, b) => a.name.localeCompare(b.name, 'de'));

const albumsIn = (picturesRoot) => picturesRoot.children
  .filter((node) => node.type === 'folder')
  .map((folder) => ({ folder, images: albumImages(folder) }))
  .sort((a, b) => a.folder.name.localeCompare(b.folder.name, 'de'));

/** Virtuelles Album mit den Bildern aller echten Alben. */
const ALL_ALBUM = 'Alle Bilder';

/** "TT.MM.JJJJ hh:mm" -> sortierbarer Schluessel "JJJJMMTThhmm". */
const dateKey = (img) => {
  const m = img.modified?.match(/(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2})/);
  return m ? `${m[3]}${m[2]}${m[1]}${m[4]}${m[5]}` : '';
};

const byDate = (a, b) => dateKey(a).localeCompare(dateKey(b)) || a.name.localeCompare(b.name, 'de');

export class Gallery extends AppWindow {
  static id = 'gallery';
  static title = 'Galerie';
  static label = 'Galerie';
  static icon = '🖼️';
  static width = 920;
  static height = 560;

  constructor(manager) {
    super(manager);
    this.albumName = null;
    this.imageName = null;
    this.viewerOpen = false;
    this.lastClickAt = 0;
    this.lastClickImage = null;
  }

  render() {
    return `
      <div class="ga">
        <aside class="ga-albums"></aside>
        <section class="ga-main">
          <div class="ga-top">
            <div class="ga-title"></div>
            <div class="ga-count"></div>
          </div>
          <div class="ga-grid"></div>
          <div class="ga-viewer" hidden>
            <button class="ga-view-close" aria-label="Zurück">✕</button>
            <button class="ga-nav prev" aria-label="Vorheriges Bild">‹</button>
            <div class="ga-stage"></div>
            <button class="ga-nav next" aria-label="Nächstes Bild">›</button>
          </div>
        </section>
      </div>`;
  }

  mount() {
    this.$('.ga-albums').addEventListener('click', (e) => {
      const btn = e.target.closest('.ga-album');
      if (!btn) return;
      this.albumName = btn.dataset.album;
      this.imageName = null;
      this.draw();
    });

    this.$('.ga-grid').addEventListener('click', (e) => {
      const card = e.target.closest('.ga-card');
      if (!card) return;
      const image = card.dataset.image;
      this.imageName = image;
      this.drawGrid();

      const now = Date.now();
      const isFastSecondClick = this.lastClickImage === image && (now - this.lastClickAt) < 300;
      this.lastClickAt = now;
      this.lastClickImage = image;
      if (isFastSecondClick) this.openViewer();
    });

    this.$('.ga-grid').addEventListener('dblclick', (e) => {
      const card = e.target.closest('.ga-card');
      if (!card) return;
      this.imageName = card.dataset.image;
      this.openViewer();
    });

    this.$('.ga-view-close').addEventListener('click', () => {
      this.viewerOpen = false;
      this.drawViewer();
    });
    this.$('.ga-nav.prev').addEventListener('click', () => this.step(-1));
    this.$('.ga-nav.next').addEventListener('click', () => this.step(1));

    this.root.addEventListener('keydown', (e) => {
      if (!this.viewerOpen) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); this.step(1); }
      if (e.key === 'Escape') { e.preventDefault(); this.viewerOpen = false; this.drawViewer(); }
    });

    this.draw();
  }

  get picturesRoot() {
    return findNode(['Bilder']);
  }

  get albums() {
    const root = this.picturesRoot;
    if (!root || root.type !== 'folder') return [];
    // Wichtig: nur Unterordner als Alben. Dateien in Bilder/ werden ignoriert.
    const albums = albumsIn(root);
    if (!albums.length) return [];

    const all = albums.flatMap((a) => a.images).sort(byDate);
    return [{ folder: { name: ALL_ALBUM }, images: all, icon: '🗂️' }, ...albums];
  }

  currentAlbum() {
    const albums = this.albums;
    if (!albums.length) return null;

    const wanted = this.albumName && albums.find((a) => a.folder.name === this.albumName);
    if (wanted) return wanted;

    this.albumName = albums[0].folder.name;
    return albums[0];
  }

  draw() {
    this.drawAlbums();
    this.drawGrid();
    this.drawViewer();
  }

  drawAlbums() {
    const albums = this.albums;
    const wrap = this.$('.ga-albums');

    if (!albums.length) {
      wrap.innerHTML = '<div class="ga-empty">Keine Alben in Bilder gefunden.</div>';
      return;
    }

    wrap.innerHTML = albums.map(({ folder, images, icon }) => `
      <button class="ga-album${folder.name === this.albumName ? ' active' : ''}" data-album="${esc(folder.name)}">
        <span class="ga-album-ico">${icon ?? '📁'}</span>
        <span class="ga-album-name">${esc(folder.name)}</span>
        <span class="ga-album-count">${images.length}</span>
      </button>`).join('');
  }

  drawGrid() {
    const album = this.currentAlbum();
    const title = this.$('.ga-title');
    const count = this.$('.ga-count');
    const grid = this.$('.ga-grid');

    if (!album) {
      title.textContent = 'Galerie';
      count.textContent = '0 Bilder';
      grid.innerHTML = '<div class="ga-empty-main">Es sind keine Alben vorhanden.</div>';
      this.viewerOpen = false;
      this.drawViewer();
      return;
    }

    const { folder, images } = album;
    title.textContent = folder.name;
    count.textContent = images.length === 1 ? '1 Bild' : `${images.length} Bilder`;

    if (!images.length) {
      grid.innerHTML = '<div class="ga-empty-main">Dieses Album enthält keine Bilder.</div>';
      this.viewerOpen = false;
      this.drawViewer();
      return;
    }

    if (!images.some((img) => img.name === this.imageName)) this.imageName = images[0].name;

    grid.innerHTML = images.map((img) => {
      const thumb = img.src
        ? `<img class="ga-thumb-img" src="${esc(img.src)}" alt="${esc(img.name)}" loading="lazy">`
        : '<div class="ga-thumb-fallback">🖼️</div>';

      return `
      <button class="ga-card${img.name === this.imageName ? ' active' : ''}" data-image="${esc(img.name)}">
        <div class="ga-thumb">${thumb}</div>
        <div class="ga-name">${esc(img.name)}</div>
        <div class="ga-meta">${esc(img.size ?? '')}</div>
      </button>`;
    }).join('');
    this.drawViewer();
  }

  currentImages() {
    const album = this.currentAlbum();
    return album?.images ?? [];
  }

  openViewer() {
    this.viewerOpen = true;
    this.drawViewer();
  }

  step(dir) {
    const images = this.currentImages();
    if (!images.length) return;
    const idx = Math.max(0, images.findIndex((img) => img.name === this.imageName));
    const next = (idx + dir + images.length) % images.length;
    this.imageName = images[next].name;
    this.drawGrid();
    this.drawViewer();
  }

  drawViewer() {
    const viewer = this.$('.ga-viewer');
    const stage = this.$('.ga-stage');
    if (!viewer || !stage) return;

    const images = this.currentImages();
    const current = images.find((img) => img.name === this.imageName) ?? images[0] ?? null;

    if (!this.viewerOpen || !current) {
      viewer.hidden = true;
      stage.innerHTML = '';
      return;
    }

    viewer.hidden = false;
    stage.innerHTML = current.src
      ? `<img class="ga-full" src="${esc(current.src)}" alt="${esc(current.name)}">`
      : '<div class="ga-empty-main">Keine Bildquelle vorhanden.</div>';
  }

  contextMenuItems(_x, _y, target) {
    const card = target.closest('.ga-card');
    if (!card) return null;
    const imageName = card.dataset.image;
    return [
      { label: 'Bild öffnen', onClick: () => { this.imageName = imageName; this.openViewer(); } },
      { label: 'Als ausgewählt markieren', onClick: () => { this.imageName = imageName; this.drawGrid(); } },
    ];
  }
}
