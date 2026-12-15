import { Website } from '../Website.js';
import css from './rezeptbox.css?inline';

// Plaetzchen-Rezepte mit Mengenrechner pro Blech (mount rechnet die Zutaten um).
// per = Menge fuer ein Blech, pieces = ungefaehre Stueckzahl pro Blech
const RECIPES = {
  vanillekipferl: {
    name: 'Vanillekipferl',
    emoji: '🌙',
    teaser: 'Mürbe, buttrig, in Vanillezucker gewälzt. Zerbrechen, wenn man sie nur streng anschaut.',
    time: '30 Min. + 1 Std. Kühlen',
    level: 'mittel',
    pieces: 30,
    piecesName: 'Kipferl',
    ingredients: [
      { name: 'Mehl', per: 125, unit: 'g' },
      { name: 'kalte Butter', per: 100, unit: 'g' },
      { name: 'gemahlene Mandeln', per: 50, unit: 'g' },
      { name: 'Zucker', per: 40, unit: 'g' },
      { name: 'Eigelb', per: 1, unit: 'Stk.' },
      { name: 'Vanilleschote', per: 0.5, unit: 'Stk.' },
      { name: 'Puderzucker zum Wälzen', per: 25, unit: 'g' },
      { name: 'Vanillezucker zum Wälzen', per: 1, unit: 'Pck.' },
    ],
    steps: [
      'Mehl, Mandeln, Zucker, Eigelb und das Mark der Vanilleschote mischen.',
      'Butter in Stückchen dazugeben und alles schnell zu einem glatten Teig kneten.',
      'Teig in Folie wickeln und 1 Stunde kalt stellen. Am Nordpol reicht dafür das Fensterbrett.',
      'Kleine Rollen formen, zu Hörnchen biegen und auf das Blech legen.',
      'Bei 175 °C (Ober-/Unterhitze) 10 bis 12 Minuten backen, bis die Spitzen hellgolden sind.',
      'Noch warm in der Puderzucker-Vanillezucker-Mischung wälzen. Vorsichtig!',
    ],
    tip: 'Die Kipferl brechen gern. Die kaputten zählen nicht und dürfen sofort gegessen werden. Das ist Küchengesetz.',
    comments: [
      { who: 'Meraki', date: '13.12.2026', text: 'Mit genau diesem Rezept Silber beim Wettbacken geholt! Mein Trick: Hände vorher in den Schnee halten, dann wird der Teig nicht so weich.' },
      { who: 'Frosty', date: '02.12.2026', text: 'Von 60 Kipferln sind 41 heil geblieben. Persönlicher Rekord.' },
      { who: 'Sprout', date: '24.11.2026', text: 'Kann man die auch in Rentierform machen? Fragt für einen Freund (Rudolph).' },
    ],
  },

  zimtsterne: {
    name: 'Zimtsterne',
    emoji: '⭐',
    teaser: 'Der Klassiker mit Baiser-Haube. Ausstechen braucht Geduld, die Sterne danken es euch.',
    time: '45 Min. + Trocknen',
    level: 'anspruchsvoll',
    pieces: 25,
    piecesName: 'Sterne',
    ingredients: [
      { name: 'Eiweiß', per: 1.5, unit: 'Stk.' },
      { name: 'Puderzucker', per: 125, unit: 'g' },
      { name: 'gemahlene Mandeln', per: 175, unit: 'g' },
      { name: 'Zimt', per: 1, unit: 'TL' },
      { name: 'Zitronensaft', per: 0.5, unit: 'TL' },
    ],
    steps: [
      'Eiweiß steif schlagen, dabei nach und nach den Puderzucker einrieseln lassen.',
      'Etwa ein Drittel der Baisermasse für die Glasur zur Seite stellen.',
      'Mandeln, Zimt und Zitronensaft unter den Rest heben, bis ein klebriger Teig entsteht.',
      'Zwischen zwei Lagen Backpapier knapp 1 cm dick ausrollen und Sterne ausstechen.',
      'Sterne mit der Baisermasse bestreichen. Mit einem Zahnstocher klappen auch die Zacken.',
      'Bei 140 °C etwa 10 Minuten backen. Die Glasur soll weiß bleiben, nicht braun werden.',
    ],
    tip: 'Ausstecher immer wieder in kaltes Wasser tauchen, dann klebt nichts. Teigreste zusammenkneten und nochmal ausrollen, Sterne gibt es nie genug.',
    comments: [
      { who: 'Evee', date: '13.12.2026', text: 'Goldmedaille! Die Jury hat wirklich ein Lineal geholt. Ich habe einfach jeden Stern einzeln nachgemessen.' },
      { who: 'Holly', date: '05.12.2026', text: 'Halbe Eiweiße überfordern mich. Ich nehme immer ein ganzes und tue so, als wäre nichts.' },
      { who: 'Gable', date: '28.11.2026', text: 'Meine Sterne hatten am Ende vier Zacken. Schmecken trotzdem.' },
    ],
  },

  lebkuchen: {
    name: 'Lebkuchen',
    emoji: '🦌',
    teaser: 'Weich, würzig und perfekt zum Verzieren. Funktioniert mit jeder Ausstechform, auch mit Rentieren.',
    time: '40 Min. + Verzieren',
    level: 'einfach',
    pieces: 20,
    piecesName: 'Lebkuchen',
    ingredients: [
      { name: 'Honig', per: 125, unit: 'g' },
      { name: 'brauner Zucker', per: 50, unit: 'g' },
      { name: 'Butter', per: 25, unit: 'g' },
      { name: 'Mehl', per: 250, unit: 'g' },
      { name: 'Ei', per: 0.5, unit: 'Stk.' },
      { name: 'Lebkuchengewürz', per: 1, unit: 'TL' },
      { name: 'Natron', per: 0.5, unit: 'TL' },
      { name: 'Kakaopulver', per: 1, unit: 'EL' },
      { name: 'Puderzucker für den Guss', per: 75, unit: 'g' },
      { name: 'Zitronensaft für den Guss', per: 1, unit: 'EL' },
    ],
    steps: [
      'Honig, Zucker und Butter in einem Topf erwärmen, bis alles geschmolzen ist. Etwas abkühlen lassen.',
      'Mehl, Kakao, Lebkuchengewürz und Natron mischen.',
      'Honigmasse und Ei dazugeben und zu einem glatten Teig kneten.',
      'Teig etwa 5 mm dick ausrollen und Figuren ausstechen.',
      'Bei 180 °C etwa 10 Minuten backen. Sie werden beim Abkühlen noch fester.',
      'Puderzucker mit Zitronensaft verrühren und die Lebkuchen nach Herzenslust verzieren.',
    ],
    tip: 'In einer Blechdose mit einem Stück Apfel bleiben die Lebkuchen schön weich. Den Apfel bitte nicht dem Rentier geben, das bekommt schon genug.',
    comments: [
      { who: 'Jingle', date: '12.12.2026', text: 'Bronze beim Wettbacken mit neun Rentieren aus Lebkuchen! Rudolphs Nase: ein Klecks roter Zuckerguss.' },
      { who: 'Twinkle', date: '08.12.2026', text: 'Bitte nicht im Rentierstall abkühlen lassen. Ich spreche aus Erfahrung. Donner auch.' },
      { who: 'Pickle', date: '30.11.2026', text: 'Ich habe alles auf ein Blech gelegt und einen einzigen Riesenlebkuchen gebacken. Würde ich wieder tun.' },
    ],
  },
};

