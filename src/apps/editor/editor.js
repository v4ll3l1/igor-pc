import { AppWindow } from '../../ui/AppWindow.js';
import { findNode } from '../../igor/index.js';
import './editor.css';

export const isTextFile = (node) => node?.type === 'file' && node.kind === 'text';

/**
 * Einfacher Texteditor. Zeigt Textdateien aus Igors Dateisystem an.
 * Schreibgeschuetzt, damit Spieler Hinweise nicht versehentlich veraendern.
 * Oeffnen nur ueber die Datei-App (Doppelklick, Enter, Kontextmenue, Vorschau-Button).
 */
export class Editor extends AppWindow {
  static id = 'editor';
  static title = 'Editor';
  static label = 'Editor';
  static icon = '🗒️';
  static width = 720;
  static height = 480;
  static flush = true;

  constructor(manager) {
    super(manager);
    this.path = null;
  }

  render() {
    return `
      <div class="ed no-file">
        <div class="ed-body">
          <div class="ed-gutter" aria-hidden="true"></div>
          <textarea class="ed-text" readonly spellcheck="false" wrap="off" aria-label="Dateiinhalt"></textarea>
          <div class="ed-empty">
            Keine Datei geöffnet.<br>
            Öffne eine Textdatei in „Dateien“.
          </div>
        </div>
        <div class="ed-status">
          <span class="ed-pos"></span>
          <span class="ed-info"></span>
          <span>UTF-8</span>
          <span>Schreibgeschützt</span>
        </div>
      </div>`;
  }

  mount() {
    this.ed = this.$('.ed');
    this.text = this.$('.ed-text');
    this.gutter = this.$('.ed-gutter');

    this.text.addEventListener('scroll', () => { this.gutter.scrollTop = this.text.scrollTop; });
    ['keyup', 'mouseup', 'select', 'focus'].forEach((ev) => this.text.addEventListener(ev, () => this.updatePos()));

    this.show();
  }

  /** Von aussen aufrufbar, z. B. aus der Datei-App. */
  openFile(path) {
    this.path = [...path];
    if (!this.root) return;
    this.show();
    this.text.focus({ preventScroll: true });
  }

  show() {
    const node = this.path && findNode(this.path);

    if (!isTextFile(node)) {
      this.path = null;
      this.ed.classList.add('no-file');
      this.text.value = '';
      this.gutter.innerHTML = '';
      this.setTitle(Editor.title);
      this.$('.ed-pos').textContent = '';
      this.$('.ed-info').textContent = '';
      return;
    }

    const content = node.content ?? '';
    const lines = content.split('\n');

    this.ed.classList.remove('no-file');
    this.text.value = content;
    this.gutter.innerHTML = lines.map((_, i) => `<div>${i + 1}</div>`).join('');
    this.text.scrollTop = 0;
    this.text.scrollLeft = 0;
    this.text.setSelectionRange(0, 0);
    this.setTitle(`${node.name} – Editor`);
    this.$('.ed-info').textContent = `${lines.length} Zeilen · ${[...content].length} Zeichen`;
    this.updatePos();
  }

  updatePos() {
    if (!this.path) return;
    const offset = this.text.selectionStart ?? 0;
    const before = this.text.value.slice(0, offset);
    const line = before.split('\n').length;
    const col = offset - before.lastIndexOf('\n');
    this.$('.ed-pos').textContent = `Zeile ${line}, Spalte ${col}`;
  }
}
