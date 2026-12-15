import { AppWindow } from '../../ui/AppWindow.js';
import { esc } from '../../utils.js';
import './timetracking.css';

const DAY = '18.12.2026';
const WEEK = 'KW 51 · 14.12.–18.12.2026';
const SHIFT = 'Regelarbeitszeit 08:00–17:00';

const PERIODS = [
  { id: 'today', label: 'Heute' },
  { id: 'week', label: 'Woche' },
  { id: 'anomalies', label: 'Auffälligkeiten' },
];

// Optional als 5. Argument: { warn: true } zeigt in der Status-Spalte ein ⚠ statt OK.
const row = (card, name, action, time, flags = {}) => ({ card, name, action, time, ...flags });

// Terminal 02 = Export des Teams (Originaldaten, nicht veraendern).
// Terminal 01/03 = neutrale Fuelldaten, damit die Anlage glaubwuerdig wirkt.
const TERMINALS = [
  {
    id: 't01',
    name: 'Terminal 01',
    location: 'Lager / Haupteingang',
    day: [
      row('0105', 'Tinsel', 'EIN', '07:41'),
      row('0102', 'Jingle', 'EIN', '07:46'),
      row('0101', 'Holly', 'EIN', '07:52'),
      row('0104', 'Sprout', 'EIN', '07:58'),
      row('0103', 'Bramble', 'EIN', '08:03'),
      row('0105', 'Tinsel', 'AUS', '16:51'),
      row('0102', 'Jingle', 'AUS', '16:57'),
      row('0101', 'Holly', 'AUS', '17:00'),
      row('0104', 'Sprout', 'AUS', '17:04'),
      row('0103', 'Bramble', 'AUS', '17:09'),
    ],
    week: [
      { card: '0101', name: 'Holly', shifts: 5, ins: 5, total: '45:21 h', balance: '+00:21 h' },
      { card: '0102', name: 'Jingle', shifts: 5, ins: 5, total: '45:47 h', balance: '+00:47 h' },
      { card: '0103', name: 'Bramble', shifts: 4, ins: 4, total: '36:12 h', balance: '-08:48 h' },
      { card: '0104', name: 'Sprout', shifts: 5, ins: 5, total: '45:19 h', balance: '+00:19 h' },
      { card: '0105', name: 'Tinsel', shifts: 5, ins: 5, total: '46:02 h', balance: '+01:02 h' },
    ],
    notes: [],
  },
  {
    id: 't02',
    name: 'Terminal 02',
    location: 'Werkstatt',
    day: [
      row('0206', 'Hans', 'EIN', '07:48'),
      row('0207', 'Grimmel', 'EIN', '07:50'),
      row('0201', 'Evee', 'EIN', '07:53'),
      row('0208', 'Crackle', 'EIN', '07:55'),
      row('0202', 'Pickle', 'EIN', '07:57'),
      row('0209', 'Frosty', 'EIN', '07:59'),
      row('0203', 'Meraki', 'EIN', '08:01'),
      row('0205', 'Gable', 'EIN', '08:02'),
      row('0210', 'Crumble', 'EIN', '08:04'),
      row('0204', 'Schnüffler', 'EIN', '08:05'),
      row('0208', 'Crackle', 'EIN', '14:20', { warn: true }),
      row('0206', 'Hans', 'AUS', '16:58'),
      row('0208', 'Crackle', 'AUS', '16:58'),
      row('0209', 'Frosty', 'AUS', '16:59'),
      row('0201', 'Evee', 'AUS', '17:00'),
      row('0207', 'Grimmel', 'AUS', '17:01'),
      row('0208', 'Crackle', 'AUS', '17:02', { warn: true }),
      row('0202', 'Pickle', 'AUS', '17:03'),
      row('0203', 'Meraki', 'AUS', '17:04'),
      row('0205', 'Gable', 'AUS', '17:05'),
      row('0210', 'Crumble', 'AUS', '17:06'),
      row('0204', 'Schnüffler', 'AUS', '17:08'),
    ],
    week: [
      { card: '0201', name: 'Evee', shifts: 5, ins: 5, total: '45:30 h', balance: '+00:30 h' },
      { card: '0202', name: 'Pickle', shifts: 5, ins: 5, total: '45:28 h', balance: '+00:28 h' },
      { card: '0203', name: 'Meraki', shifts: 5, ins: 5, total: '45:11 h', balance: '+00:11 h' },
      { card: '0204', name: 'Schnüffler', shifts: 5, ins: 5, total: '45:13 h', balance: '+00:13 h' },
      { card: '0205', name: 'Gable', shifts: 5, ins: 5, total: '45:09 h', balance: '+00:09 h' },
      { card: '0206', name: 'Hans', shifts: 5, ins: 5, total: '45:52 h', balance: '+00:52 h' },
      { card: '0207', name: 'Grimmel', shifts: 5, ins: 5, total: '45:41 h', balance: '+00:41 h' },
      { card: '0208', name: 'Crackle', shifts: 5, ins: 6, total: '45:39 h', balance: '+00:39 h' },
      { card: '0209', name: 'Frosty', shifts: 5, ins: 5, total: '45:44 h', balance: '+00:44 h' },
      { card: '0210', name: 'Crumble', shifts: 5, ins: 5, total: '45:04 h', balance: '+00:04 h' },
    ],
    notes: [
      'Karte ...-- zweimal EIN ohne AUS dazwischen',
      '10 Karten aktiv, 11 EIN-Buchungen',
    ],
  },
  {
    id: 't03',
    name: 'Terminal 03',
    location: 'Rentierstall',
    day: [
      row('0302', 'Pepper', 'EIN', '06:30'),
      row('0301', 'Twinkle', 'EIN', '06:34'),
      row('0303', 'Sugarplum', 'EIN', '07:58'),
      row('0302', 'Pepper', 'AUS', '15:31'),
      row('0301', 'Twinkle', 'AUS', '15:36'),
      row('0303', 'Sugarplum', 'AUS', '17:02'),
    ],
    week: [
      { card: '0301', name: 'Twinkle', shifts: 5, ins: 5, total: '45:08 h', balance: '+00:08 h' },
      { card: '0302', name: 'Pepper', shifts: 5, ins: 5, total: '45:05 h', balance: '+00:05 h' },
      { card: '0303', name: 'Sugarplum', shifts: 5, ins: 5, total: '45:17 h', balance: '+00:17 h' },
    ],
    notes: [],
  },
];