const MIN_TRAYS = 1;
const MAX_TRAYS = 10;

const fmt = (n) => String(n).replace('.', ',');
const trays = (n) => `${n} ${n === 1 ? 'Blech' : 'Bleche'}`;

export class Rezeptbox extends Website {
  static domain = 'rezeptbox.de';
  static title = 'Rezeptbox';
  static icon = '🍪';
  static styles = css;

  constructor(browser) {
    super(browser);
    this.trays = 2;
  }

  pages() {
    const header = `
      <header class="bar">
        <a class="brand" href="/">Rezeptbox</a>
        <span class="slogan">Weihnachtsbäckerei ohne Mehlexplosion</span>
        <nav class="nav">${Object.entries(RECIPES).map(([slug, r]) => `<a href="/${slug}">${r.name}</a>`).join('')}</nav>
      </header>`;
    const footer = `
      <footer class="foot">
        &copy; 2026 Rezeptbox &middot; Alle Rezepte von Krümeln getestet
        &middot; Gesehen im <a href="http://nordpol-kurier.de">Nordpol-Kurier</a>
      </footer>`;
    const wrap = (inner) => `${header}<main class="wrap">${inner}</main>${footer}`;

    const recipePages = Object.fromEntries(Object.entries(RECIPES).map(([slug, r]) => [`/${slug}`, {
      title: r.name,
      html: wrap(`
        <p class="crumbs"><a href="/">Plätzchen</a> &rsaquo; ${r.name}</p>
        <h1>${r.name}</h1>
        <div class="hero" aria-hidden="true"><span>${r.emoji.repeat(3)}</span></div>
        <p class="facts">⏱ ${r.time} &middot; 👩‍🍳 ${r.level}</p>
        <p>${r.teaser}</p>

        <div class="trays">
          Menge:
          <button data-step="-1" aria-label="weniger">&minus;</button>
          <strong data-trays>${trays(this.trays)}</strong>
          <button data-step="1" aria-label="mehr">+</button>
          <span class="pieces" data-pieces></span>
        </div>

        <h2>Zutaten</h2>
        <ul class="ingredients" data-ingredients></ul>

        <h2>Zubereitung</h2>
        <ol>${r.steps.map((s) => `<li>${s}</li>`).join('')}</ol>

        <div class="tip"><b>Tipp:</b> ${r.tip}</div>

        <h2>Kommentare (${r.comments.length})</h2>
        <ul class="comments">
          ${r.comments.map((c) => `
            <li><b>${c.who}</b> <span class="date">${c.date}</span><p>${c.text}</p></li>`).join('')}
        </ul>`),
    }]));

    return {
      '/': {
        title: 'Plätzchen',
        html: wrap(`
          <div class="hero big" aria-hidden="true"><span>🍪⭐🌙🦌🍪</span></div>
          <h1>Plätzchen-Zeit!</h1>
          <p>Der Ofen läuft, die Küche ist voller Mehl und irgendwer hat schon wieder den Teig genascht.
            Hier sind unsere drei liebsten Rezepte für die Weihnachtsbäckerei. Bei jedem Rezept könnt ihr
            einstellen, wie viele Bleche ihr backen wollt, die Zutaten rechnen sich automatisch um.</p>

          <div class="cards">
            ${Object.entries(RECIPES).map(([slug, r]) => `
              <a class="card" href="/${slug}">
                <span class="card-emoji">${r.emoji}</span>
                <b>${r.name}</b>
                <span>${r.teaser}</span>
                <span class="facts">⏱ ${r.time} &middot; ${r.level}</span>
              </a>`).join('')}
          </div>

          <h2>Back-Regeln aus der Nordpol-Kantine</h2>
          <ul class="rules">
            <li>Teig naschen ist erlaubt, solange am Ende noch Plätzchen herauskommen.</li>
            <li>Zerbrochene Plätzchen zählen nicht. Sie werden sofort aufgegessen.</li>
            <li>Wer die letzte Ausstechform benutzt, spült sie auch.</li>
            <li>Rentiere haben in der Backstube nichts verloren, egal wie lieb sie schauen.</li>
          </ul>`),
      },
      ...recipePages,
    };
  }

