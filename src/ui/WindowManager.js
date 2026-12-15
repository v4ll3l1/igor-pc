const $ = (sel, root = document) => root.querySelector(sel);

const MIN_W = 280;
const MIN_H = 180;

/** Ziehen an der Titelleiste. */
function makeDraggable(win, handle, { hasMaximized }) {
  let sx, sy, ox, oy, dragging = false;
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || hasMaximized()) return;
    e.preventDefault(); // verhindert Textauswahl beim Ziehen
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    ox = win.offsetLeft; oy = win.offsetTop;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    win.style.left = ox + e.clientX - sx + 'px';
    win.style.top = Math.max(0, oy + e.clientY - sy) + 'px';
  });
  const stop = () => { dragging = false; };
  handle.addEventListener('pointerup', stop);
  handle.addEventListener('pointercancel', stop);
}

const clamp = (v, min, max) => Math.max(min, Math.min(v, max));

/**
 * Groesse aendern an allen Kanten und Ecken. Jeder Griff hat data-dir aus n/s/e/w
 * (Ecken kombiniert, z. B. "ne"). Bei n/w wandert die linke/obere Kante mit.
 */
function makeResizable(win, container) {
  win.querySelectorAll('.rz').forEach((handle) => {
    const dir = handle.dataset.dir;
    let start = null;

    handle.addEventListener('pointerdown', (e) => {
      if (win.classList.contains('maximized')) return;
      e.preventDefault();
      start = {
        x: e.clientX, y: e.clientY,
        left: win.offsetLeft, top: win.offsetTop, w: win.offsetWidth, h: win.offsetHeight,
      };
      handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      let { left, top, w, h } = start;

      // Nicht ueber den Desktop-Rand hinaus
      if (dir.includes('e')) w = clamp(start.w + dx, MIN_W, container.clientWidth - start.left - 8);
      if (dir.includes('s')) h = clamp(start.h + dy, MIN_H, container.clientHeight - start.top - 8);
      if (dir.includes('w')) {
        const right = start.left + start.w;
        left = clamp(start.left + dx, 0, right - MIN_W);
        w = right - left;
      }
      if (dir.includes('n')) {
        const bottom = start.top + start.h;
        top = clamp(start.top + dy, 0, bottom - MIN_H);
        h = bottom - top;
      }

      win.style.left = left + 'px';
      win.style.top = top + 'px';
      win.style.width = w + 'px';
      win.style.height = h + 'px';
    });

    const stop = () => { start = null; };
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  });
}

/**
 * Verwaltet alle offenen Fenster: Erstellen, Fokus, Minimieren,
 * Maximieren, Schliessen und die Taskleisten-Buttons.
 */
export class WindowManager {
  constructor({ container, taskbar, contextMenu }) {
    this.container = container;
    this.taskbar = taskbar;
    this.contextMenu = contextMenu;
    this.z = 10;
    this.activeId = null;
    this.entries = new Map(); // id -> { app, el, btn, minimized }
  }

  /** Oeffnet eine App (Klasse) und gibt die Instanz zurueck. Ist sie schon offen, wird sie nach vorne geholt. */
  open(AppClass) {
    const id = AppClass.id;
    if (this.entries.has(id)) {
      this.focus(id);
      return this.entries.get(id).app;
    }

    const app = new AppClass(this);
    const el = this.buildWindow(app, id);
    app.root = $('.win-content', el);
    app.root.innerHTML = app.render();
    app.mount();

    const btn = this.buildTaskButton(app, id);

    const offset = this.entries.size * 30;
    el.style.left = Math.min(130 + offset, Math.max(0, window.innerWidth - 320)) + 'px';
    el.style.top = 50 + offset + 'px';

    this.container.appendChild(el);

    // Optional mittig auf dem Desktop (static center = true), erst nach dem Einhaengen messbar
    if (AppClass.center) {
      el.style.left = Math.max(0, (this.container.clientWidth - el.offsetWidth) / 2) + 'px';
      el.style.top = Math.max(0, (this.container.clientHeight - 76 - el.offsetHeight) / 2) + 'px';
    }

    this.entries.set(id, { app, el, btn, minimized: false });
    this.focus(id);
    return app;
  }

  focus(id) {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.minimized = false;
    entry.el.classList.remove('minimized');
    this.activeId = id;
    entry.el.style.zIndex = ++this.z;
    this.refresh();
  }