const DEFAULT_TERMINAL = 't02';

export class TimeTracking extends AppWindow {
  static id = 'timetracking';
  static title = 'Zeiterfassung';
  static label = 'Zeiterfassung';
  static icon = '🕒';
  static width = 900;
  static height = 560;

  constructor(manager) {
    super(manager);
    this.period = 'today';
    this.terminalId = DEFAULT_TERMINAL;
  }

  get terminal() {
    return TERMINALS.find((t) => t.id === this.terminalId) ?? TERMINALS[0];
  }

  render() {
    return `
      <div class="tt">
        <div class="tt-head">
          <div>
            <div class="tt-title"></div>
            <div class="tt-sub"></div>
          </div>
          <div class="tt-filters">
            <label class="tt-field">
              <span>Zeitraum</span>
              <select class="tt-select" data-filter="period">
                ${PERIODS.map((p) => `<option value="${p.id}">${esc(p.label)}</option>`).join('')}
              </select>
            </label>
            <label class="tt-field">
              <span>Terminal</span>
              <select class="tt-select" data-filter="terminal">
                ${TERMINALS.map((t) => `<option value="${t.id}">${esc(`${t.name} · ${t.location}`)}</option>`).join('')}
              </select>
            </label>
          </div>
        </div>
        <div class="tt-content">
          <div class="tt-scroll"></div>
        </div>
        <div class="tt-status"></div>
      </div>`;
  }