  mount(path) {
    const slug = path.replace(/^\//, '');
    if (!Object.hasOwn(RECIPES, slug) || !this.$('[data-ingredients]')) return;
    this.recipe = RECIPES[slug];

    this.$$('[data-step]').forEach((btn) => btn.addEventListener('click', () => {
      this.trays = Math.max(MIN_TRAYS, Math.min(MAX_TRAYS, this.trays + Number(btn.dataset.step)));
      this.draw();
    }));
    this.draw();
  }

  draw() {
    const { ingredients, pieces, piecesName } = this.recipe;
    this.$('[data-trays]').textContent = trays(this.trays);
    this.$('[data-pieces]').textContent = `(ca. ${pieces * this.trays} ${piecesName})`;
    this.$('[data-ingredients]').innerHTML = ingredients.map(({ name, per, unit }) => {
      // Gramm/ml auf ganze Zahlen, Rest (Stk., TL, ...) auf eine Nachkommastelle
      const exact = per * this.trays;
      const amount = unit === 'g' || unit === 'ml' ? Math.round(exact) : Math.round(exact * 10) / 10;
      return `<li><span class="amount">${fmt(amount)} ${unit}</span> ${name}</li>`;
    }).join('');
    this.$$('[data-step]').forEach((btn) => {
      const next = this.trays + Number(btn.dataset.step);
      btn.disabled = next < MIN_TRAYS || next > MAX_TRAYS;
    });
  }
}