  minimize(id) {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.minimized = true;
    entry.el.classList.add('minimized');
    if (this.activeId === id) this.focusTopmost();
    else this.refresh();
  }

  toggleMaximize(id) {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.el.classList.toggle('maximized');
    $('.maximize', entry.el).textContent = entry.el.classList.contains('maximized') ? '❐' : '☐';
    this.focus(id);
  }

  setTitle(id, text) {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.app.title = text;
    $('.win-name', entry.el).textContent = text;
    entry.btn.title = text;
  }

  close(id) {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.app.unmount();
    entry.el.remove();
    entry.btn.remove();
    this.entries.delete(id);
    if (this.activeId === id) this.focusTopmost();
  }

  closeAll() {
    [...this.entries.keys()].forEach((id) => this.close(id));
    this.activeId = null;
  }

  // ---- intern ----

  refresh() {
    this.entries.forEach((entry, id) => {
      const isActive = id === this.activeId && !entry.minimized;
      entry.el.classList.toggle('focused', isActive);
      entry.btn.classList.toggle('active', isActive);
    });
  }

  /** Fokus an das oberste noch sichtbare Fenster geben. */
  focusTopmost() {
    let topId = null;
    let topZ = -1;
    this.entries.forEach((entry, id) => {
      const z = Number(entry.el.style.zIndex) || 0;
      if (!entry.minimized && z > topZ) { topZ = z; topId = id; }
    });
    this.activeId = topId;
    this.refresh();
  }

  buildWindow(app, id) {
    const C = app.constructor;
    const el = document.createElement('div');
    el.className = 'win';
    el.style.setProperty('--w', (C.width ?? 460) + 'px');
    if (C.height) el.style.height = C.height + 'px';
    if (C.flush) el.classList.add('flush');

    el.innerHTML = `
      <div class="win-title">
        <span class="win-icon">${C.icon}</span>
        <span class="win-name"></span>
        <span class="win-ctl">
          <button class="minimize" aria-label="Minimieren">&#8211;</button>
          <button class="maximize" aria-label="Maximieren">&#9744;</button>
          <button class="close" aria-label="Schließen">&#10005;</button>
        </span>
      </div>
      <div class="win-content"></div>
      ${['n', 's', 'e', 'w', 'ne', 'nw', 'sw'].map((d) => `<div class="rz rz-${d}" data-dir="${d}" aria-hidden="true"></div>`).join('')}
      <div class="rz resize-grip" data-dir="se" title="Größe ändern" aria-hidden="true"></div>`;

    $('.win-name', el).textContent = app.title;

    el.addEventListener('pointerdown', () => this.focus(id));
    $('.minimize', el).addEventListener('click', () => this.minimize(id));
    $('.maximize', el).addEventListener('click', () => this.toggleMaximize(id));
    $('.close', el).addEventListener('click', () => this.close(id));
    $('.win-title', el).addEventListener('dblclick', (e) => {
      if (!e.target.closest('button')) this.toggleMaximize(id);
    });

    makeDraggable(el, $('.win-title', el), { hasMaximized: () => el.classList.contains('maximized') });
    makeResizable(el, this.container);

    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.focus(id);

      const target = e.target;
      const inTitle = !!target.closest('.win-title');
      const appItems = app.contextMenuItems?.(e.clientX, e.clientY, target) ?? [];

      if (inTitle) {
        const items = [
          ...(appItems?.length ? [...appItems, '---'] : []),
          { label: 'Minimieren', onClick: () => this.minimize(id) },
          { label: 'Maximieren / Wiederherstellen', onClick: () => this.toggleMaximize(id) },
          { label: 'Schließen', onClick: () => this.close(id) },
        ];
        this.contextMenu?.open({ x: e.clientX, y: e.clientY, items });
        return;
      }

      if (appItems?.length) {
        this.contextMenu?.open({ x: e.clientX, y: e.clientY, items: appItems });
        return;
      }

      this.contextMenu?.close();
    });

    return el;
  }

  buildTaskButton(app, id) {
    const btn = document.createElement('button');
    btn.className = 'tb-btn open';
    btn.title = app.title;
    btn.innerHTML = app.constructor.icon;
    btn.addEventListener('click', () => {
      const entry = this.entries.get(id);
      // Aktives Fenster -> minimieren, sonst nach vorne holen
      if (id === this.activeId && !entry.minimized) this.minimize(id);
      else this.focus(id);
    });
    this.taskbar.appendChild(btn);
    return btn;
  }
}
