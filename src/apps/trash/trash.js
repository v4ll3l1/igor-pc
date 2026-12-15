import { AppWindow } from '../../ui/AppWindow.js';
import { TRASH } from '../../igor/index.js';
import { iconFor } from '../../os/filesystem.js';
import { restoreFromTrash } from '../../os/trash.js';
import { esc } from '../../utils.js';
import './trash.css';

export class Trash extends AppWindow {
  static id = 'trash';
  static title = 'Papierkorb';
  // Voll/leer per CSS-Klasse "trash-full" am body, siehe trash.css und os/trash.js
  static icon = '<i class="trash-ico" aria-hidden="true">🗑️</i>';
  static width = 560;
  static height = 320;

  constructor(manager) {
    super(manager);
    this.selected = 0;
    this.message = '';
  }

  render() {
    return `<div class="tr"></div>`;
  }

  mount() {
    const wrap = this.$('.tr');
    wrap.addEventListener('click', (e) => {
      const row = e.target.closest('.tr-row');
      if (row) {
        this.selected = Number(row.dataset.i);
        this.message = '';
        this.draw();
        return;
      }
      if (e.target.closest('.tr-restore')) this.restoreSelected();
    });
    wrap.addEventListener('dblclick', (e) => {
      if (e.target.closest('.tr-row')) this.restoreSelected();
    });
    this.draw();
  }

  restoreSelected() {
    const entry = restoreFromTrash(this.selected);
    if (!entry) return;
    this.message = `„${entry.node.name}“ wurde nach ${['Igor', ...entry.origin].join('/')} wiederhergestellt.`;
    this.selected = 0;
    this.draw();
  }

  draw() {
    const wrap = this.$('.tr');

    if (!TRASH.length) {
      wrap.innerHTML = `
        <div class="empty-state"><span>&#128465;&#65039;</span>Der Papierkorb ist leer.</div>
        ${this.message ? `<div class="tr-msg">${esc(this.message)}</div>` : ''}`;
      return;
    }

    wrap.innerHTML = `
      <div class="tr-bar">
        <button class="tr-restore">&#8634; Wiederherstellen</button>
        <span class="tr-count">${TRASH.length === 1 ? '1 Element' : `${TRASH.length} Elemente`}</span>
      </div>
      <table class="tr-table">
        <thead>
          <tr><th>Name</th><th>Ursprünglicher Ort</th><th>Gelöscht am</th><th>Größe</th></tr>
        </thead>
        <tbody>
          ${TRASH.map((entry, i) => `
            <tr class="tr-row${i === this.selected ? ' sel' : ''}" data-i="${i}">
              <td><span class="tr-ico">${iconFor(entry.node)}</span>${esc(entry.node.name)}</td>
              <td>${esc(['Igor', ...entry.origin].join('/'))}</td>
              <td>${esc(entry.deleted)}</td>
              <td>${esc(entry.node.size ?? '')}</td>
            </tr>`).join('')}
        </tbody>
      </table>
      ${this.message ? `<div class="tr-msg">${esc(this.message)}</div>` : ''}`;
  }

  contextMenuItems(_x, _y, target) {
    const row = target.closest('.tr-row');
    if (!row) return null;
    return [{
      label: 'Wiederherstellen',
      onClick: () => { this.selected = Number(row.dataset.i); this.restoreSelected(); },
    }];
  }
}
