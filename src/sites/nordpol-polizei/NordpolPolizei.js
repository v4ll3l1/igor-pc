import { Website } from '../Website.js';
import { esc } from '../../utils.js';
import css from './nordpol-polizei.css?inline';

// ============================================================
//  Ermittlungsbericht: Formular fuer die Gruppen, Ergebnis als Text
//  zum Kopieren (Discord) oder als .txt-Datei fuer die Spielleitung.
//
//  Fragen anpassen: einfach QUESTIONS bearbeiten. Reihenfolge hier =
//  Reihenfolge im Formular und im Bericht.
//  type: 'text' = eine Zeile, 'textarea' = mehrere Zeilen
//  Achtung: keine Loesungen in Platzhalter-Texte schreiben.
// ============================================================

const TEAM = [
  { id: 'gruppe', label: 'Gruppe (Nr.)', short: 'Gruppe', required: true, placeholder: 'z. B. 3' },
  { id: 'gruppenname', label: 'Gruppenname', short: 'Gruppenname', required: true },
  { id: 'club', label: 'Club', short: 'Club', required: true },
  { id: 'ermittler', label: 'Ermittelnde', short: 'Ermittelnde', placeholder: 'Name 1, Name 2, …' },
  { id: 'kontakt', label: 'Kontakt (Discord-Name)', short: 'Kontakt' },
];

const QUESTIONS = [
  { id: 'opfer', label: 'Wer ist das Opfer?', type: 'text' },
  { id: 'taeter', label: 'Wer ist der Täter oder die Täterin?', type: 'text' },
  { id: 'tatort', label: 'Wo fand die Tat statt?', type: 'text' },
  { id: 'tatzeit', label: 'Wann fand die Tat statt?', type: 'text' },
  { id: 'tatwaffe', label: 'Womit wurde die Tat begangen?', type: 'text' },
  { id: 'motiv', label: 'Was war das Motiv?', type: 'textarea' },
  { id: 'ablauf', label: 'Wie lief die Tat ab?', type: 'textarea' },
  { id: 'beweise', label: 'Welche Beweise stützen eure Lösung?', type: 'textarea' },
];

const STORAGE_KEY = 'igor-report-draft';
const DISCORD_LIMIT = 2000; // Zeichenlimit einer Discord-Nachricht ohne Nitro
const LINE = '═'.repeat(46);

const inputHtml = (f, type = 'text') => (type === 'textarea'
  ? `<textarea name="${f.id}" rows="3"></textarea>`
  : `<input name="${f.id}" type="text" autocomplete="off" placeholder="${esc(f.placeholder ?? '')}">`);

const indent = (text) => (text || '(keine Angabe)').split('\n').map((l) => `    ${l}`).join('\n');

/** Dateiname ohne Umlaute und Sonderzeichen. */
const slug = (s) => s.toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function buildReport(v) {
  const stamp = new Date().toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
  const caseNo = `NP-2026-G${v.gruppe.replace(/\s+/g, '').toUpperCase().padStart(2, '0')}`;

  return [
    LINE,
    '  POLIZEI NORDPOL · ERMITTLUNGSBERICHT',
    `  Aktenzeichen: ${caseNo}`,
    LINE,
    `Erstellt: ${stamp}`,
    '',
    'ERMITTLUNGSTEAM',
    ...TEAM.map((f) => `  ${`${f.short}:`.padEnd(14)}${v[f.id] || '–'}`),
    '',
    'ANGABEN ZUM FALL',
    ...QUESTIONS.flatMap((q, i) => [`${String(i + 1).padStart(2)}. ${q.label}`, indent(v[q.id]), '']),
    LINE,
    `  gez. ${v.gruppenname} (${v.club})`,
    LINE,
  ].join('\n');
}

const forDiscord = (report) => `\`\`\`\n${report}\n\`\`\``;

export class NordpolPolizei extends Website {
  static domain = 'polizei-nordpol.de';
  static title = 'Polizei Nordpol';
  static icon = '🚓';
  static styles = css;

