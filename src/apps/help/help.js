import { AppWindow } from '../../ui/AppWindow.js';
import './help.css';

// Schritte der Anleitung. Bewusst allgemein gehalten: keine Hinweise auf Raetsel.
// text ist HTML (nur feste Texte von hier, nichts von Spielern).
const STEPS = [
  {
    icon: '👋',
    title: 'Willkommen auf Igors PC!',
    text: `
      <p>Hier kannst du dich frei umsehen: Dateien öffnen, Bilder anschauen,
      im Kalender stöbern oder im Browser surfen.</p>
      <p><b>Keine Sorge:</b> Du kannst nichts kaputt machen.</p>
      <p>Diese kurze Anleitung zeigt dir in einer Minute, wie alles funktioniert.
      Mit <b>Weiter</b> geht es zum nächsten Schritt.</p>`,
  },
  {
    icon: '🖱️',
    title: 'Programme öffnen',
    text: `
      <p><b>Klicke auf ein Symbol</b> links auf dem Desktop, um ein Programm zu öffnen.</p>
      <p>Alle Programme findest du auch im <b>Startmenü</b>: unten in der Leiste auf das Symbol
      mit den <b>vier Quadraten</b> klicken. Dort gibt es auch eine Suche.</p>`,
  },
  {
    icon: '🪟',
    title: 'Fenster verschieben',
    text: `
      <p>Halte die <b>Titelleiste</b> (der oberste Streifen eines Fensters) mit der linken
      Maustaste gedrückt und ziehe das Fenster an eine andere Stelle.</p>
      <p class="hp-try">Probier es gleich mit diesem Fenster aus!</p>
      <ul class="hp-keys">
        <li><kbd>–</kbd> Fenster ausblenden (es bleibt unten in der Leiste)</li>
        <li><kbd>☐</kbd> Vollbild an und aus (geht auch per Doppelklick auf die Titelleiste)</li>
        <li><kbd>✕</kbd> Fenster schließen</li>
      </ul>`,
  },
  {
    icon: '↔️',
    title: 'Fenstergröße ändern',
    text: `
      <p>Fahre mit der Maus an den <b>Rand</b> oder in eine <b>Ecke</b> eines Fensters,
      bis der Mauszeiger zu einem Doppelpfeil wird.</p>
      <p>Dann Maustaste gedrückt halten und ziehen: Das Fenster wird größer oder kleiner.</p>
      <p class="hp-try">Probier es mit diesem Fenster aus!</p>`,
  },
  {
    icon: '👆',
    title: 'Doppelklick',
    text: `
      <p>Ein <b>Doppelklick</b> heißt: zweimal schnell hintereinander mit der linken Maustaste klicken.</p>
      <ul class="hp-keys">
        <li><b>Dateien:</b> ein Klick wählt aus, ein Doppelklick öffnet. Textdateien öffnen sich im Editor.</li>
        <li><b>Galerie:</b> ein Doppelklick zeigt das Bild groß an.</li>
      </ul>`,
  },
  {
    icon: '📋',
    title: 'Rechtsklick',
    text: `
      <p>Ein Klick mit der <b>rechten Maustaste</b> öffnet ein kleines Menü mit weiteren Aktionen.</p>
      <p>Das klappt zum Beispiel bei Dateien, Bildern und der Titelleiste eines Fensters.</p>`,
  },
  {
    icon: '⌨️',
    title: 'Leiste & Tastatur',
    text: `
      <p>Unten in der <b>Leiste</b> siehst du alle offenen Fenster. Ein Klick darauf holt
      ein Fenster nach vorne oder blendet es aus.</p>
      <ul class="hp-keys">
        <li><kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> <kbd>↓</kbd> durch Dateien und Bilder blättern</li>
        <li><kbd>Enter</kbd> öffnen</li>
        <li><kbd>Esc</kbd> Bildansicht oder Menüs schließen</li>
      </ul>`,
  },
  {
    icon: '🔎',
    title: 'Los geht\'s!',
    text: `
      <p>Schau dir alles in Ruhe an.</p>
      <p>Euren <b>Ermittlungsbericht</b> reicht ihr am Ende im <b>Browser</b>
      bei der <b>Polizei Nordpol</b> ein.</p>
      <p>Diese Anleitung findest du jederzeit wieder unter <b>Hilfe</b> auf dem Desktop
      oder im Startmenü.</p>`,
  },
];

/** Kurze Einfuehrung in die Bedienung. Oeffnet sich nach jedem Login automatisch. */
export class Help extends AppWindow {
  static id = 'help';
  static title = 'Erste Schritte';
  static label = 'Hilfe';
  static icon = '❓';
  static width = 540;
  static height = 400;
  static flush = true;
  static center = true;

  constructor(manager) {
    super(manager);
    this.step = 0;
  }

  render() {
    return `
      <div class="hp">
        <div class="hp-step"></div>
        <div class="hp-foot">
          <button class="hp-btn" data-act="prev">Zurück</button>
          <div class="hp-dots"></div>
          <button class="hp-btn primary" data-act="next"></button>
        </div>
      </div>`;
  }

  mount() {
    this.$('[data-act="prev"]').addEventListener('click', () => this.go(this.step - 1));
    this.$('[data-act="next"]').addEventListener('click', () => {
      if (this.step === STEPS.length - 1) this.close();
      else this.go(this.step + 1);
    });
    this.$('.hp-dots').addEventListener('click', (e) => {
      const dot = e.target.closest('[data-step]');
      if (dot) this.go(Number(dot.dataset.step));
    });
    this.root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') this.go(this.step + 1);
      if (e.key === 'ArrowLeft') this.go(this.step - 1);
    });
    this.draw();
  }

  go(step) {
    this.step = Math.max(0, Math.min(step, STEPS.length - 1));
    this.draw();
  }

  draw() {
    const s = STEPS[this.step];
    const last = this.step === STEPS.length - 1;

    this.$('.hp-step').innerHTML = `
      <div class="hp-icon">${s.icon}</div>
      <h2 class="hp-title">${s.title}</h2>
      <div class="hp-text">${s.text}</div>`;

    this.$('.hp-dots').innerHTML = STEPS.map((_, i) => `
      <button class="hp-dot${i === this.step ? ' active' : ''}" data-step="${i}"
              aria-label="Schritt ${i + 1} von ${STEPS.length}"></button>`).join('');

    this.$('[data-act="prev"]').disabled = this.step === 0;
    this.$('[data-act="next"]').textContent = last ? 'Los geht\'s!' : 'Weiter';
    this.$('[data-act="next"]').focus({ preventScroll: true });
  }
}