  mount() {
    const periodSel = this.$('[data-filter="period"]');
    const terminalSel = this.$('[data-filter="terminal"]');
    periodSel.value = this.period;
    terminalSel.value = this.terminalId;

    periodSel.addEventListener('change', () => { this.period = periodSel.value; this.draw(); });
    terminalSel.addEventListener('change', () => { this.terminalId = terminalSel.value; this.draw(); });

    this.draw();
  }

  draw() {
    const t = this.terminal;
    const isWeek = this.period === 'week';

    this.$('.tt-title').textContent = `NORDPOL-WERKSTATT · ZEITERFASSUNG · ${t.name.toUpperCase()}`;
    this.$('.tt-sub').textContent = isWeek
      ? `Wochenübersicht: ${WEEK} · ${SHIFT}`
      : `Export Tagesprotokoll: ${DAY} · ${SHIFT}`;

    const wrap = this.$('.tt-scroll');
    const status = this.$('.tt-status');

    if (this.period === 'today') {
      wrap.innerHTML = this.renderDay(t);
      const ins = t.day.filter((r) => r.action === 'EIN').length;
      const cards = new Set(t.day.map((r) => r.card)).size;
      status.textContent = `${t.day.length} Buchungen · ${cards} Karten aktiv · ${ins} EIN-Buchungen`;
    } else if (isWeek) {
      wrap.innerHTML = this.renderWeek(t);
      status.textContent = `${t.week.length} Mitarbeiter · Sollzeit 45:00 h`;
    } else {
      wrap.innerHTML = this.renderAnomalies(t);
      status.textContent = `${t.notes.length} Hinweis(e) · ${t.name}`;
    }
  }

  renderDay(t) {
    if (!t.day.length) return this.empty(t);
    return `
      <table class="tt-table">
        <thead>
          <tr><th>Karte</th><th>Name</th><th>Buchung</th><th>Uhrzeit</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${t.day.map((r) => `
            <tr>
              <td class="tt-mono">${esc(r.card)}</td>
              <td>${esc(r.name)}</td>
              <td>${esc(r.action)}</td>
              <td class="tt-mono">${esc(r.time)}</td>
              <td>${r.warn
                ? '<span class="tt-badge warn" aria-label="Warnung">⚠</span>'
                : '<span class="tt-badge ok">OK</span>'}</td>
            </tr>`).join('')}
        </tbody>
      </table>
      ${t.notes.length ? `<div class="tt-notes">${t.notes.map((n) => `<div>HINWEIS: ${esc(n)}</div>`).join('')}</div>` : ''}`;
  }

  renderWeek(t) {
    if (!t.week.length) return this.empty(t);
    return `
      <table class="tt-table">
        <thead>
          <tr><th>Karte</th><th>Name</th><th>Schichten</th><th>EIN-Buchungen</th><th>Gesamtzeit</th><th>Saldo</th></tr>
        </thead>
        <tbody>
          ${t.week.map((r) => `
            <tr>
              <td class="tt-mono">${esc(r.card)}</td>
              <td>${esc(r.name)}</td>
              <td>${r.shifts}</td>
              <td>${r.ins}</td>
              <td class="tt-mono">${esc(r.total)}</td>
              <td class="tt-mono">${esc(r.balance)}</td>
            </tr>`).join('')}
        </tbody>
      </table>`;
  }

  renderAnomalies(t) {
    if (!t.notes.length) return this.empty(t, 'Keine Auffälligkeiten');
    return `
      <table class="tt-table">
        <thead>
          <tr><th>Datum</th><th>Terminal</th><th>Meldung</th></tr>
        </thead>
        <tbody>
          ${t.notes.map((n) => `
            <tr>
              <td class="tt-mono">${DAY}</td>
              <td>${esc(t.name)}</td>
              <td><span class="tt-badge warn">HINWEIS</span> ${esc(n)}</td>
            </tr>`).join('')}
        </tbody>
      </table>`;
  }

  empty(t, text = 'Keine Daten') {
    return `<div class="tt-empty">${esc(text)} für ${esc(t.name)} im gewählten Zeitraum.</div>`;
  }
}
