import { Website } from '../Website.js';
import css from './nordpol-kurier.css?inline';

// Lokalzeitung vom Nordpol: reine Fuelltexte, damit die Welt lebendig wirkt.
export class NordpolKurier extends Website {
  static domain = 'nordpol-kurier.de';
  static title = 'Nordpol-Kurier';
  static icon = '📰';
  static styles = css;

  pages() {
    const header = `
      <header class="top">
        <div class="brand">
          <a class="logo" href="/">Nordpol-Kurier</a>
          <span class="claim">Die Zeitung für alle nördlich vom 66. Breitengrad &middot; seit 1823</span>
        </div>
        <nav>
          <a href="/">Aktuell</a>
          <a href="/archiv">Archiv</a>
          <a href="/kleinanzeigen">Kleinanzeigen</a>
          <a href="/kontakt">Kontakt</a>
        </nav>
      </header>
      <div class="dateline">Ausgabe Dezember 2026 &middot; Wetter: &minus;27 °C, klar, Polarlicht wahrscheinlich</div>`;
    const footer = `
      <footer class="foot">
        &copy; 2026 Nordpol-Kurier &middot; Gedruckt auf 100 % recyceltem Geschenkpapier
        &middot; <a href="/kontakt">Impressum</a>
      </footer>`;
    const wrap = (inner) => `${header}<main class="content">${inner}</main>${footer}`;
    const deco = (kind, emoji) => `<div class="deco deco-${kind}" aria-hidden="true"><span>${emoji}</span></div>`;

    return {
      '/': {
        title: 'Aktuell',
        html: wrap(`
          <div class="layout">
            <section>
              <h1>Aktuelles vom Nordpol</h1>

              <article class="teaser lead">
                ${deco('aurora', '🦌✨')}
                <h2><a href="/artikel/polarlicht-rekord">Polarlichter in Rekordstärke: Rentiere wollen nicht ins Bett</a></h2>
                <p class="meta">16. Dezember 2026 &middot; Wetter</p>
                <p>So hell war der Himmel seit Jahren nicht. Im Rentierstall herrschte Ausnahmezustand,
                  Blitzen starrte stundenlang nach oben und Rudolph fühlte sich ernsthaft herausgefordert.</p>
              </article>

              <article class="teaser">
                <h2><a href="/artikel/plaetzchen-wettbacken">Großes Plätzchen-Wettbacken: Evee holt Gold mit Zimtsternen</a></h2>
                <p class="meta">12. Dezember 2026 &middot; Kantine &amp; Kultur</p>
                <p>47 Teilnehmende, 2.318 Plätzchen und eine Jury, die vorerst keinen Zucker mehr sehen möchte.</p>
              </article>

              <article class="teaser">
                <h2><a href="/artikel/produktionsrekord">Werkstatt knackt Rekord: 48.312 Holzpferdchen in einer Woche</a></h2>
                <p class="meta">9. Dezember 2026 &middot; Wirtschaft</p>
                <p>Pferdefans auf der ganzen Welt dürfen sich freuen. Das Lager meldet allerdings: „Regal 7 ist voll. Regal 8 auch.“</p>
              </article>

              <article class="teaser">
                <h2><a href="/artikel/schlitten-tuev">Schlitten-TÜV bestanden: Kufen poliert, Glöckchen gestimmt</a></h2>
                <p class="meta">4. Dezember 2026 &middot; Verkehr</p>
                <p>Der Prüfer fand unter dem Sitz 14 Fäustlinge, 3 Kilo Plätzchenkrümel und eine Kassette mit Weihnachtshits von 1987.</p>
              </article>

              <article class="teaser">
                <h2>Neue Schneefräse „Brummbär“ räumt jetzt die Hauptwege</h2>
                <p class="meta">28. November 2026 &middot; Lokales</p>
                <p>Die Maschine schafft zwei Meter Neuschnee pro Durchgang und brummt dabei angeblich „Leise rieselt der Schnee“.
                  Das Lager-Team bittet, keine Schneemänner mehr mitten auf den Weg zu bauen. Brummbär bremst für niemanden.</p>
              </article>

              <article class="teaser">
                <h2>Kantine führt Kakao-Flatrate ein</h2>
                <p class="meta">25. November 2026 &middot; Kantine &amp; Kultur</p>
                <p>Ab sofort gibt es Kakao ohne Limit. Der Marshmallow-Vorrat ist allerdings rationiert:
                  „Maximal sieben pro Tasse“, so die Küchenleitung. „Und nein, Sahne zählt nicht als Marshmallow.“</p>
              </article>
            </section>

            <aside class="side">
              <div class="box">
                <h3>❄️ Wetter</h3>
                <ul class="plain">
                  <li><b>Heute:</b> &minus;27 °C, klar</li>
                  <li><b>Morgen:</b> &minus;31 °C, Schneefall</li>
                  <li><b>Polarlicht:</b> sehr wahrscheinlich</li>
                  <li><b>Gefühlt:</b> wie im Gefrierfach, nur ohne Licht</li>
                </ul>
              </div>

              <div class="box">
                <h3>🍲 Speiseplan Kantine</h3>
                <ul class="plain">
                  <li><b>Mo:</b> Kartoffelsuppe „wie von Oma“</li>
                  <li><b>Di:</b> Pfannkuchen mit Preiselbeeren</li>
                  <li><b>Mi:</b> Eintopf „Schneesturm“</li>
                  <li><b>Do:</b> Fischstäbchen in Sternform</li>
                  <li><b>Fr:</b> Reste vom Wettbacken (solange vorhanden)</li>
                </ul>
              </div>

              <div class="box">
                <h3>📌 Kurz notiert</h3>
                <ul class="plain">
                  <li>Der Chor „Die Eiszapfen“ sucht weiterhin einen Bass.</li>
                  <li>Fundsachen aus dem Rentierstall liegen beim Stallteam.</li>
                  <li>Neue Rezepte für die Weihnachtsbäckerei gibt es bei <a href="http://rezeptbox.de">rezeptbox.de</a>.</li>
                </ul>
              </div>
            </aside>
          </div>`),
      },

      '/artikel/polarlicht-rekord': {
        title: 'Polarlichter in Rekordstärke',
        html: wrap(`
          <h1>Polarlichter in Rekordstärke: Rentiere wollen nicht ins Bett</h1>
          <p class="meta">16. Dezember 2026 &middot; Wetter &middot; von Elfriede Federkiel</p>
          ${deco('aurora', '🦌✨')}
          <p>Grün, violett und an manchen Stellen fast rosa: Über dem Nordpol leuchtete in dieser Woche das
            stärkste Polarlicht seit vielen Jahren. Die Wetterstation auf dem Lebkuchenhügel meldete
            „Stufe 9 von 9“ und fragte in einer Rundmail, ob man die Skala vielleicht verlängern sollte.</p>
          <p>Besonders aufgeregt waren die Rentiere. „Blitzen hat mit offenem Maul nach oben gestarrt,
            als würde gleich etwas herunterfallen“, berichtet Sugarplum vom Stallteam. Dancer versuchte,
            zum Flackern des Himmels zu tanzen, und Vixen erzählte allen, sie habe das Polarlicht „schon
            letzte Woche kommen sehen“.</p>
          <p>Nur einer war nicht begeistert: Rudolph. Seine Nase leuchtete den ganzen Abend demonstrativ
            heller als sonst. „Er mag keine Konkurrenz“, sagt Pepper. „Wir haben ihm zur Beruhigung eine
            Extra-Karotte gegeben. Dann zwei. Dann hat er die Tüte gefunden.“</p>
          <p>Die Wetterstation rechnet in den nächsten Tagen mit weiteren starken Polarlichtern.
            Wer zuschauen möchte: Mütze auf, Kakao mit, und bitte nicht so lange nach oben schauen, bis der Nacken
            einfriert. Genau das ist im letzten Winter einem Schneemann passiert. Er schaut bis heute nach oben.</p>
          <p><a href="/">&larr; Zurück zur Startseite</a></p>`),
      },

      '/artikel/plaetzchen-wettbacken': {
        title: 'Großes Plätzchen-Wettbacken',
        html: wrap(`
          <h1>Großes Plätzchen-Wettbacken: Evee holt Gold mit Zimtsternen</h1>
          <p class="meta">12. Dezember 2026 &middot; Kantine &amp; Kultur &middot; von Knut Krümelberg</p>
          ${deco('cookie', '🍪⭐🍪')}
          <p>Die Kantine roch am Samstag so stark nach Zimt, dass man den Duft angeblich noch im Rentierstall
            riechen konnte. Zum traditionellen Plätzchen-Wettbacken traten 47 Teilnehmende an und reichten
            insgesamt 2.318 Plätzchen ein. Probiert hat die Jury davon nach eigener Aussage „alle, leider“.</p>
          <p>In der Jury saßen Holly aus dem Lager, Frau Weihnachtsmann und Crumble aus der Werkstatt.
            Crumble wollte festhalten: „Ich wurde nicht wegen meines Namens ausgewählt. Hoffe ich.“</p>
          <h2>Die Gewinner</h2>
          <ol class="list">
            <li><b>Gold:</b> Evee mit Zimtsternen, so gleichmäßig, dass die Jury ein Lineal holen ließ.</li>
            <li><b>Silber:</b> Meraki mit Vanillekipferln, „mürbe wie frisch gefallener Pulverschnee“.</li>
            <li><b>Bronze:</b> Jingle mit Lebkuchen in Rentierform. Alle neun Rentiere waren erkennbar, Rudolph sogar mit Zuckerguss-Nase.</li>
            <li><b>Sonderpreis „Größtes Plätzchen“:</b> Pickle mit einem Butterkeks von 31 Zentimetern Durchmesser.
              Er passte nur schräg in den Ofen.</li>
          </ol>
          <p>Der Weihnachtsmann ließ es sich nicht nehmen, persönlich die Medaillen aus Schokolade zu verleihen.
            Eine davon kam etwas angeknabbert an. Er bestreitet jede Beteiligung.</p>
          <p>Die Siegerrezepte (oder zumindest sehr ähnliche) findet ihr bei
            <a href="http://rezeptbox.de">rezeptbox.de</a>.</p>
          <p><a href="/">&larr; Zurück zur Startseite</a></p>`),
      },

      '/artikel/produktionsrekord': {
        title: 'Werkstatt knackt Rekord',
        html: wrap(`
          <h1>Werkstatt knackt Rekord: 48.312 Holzpferdchen in einer Woche</h1>
          <p class="meta">9. Dezember 2026 &middot; Wirtschaft &middot; von Elfriede Federkiel</p>
          ${deco('wood', '🐴🧸🚂')}
          <p>So viele Holzpferdchen hat die Nordpol-Werkstatt noch nie in einer einzigen Woche gebaut.
            Der Wunschzettel-Auswertung zufolge wünschen sich dieses Jahr besonders viele Kinder
            „ein Pferd, aber eins, das in mein Zimmer passt“. Die Werkstatt hat geliefert.</p>
          <p>Die beliebteste Lackfarbe ist in diesem Jahr übrigens Rosa, dicht gefolgt von „Schimmel mit Glitzer“.
            Auf Platz drei landete erstmals Dunkelbraun mit weißer Blesse. „Da hat jemand sehr genaue
            Vorstellungen“, heißt es aus der Lackiererei.</p>
          <h2>Auch sonst läuft es</h2>
          <ul class="list">
            <li>Teddybären: 21.590 Stück, davon 340 mit Schleife, die niemand bestellt hat</li>
            <li>Holzeisenbahnen: 9.877 Stück, Gleise einzeln gezählt deutlich mehr</li>
            <li>Kreisel: „Sehr viele. Sie rollen beim Zählen immer weg.“</li>
          </ul>
          <p>Im Lager wird es inzwischen eng. „Regal 7 ist voll. Regal 8 auch. Wir stapeln jetzt
            kreativ“, sagt Holly. Tinsel hat zur Sicherheit überall Schilder mit „Bitte nicht anlehnen“ aufgehängt.</p>
          <p>Der Weihnachtsmann zeigte sich zufrieden und spendierte der gesamten Belegschaft eine
            Runde Kakao, natürlich im Rahmen der neuen Kakao-Flatrate, was die Großzügigkeit etwas relativiert.</p>
          <p><a href="/">&larr; Zurück zur Startseite</a></p>`),
      },

      '/artikel/schlitten-tuev': {
        title: 'Schlitten-TÜV bestanden',
        html: wrap(`
          <h1>Schlitten-TÜV bestanden: Kufen poliert, Glöckchen gestimmt</h1>
          <p class="meta">4. Dezember 2026 &middot; Verkehr &middot; von Knut Krümelberg</p>
          ${deco('sled', '🛷🔔')}
          <p>Auch der berühmteste Schlitten der Welt muss einmal im Jahr zur Hauptuntersuchung.
            Prüfer Olaf Kufenschmidt nahm sich dafür einen ganzen Tag Zeit, eine Thermoskanne Tee
            und, wie er betont, „keinerlei Vorurteile gegenüber fliegenden Fahrzeugen“.</p>
          <h2>Das Prüfprotokoll</h2>
          <ul class="list">
            <li><b>Kufen:</b> frisch poliert, spiegeln so gut, dass Prancer sich nicht mehr losreißen konnte</li>
            <li><b>Glöckchen:</b> zwei klangen schief und wurden auf „festliches A“ gestimmt</li>
            <li><b>Beleuchtung:</b> Rudolph bestanden, Fernlicht sogar „eher zu hell“</li>
            <li><b>Sitzpolster:</b> durchgesessen, aber gemütlich, ohne Beanstandung</li>
            <li><b>Ladefläche:</b> geräumig, Sack passt, Ersatzsack auch</li>
          </ul>
          <p>Unter dem Sitz fand der Prüfer außerdem 14 einzelne Fäustlinge, etwa 3 Kilo Plätzchenkrümel
            und eine Kassette mit Weihnachtshits von 1987. Die Fäustlinge liegen jetzt beim Fundbüro,
            die Krümel hat Comet entsorgt, und die Kassette darf bleiben. „Tradition“, so die Werkstatt.</p>
          <p>Die neue Plakette ist bis Januar 2028 gültig. Kufenschmidt verabschiedete sich mit den Worten:
            „Ich habe schon viele Schlitten gesehen, aber keinen, der so nach Lebkuchen riecht.“</p>
          <p><a href="/">&larr; Zurück zur Startseite</a></p>`),
      },

      '/archiv': {
        title: 'Archiv',
        html: wrap(`
          <h1>Archiv</h1>
          <p>Ältere Ausgaben gibt es gedruckt im Leseraum der Kantine, gleich neben dem Kakaoautomaten.</p>

          <h2>Dezember 2026</h2>
          <ul class="archive">
            <li><span class="date">16.12.</span> <a href="/artikel/polarlicht-rekord">Polarlichter in Rekordstärke: Rentiere wollen nicht ins Bett</a></li>
            <li><span class="date">14.12.</span> Chor „Die Eiszapfen“ singt vor dem Lager, das Lager singt zurück</li>
            <li><span class="date">12.12.</span> <a href="/artikel/plaetzchen-wettbacken">Großes Plätzchen-Wettbacken: Evee holt Gold mit Zimtsternen</a></li>
            <li><span class="date">09.12.</span> <a href="/artikel/produktionsrekord">Werkstatt knackt Rekord: 48.312 Holzpferdchen in einer Woche</a></li>
            <li><span class="date">07.12.</span> Leserbrief: „Warum ist Schnee eigentlich immer weiß?“</li>
            <li><span class="date">04.12.</span> <a href="/artikel/schlitten-tuev">Schlitten-TÜV bestanden: Kufen poliert, Glöckchen gestimmt</a></li>
            <li><span class="date">01.12.</span> Erstes Türchen am Riesen-Adventskalender geöffnet, Inhalt: noch mehr Schnee</li>
          </ul>

          <h2>November 2026</h2>
          <ul class="archive">
            <li><span class="date">28.11.</span> Neue Schneefräse „Brummbär“ räumt jetzt die Hauptwege</li>
            <li><span class="date">25.11.</span> Kantine führt Kakao-Flatrate ein</li>
            <li><span class="date">20.11.</span> Rentier-Gerüchteküche: Vixen und Comet reden wieder nicht miteinander</li>
            <li><span class="date">15.11.</span> Wunschzettel-Saison eröffnet: Posteingang erstmals in drei Hallen sortiert</li>
            <li><span class="date">10.11.</span> Schneemann-Wettbewerb: Sieger hat einen Zylinder aus Lebkuchen</li>
            <li><span class="date">06.11.</span> Strickkreis meldet Rekord: 600 Meter Schal für Schneemänner</li>
            <li><span class="date">02.11.</span> Erster Schnee der Saison, war eigentlich nie weg</li>
          </ul>`),
      },

      '/kleinanzeigen': {
        title: 'Kleinanzeigen',
        html: wrap(`
          <h1>Kleinanzeigen</h1>
          <p>Eigene Anzeige aufgeben? Zettel in den Briefkasten der Redaktion werfen. Bitte leserlich, wir sind keine Hellseher.</p>

          <div class="ads">
            <div class="ad">
              <span class="tag">Biete</span>
              <p>Strickfäustling, links, rot, kaum getragen. Suche den rechten dazu. Der rechte bitte auch melden, wenn er das hier liest.</p>
              <p class="sig">Chiffre 1201</p>
            </div>
            <div class="ad">
              <span class="tag">Gefunden</span>
              <p>Kleines Glöckchen, klingelt in Fis. Abzuholen im Rentierstall. Bitte vorher klingeln. Also, mit dem Glöckchen.</p>
              <p class="sig">Twinkle, Stallteam</p>
            </div>
            <div class="ad">
              <span class="tag">Tausche</span>
              <p>3 Lebkuchenherzen („Für immer dein“, „Du Schatz“, „Hallo“) gegen 1 Paar warme Wollsocken.</p>
              <p class="sig">Holly, Lager</p>
            </div>
            <div class="ad">
              <span class="tag">Suche</span>
              <p>Mitbewohner für gemütliches Iglu, 2 Zimmer, Ausblick auf Polarlichter. Nichtschnarcher bevorzugt.
                Pinguine bitte nicht bewerben, falscher Pol.</p>
              <p class="sig">Chiffre 1207</p>
            </div>
            <div class="ad">
              <span class="tag">Verschenke</span>
              <p>Ca. 40 kg Karotten, etwas krumm, aber mit Charakter. Rudolph hat schon „vorsortiert“.</p>
              <p class="sig">Pepper, Rentierstall</p>
            </div>
            <div class="ad">
              <span class="tag">Verkaufe</span>
              <p>Schneekugel-Sammlung, 214 Stück, wegen Platzmangel. Einige schneien nur noch, wenn man sie sehr nett bittet.</p>
              <p class="sig">Bramble, Lager</p>
            </div>
            <div class="ad">
              <span class="tag">Biete</span>
              <p>Nachhilfe im Geschenkpapier-Falten. Ecken wie mit dem Lineal gezogen. Klebeband-Verbrauch garantiert unter einer Rolle pro Paket.</p>
              <p class="sig">Tinsel</p>
            </div>
            <div class="ad">
              <span class="tag">Verloren</span>
              <p>Grüne Bommelmütze. Falls nur der Bommel gefunden wird: bitte trotzdem zurückgeben, er hat einen Namen (Gustav).</p>
              <p class="sig">Jingle</p>
            </div>
            <div class="ad">
              <span class="tag">Suche</span>
              <p>Rentierflüsterer gesucht! Vixen und Comet reden seit Wochen nicht miteinander. Grund unbekannt, vermutlich Heu.</p>
              <p class="sig">Sugarplum, Rentierstall</p>
            </div>
            <div class="ad">
              <span class="tag">Verein</span>
              <p>Chor „Die Eiszapfen“ sucht Bass. Voraussetzung: tiefe Stimme, warme Ohren, keine Angst vor „Jingle Bells“ in fünf Tonarten gleichzeitig.</p>
              <p class="sig">Probe donnerstags in der Kantine</p>
            </div>
            <div class="ad">
              <span class="tag">Verkaufe</span>
              <p>Schlittschuhe, Elfengröße 23, nur einmal auf dem Eis gewesen. Danach überwiegend auf dem Hosenboden.</p>
              <p class="sig">Sprout</p>
            </div>
            <div class="ad">
              <span class="tag">Kurs</span>
              <p>Strickkreis „Masche um Masche“: Wir stricken Schals für Schneemänner. Wolle mitbringen, Kekse auch.</p>
              <p class="sig">Treffpunkt Leseraum Kantine</p>
            </div>
          </div>`),
      },

      '/kontakt': {
        title: 'Kontakt',
        html: wrap(`
          <h1>Kontakt &amp; Impressum</h1>
          <p><b>Nordpol-Kurier</b><br>Redaktion im alten Leuchtturm<br>Rentierweg 1<br>99999 Nordpol</p>
          <p><b>Chefredaktion:</b> Elfriede Federkiel<br>
            <b>Lokales &amp; Kultur:</b> Knut Krümelberg<br>
            <b>Wetter:</b> die Station auf dem Lebkuchenhügel</p>
          <p><b>Mail:</b> redaktion@nordpol-kurier.de<br>
            <b>Leserbriefe:</b> gern per Post. Bitte nicht per Brieftaube, die kommen hier oben gefroren an.</p>

          <div class="box">
            <h3>Unsere Partner</h3>
            <ul class="plain">
              <li>🍪 <a href="http://rezeptbox.de">rezeptbox.de</a> &ndash; Plätzchenrezepte für die Weihnachtsbäckerei</li>
              <li>🦌 <a href="http://rentierhof-nordpol.de">rentierhof-nordpol.de</a> &ndash; der Rentierhof mit Gästebuch</li>
            </ul>
          </div>

          <p class="meta">Für unverlangt eingesandte Schneebälle übernehmen wir keine Haftung.</p>`),
      },
    };
  }
}