  pages() {
    return {
      '/': {
        title: 'Online-Wache',
        html: `
          <header class="np-head">
            <div class="np-badge">🚓</div>
            <div>
              <div class="np-org">Polizei Nordpol</div>
              <div class="np-sub">Online-Wache · Abteilung Weihnachtsdelikte</div>
            </div>
          </header>

          <main class="np-main">
            <h1>Ermittlungsbericht einreichen</h1>
            <p class="np-intro">
              Füllt den Bericht als Gruppe aus. Am Ende könnt ihr ihn kopieren oder als Datei speichern
              und an die Spielleitung schicken, zum Beispiel per Discord.
            </p>

            <form class="np-form" novalidate>
              <fieldset>
                <legend>1 · Ermittlungsteam</legend>
                <div class="np-grid">
                  ${TEAM.map((f) => `
                    <label class="np-field" data-field="${f.id}">
                      <span class="np-label">${esc(f.label)}${f.required ? ' <em>*</em>' : ''}</span>
                      ${inputHtml(f)}
                    </label>`).join('')}
                </div>
              </fieldset>

              <fieldset>
                <legend>2 · Angaben zum Fall</legend>
                ${QUESTIONS.map((q, i) => `
                  <label class="np-field" data-field="${q.id}">
                    <span class="np-label"><b>${i + 1}.</b> ${esc(q.label)}</span>
                    ${inputHtml(q, q.type)}
                  </label>`).join('')}
              </fieldset>

              <p class="np-error" data-error hidden></p>

              <div class="np-actions">
                <button type="button" class="np-btn primary" data-act="build">Bericht erstellen</button>
                <button type="button" class="np-btn ghost" data-act="reset">Formular leeren</button>
                <span class="np-hint" data-saved></span>
              </div>
            </form>

            <section class="np-report" data-report hidden>
              <h2>Fertiger Bericht</h2>
              <pre data-report-text></pre>
              <div class="np-actions">
                <button type="button" class="np-btn primary" data-act="copy">Für Discord kopieren</button>
                <button type="button" class="np-btn" data-act="download">Als .txt herunterladen</button>
                <span class="np-hint" data-copy-info></span>
              </div>
              <p class="np-warn" data-too-long hidden>
                Der Bericht ist länger als eine Discord-Nachricht (${DISCORD_LIMIT} Zeichen).
                Schickt ihn bitte als .txt-Datei.
              </p>
            </section>
          </main>

          <footer class="np-foot">Polizei Nordpol · Notruf 110 · auch an Heiligabend erreichbar</footer>`,
      },
    };
  }

  mount() {
    this.form = this.$('.np-form');
    this.reportText = '';
    this.restore();

    this.form.addEventListener('input', () => {
      this.save();
      this.$('[data-report]').hidden = true; // Bericht ist nach Aenderungen veraltet
    });

    const actions = {
      build: () => this.build(),
      reset: () => this.reset(),
      copy: () => this.copy(),
      download: () => this.download(),
    };
    this.$$('[data-act]').forEach((btn) => btn.addEventListener('click', () => actions[btn.dataset.act]()));
  }

  values() {
    const data = new FormData(this.form);
    return Object.fromEntries([...TEAM, ...QUESTIONS].map((f) => [f.id, String(data.get(f.id) ?? '').trim()]));
  }

  // ---- Entwurf im Browser merken ----

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.values()));
      this.$('[data-saved]').textContent = 'Entwurf gespeichert';
    } catch {
      this.$('[data-saved]').textContent = '';
    }
  }

  restore() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {}; } catch { /* leer */ }
    for (const [name, value] of Object.entries(saved)) {
      const el = this.form.elements.namedItem(name);
      if (el && typeof value === 'string') el.value = value;
    }
  }

  reset() {
    const btn = this.$('[data-act="reset"]');
    if (!this.resetArmed) {
      // Erst beim zweiten Klick wirklich loeschen
      this.resetArmed = true;
      btn.textContent = 'Wirklich alles löschen?';
      btn.classList.add('danger');
      clearTimeout(this.resetTimer);
      this.resetTimer = setTimeout(() => {
        this.resetArmed = false;
        btn.textContent = 'Formular leeren';
        btn.classList.remove('danger');
      }, 3000);
      return;
    }

    clearTimeout(this.resetTimer);
    this.resetArmed = false;
    btn.textContent = 'Formular leeren';
    btn.classList.remove('danger');
    this.form.reset();
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignorieren */ }
    this.$('[data-saved]').textContent = '';
    this.$('[data-error]').hidden = true;
    this.$('[data-report]').hidden = true;
    this.$$('.np-field.invalid').forEach((el) => el.classList.remove('invalid'));
  }

  // ---- Bericht ----

  build() {
    const v = this.values();
    const missing = TEAM.filter((f) => f.required && !v[f.id]);

    this.$$('.np-field').forEach((el) =>
      el.classList.toggle('invalid', missing.some((f) => f.id === el.dataset.field)));

    const error = this.$('[data-error]');
    if (missing.length) {
      error.textContent = `Bitte noch ausfüllen: ${missing.map((f) => f.label).join(', ')}`;
      error.hidden = false;
      this.form.elements.namedItem(missing[0].id)?.focus();
      return;
    }
    error.hidden = true;

    this.reportText = buildReport(v);
    this.$('[data-report-text]').textContent = this.reportText;
    this.$('[data-copy-info]').textContent = '';
    this.$('[data-too-long]').hidden = forDiscord(this.reportText).length <= DISCORD_LIMIT;

    const report = this.$('[data-report]');
    report.hidden = false;
    report.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async copy() {
    const text = forDiscord(this.reportText);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = copyFallback(text); // z. B. ohne https im lokalen Netz
    }
    this.$('[data-copy-info]').textContent = ok
      ? '✓ Kopiert – jetzt in Discord einfügen (Strg+V)'
      : 'Kopieren nicht möglich – bitte den Text oben markieren und kopieren.';
  }

  download() {
    const v = this.values();
    const name = ['ermittlungsbericht', `gruppe-${slug(v.gruppe)}`, slug(v.gruppenname)].filter(Boolean).join('_');
    // BOM, damit Umlaute auch in aelteren Windows-Editoren richtig angezeigt werden
    const blob = new Blob(['\ufeff', this.reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    // Nicht ins Shadow DOM haengen, sonst faengt der Browser-Klickhandler den Link ab
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

function copyFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove();
  return ok;
}
