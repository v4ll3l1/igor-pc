const SEP = '---';

const isSep = (item) => item === SEP || item?.separator;

const normItems = (items) => {
  const out = [];
  for (const item of items ?? []) {
    if (!item) continue;
    if (isSep(item)) out.push({ separator: true });
    else if (item.label && typeof item.onClick === 'function') {
      out.push({ label: item.label, onClick: item.onClick, disabled: !!item.disabled });
    }
  }
  // keine Separatoren am Anfang/Ende oder doppelt
  return out
    .filter((item, i, arr) => !(item.separator && (i === 0 || i === arr.length - 1 || arr[i - 1].separator)));
};

export class ContextMenu {
  constructor() {
    this.el = document.createElement('div');
    this.el.className = 'ctx-menu';
    this.el.hidden = true;
    document.body.appendChild(this.el);

    this.isOpen = false;

    document.addEventListener('pointerdown', (e) => {
      if (!this.isOpen) return;
      if (!this.el.contains(e.target)) this.close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
    window.addEventListener('blur', () => this.close());
  }

  open({ x, y, items }) {
    const normalized = normItems(items);
    if (!normalized.length) return;

    this.el.innerHTML = normalized.map((item, i) => {
      if (item.separator) return '<div class="ctx-sep" role="separator"></div>';
      return `<button class="ctx-item" data-i="${i}" ${item.disabled ? 'disabled' : ''}>${item.label}</button>`;
    }).join('');

    this.el.querySelectorAll('.ctx-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = normalized[Number(btn.dataset.i)];
        if (!item || item.disabled) return;
        this.close();
        item.onClick();
      });
    });

    this.el.hidden = false;
    this.isOpen = true;
    this.place(x, y);
  }

  place(x, y) {
    const pad = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    this.el.style.left = '0px';
    this.el.style.top = '0px';
    const r = this.el.getBoundingClientRect();

    const left = Math.max(pad, Math.min(x, vw - r.width - pad));
    const top = Math.max(pad, Math.min(y, vh - r.height - pad));

    this.el.style.left = left + 'px';
    this.el.style.top = top + 'px';
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.el.hidden = true;
    this.el.innerHTML = '';
  }
}
