// Igors Dateisystem: alles, was in der Datei-App und im Editor zu sehen ist.
// Neue Datei oder neuer Ordner = einfach hier eintragen.
// Format-Erklaerung steht in src/os/filesystem.js.

import { folder, file } from "../os/filesystem.js";

/** Screenshot aus public/gallery. Datum + Uhrzeit kommen aus dem Dateinamen (..._JJJJ-MM-TT_hh-mm-ss.png). */
const shot = (name, size) => {
  const [, y, mo, d, h, mi] = name.match(/(\d{4})-(\d{2})-(\d{2})_(\d{2})-(\d{2})/);
  return file(name, {
    kind: "image",
    size,
    modified: `${d}.${mo}.${y} ${h}:${mi}`,
    mime: "image/png",
    src: `/gallery/${name}`,
  });
};

/** Textdatei. Die Groesse wird aus dem Inhalt berechnet. */
const txt = (name, modified, lines) => {
  const content = lines.join("\n");
  const bytes = new TextEncoder().encode(content).length;
  const size = bytes < 1024 ? `${bytes} B` : `${Math.round(bytes / 1024)} KB`;
  return file(name, { kind: "text", size, modified, mime: "text/plain", content });
};

/** Datei ohne Vorschau (Dokument, Programm, Archiv, Musik, Video). */
const blob = (name, kind, size, modified, mime) => file(name, { kind, size, modified, mime });

// Fuellmaterial: Alltag von Igor (Reitverein, Nordpol, Privates).
// Bewusst ohne Bezug zu den Raetseln, keine Termine/Zeiten rund um den 18.12.
export const ROOT = folder("Igor", [
  folder("Dokumente", [
    folder("Meraki Dressage", [
      txt("trainingsplan_dezember.txt", "30.11.2026 21:12", [
        "MERAKI DRESSAGE – Trainingsplan Dezember 2026",
        "==============================================",
        "",
        "Di 01.12.  20:00  Dressur-Grundlagen (Halle)",
        "Fr 04.12.  19:45  Quadrille – Einzelfiguren",
        "Di 08.12.  20:00  Quadrille – Durchlauf mit Musik",
        "Fr 11.12.  19:45  Ausritt Winterwald (Fotos!)",
        "Di 15.12.  20:00  Quadrille – Generalprobe",
        "Fr 18.12.  19:45  Weihnachtsfeier im Stall 🎄",
        "Di 22.12.  –      kein Training, frohe Feiertage!",
        "",
        "Dresscode Quadrille: rosa Pulli, helle Reithose, braunes Sattelzeug.",
        "Pferde: nur Schimmel, sonst passt das Bild nicht.",
        "",
        "Wer nicht kann: bitte VORHER im Discord abmelden!!",
      ]),
      txt("quadrille_ablauf.txt", "08.12.2026 22:31", [
        "Quadrille „Wintertraum“ – Ablauf",
        "",
        "1. Einreiten in Zweierreihe bei A, Mittellinie",
        "2. Halten bei X, Grüßen (Hüte bleiben auf!)",
        "3. Bei C teilen: Gruppe 1 rechte Hand, Gruppe 2 linke Hand",
        "4. Ganze Bahn, bei K und F kreuzen – Reißverschluss, Abstand halten",
        "5. Volten bei E und B, gleichzeitig",
        "6. Schlangenlinie durch die ganze Bahn, vier Bögen",
        "7. Auf der Mittellinie zusammenführen, Viererreihen",
        "8. Halten bei G, Grüßen, Ende",
        "",
        "Musik: Winter-Medley, ca. 4:30 min",
        "",
        "Notiz an mich: bei 6. NICHT wieder zu früh abwenden 🙈",
      ]),
      txt("meine_pferde.txt", "21.10.2026 19:03", [
        "Meine Pferde",
        "",
        "Nordlicht    Lusitano, Schimmel     Quadrille-Pferd, die Ruhe selbst",
        "Eiskristall  Andalusier, Schimmel   Ersatzpferd, guckt gern in die Ecken",
        "Zuckerwatte  Welsh Pony, Fuchs      nur zum Spaß, frisst alles",
        "",
        "Hufschmied alle 6 Wochen, nächster Termin im Januar.",
        "Zuckerwatte NICHT neben den Lebkuchen anbinden. Nie wieder.",
      ]),
      blob("Vereinsregeln_Meraki.pdf", "document", "212 KB", "14.09.2025 18:50", "application/pdf"),
    ]),

    folder("Nordpol", [
      txt("kantine_kw51.txt", "11.12.2026 16:02", [
        "KANTINE NORDPOL – Speiseplan KW 51 (14.12.–18.12.)",
        "",
        "Mo  Grünkohl mit Kartoffeln | veggie: Kartoffelpuffer mit Apfelmus",
        "Di  Kürbissuppe mit Laugenbrezel",
        "Mi  Spaghetti Bolognese (Elfen- und Wichtelportion)",
        "Do  Linseneintopf | Dessert: Bratapfel mit Vanillesauce",
        "Fr  Fischstäbchen mit Kartoffelsalat",
        "",
        "Täglich: Lebkuchen-Theke und heißer Kakao (mit Sahne – ohne ist keine Option)",
        "Bitte Tabletts zurückbringen. Ja, ALLE.",
      ]),
      txt("rundmail_winterdienst.txt", "07.12.2026 08:30", [
        "Von:     Hausmeisterei Nordpol",
        "An:      Alle",
        "Betreff: Winterdienst / Schlittenparkplatz",
        "",
        "Liebe Kolleginnen und Kollegen,",
        "",
        "ab sofort räumt die Schneefräse den Hof jeden Morgen ab 6 Uhr.",
        "Bitte parkt eure Schlitten NICHT vor der Ausfahrt der Schneefräse.",
        "Wer zugeparkt wird, wird eingeschneit. Das ist keine Drohung, das ist Physik.",
        "",
        "Außerdem: Im Fundbüro (Kiste neben der Kantine) liegen inzwischen",
        "214 einzelne Fäustlinge. Keiner passt zu einem anderen.",
        "Wir vermuten Comet.",
        "",
        "Frostige Grüße",
        "Eure Hausmeisterei",
      ]),
      txt("wichteln.txt", "02.12.2026 19:40", [
        "Wichteln 2026 (alle Abteilungen)",
        "",
        "Gezogen: Bramble (Lager)",
        "Budget: 10 Taler",
        "",
        "Ideen:",
        "- Wollsocken (Bramble friert immer)",
        "- Tasse mit Rentiermotiv",
        "- Thermoskanne",
        "",
        "[x] Thermoskanne gekauft",
        "[ ] einpacken – Geschenkpapier ist alle?!",
      ]),
      txt("rentiere.txt", "17.12.2026 22:05", [
        "Rentiere – Notizen zum Kennenlernen",
        "(Twinkle meinte, vorher lesen hilft)",
        "",
        "Dasher   schnell. NICHT „Ho Ho Ho“ sagen",
        "Dancer   tanzt zu allem, einfach mitwippen",
        "Prancer  Halsband loben! Links ist seine gute Seite",
        "Vixen    erzählt alles weiter, also nichts erzählen",
        "Comet    Fäustlinge festhalten (siehe Rundmail 🙄)",
        "Cupid    Schmatzer einplanen, Taschentuch mitnehmen",
        "Donner   nicht über das Schnarchen lachen",
        "Blitzen  langsam bewegen, keine Schneebälle",
        "Rudolph  Karotten. Viele Karotten.",
        "",
        "Mitbringen: 2 kg Karotten, Äpfel, Ersatzfäustlinge",
      ]),
      txt("checkliste_schlitten.txt", "17.12.2026 21:48", [
        "Checkliste Testschlittenfahrt",
        "",
        "[x] Kufen gewachst",
        "[x] Glöckchen gezählt (24, passt)",
        "[ ] Geschirr für 9 Rentiere – Rudolph nach vorne",
        "[ ] neues Sitzkissen, das alte ist durch",
        "[ ] Thermoskanne Kakao",
        "[ ] Wolldecke",
        "[ ] Kompass (Navi hat am Nordpol keinen Empfang)",
        "",
        "Merke: Bremsen heißt „Brrr“, nicht „Stopp“.",
        "Rentiere verstehen kein Stopp.",
      ]),
      blob("Urlaubsantrag_Januar.docx", "document", "18 KB", "05.12.2026 10:14",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"),
    ]),

    folder("Privat", [
      txt("einkaufsliste.txt", "16.12.2026 18:22", [
        "Einkaufen",
        "",
        "- Karotten (2 kg, für die Rentiere)",
        "- Äpfel",
        "- Kakao (der gute)",
        "- Sahne",
        "- Geschenkpapier!!!",
        "- Tesafilm",
        "- Zimt, Puderzucker, gemahlene Mandeln",
        "- Leckerlis für Nordlicht",
        "- Batterien für die Lichterkette",
      ]),
      txt("wunschzettel.txt", "29.11.2026 20:17", [
        "Mein Wunschzettel 2026",
        "",
        "1. Neuer Sattel, braun, passend zum Quadrille-Zeug",
        "2. Warme Reithandschuhe",
        "3. Ein Pferd, das bei Volten nicht abkürzt",
        "4. Einmal ausschlafen",
        "5. Schneekugel mit Pferdestall drin",
        "",
        "(Realistisch bleiben. Punkt 3 wird nix.)",
      ]),
      txt("weihnachtsfilme.txt", "01.12.2026 22:48", [
        "Weihnachtsfilme 2026",
        "",
        "[x] Drei Haselnüsse für Aschenbrödel",
        "[x] Der Grinch",
        "[ ] Kevin – Allein zu Haus (Pflicht!)",
        "[ ] Der Polarexpress",
        "[ ] Tatsächlich... Liebe",
        "[ ] Die Muppets Weihnachtsgeschichte",
      ]),
      txt("passwoerter_NICHT_OEFFNEN.txt", "03.11.2026 17:55", [
        "Netter Versuch. 🙂",
      ]),
    ]),

    txt("notizen.txt", "16.12.2026 21:10", [
      "- Discord-Status ändern (steht noch auf „im Urlaub“)",
      "- Geschenkpapier!!!",
      "- Hufschmied anrufen (Januar)",
      "- Kakao-Vorrat: kritisch",
      "- Wer hat meinen Lieblingsbecher? Der mit dem Schimmel drauf.",
      "- Quadrille-Musik auf dem Handy speichern, nicht nur am PC",
    ]),
  ]),

  folder("Downloads", [
    blob("StarStable_Setup.exe", "app", "92,4 MB", "03.09.2025 17:41", "application/x-msdownload"),
    blob("Quadrille_Medley_Wintertraum.mp3", "other", "10,3 MB", "06.12.2026 15:20", "audio/mpeg"),
    blob("Rentier_Pflegeanleitung.pdf", "document", "1,2 MB", "14.12.2026 09:03", "application/pdf"),
    blob("Geschenkpapier_Muster.zip", "archive", "6,8 MB", "16.12.2026 19:47", "application/zip"),
  ]),

  folder("Bilder", [
    // Alben nach Monat, damit sie in der Galerie chronologisch sortiert sind
    folder("2025-09 September", [
      shot("StarStable_2025-09-12_20-38-14.png", "1,6 MB"),
      shot("StarStable_2025-09-12_20-38-33.png", "1,8 MB"),
      shot("StarStable_2025-09-12_20-39-41.png", "1,4 MB"),
      shot("StarStable_2025-09-12_20-39-47.png", "1,5 MB"),
      shot("StarStable_2025-09-12_20-39-52.png", "1,7 MB"),
      shot("StarStable_2025-09-12_20-40-01.png", "1,5 MB"),
      shot("StarStable_2025-09-12_20-40-27.png", "1,5 MB"),
      shot("StarStable_2025-09-14_18-45-43.png", "2,0 MB"),
      shot("StarStable_2025-09-14_18-45-55.png", "2,1 MB"),
    ]),
    folder("2025-12 Dezember", [
      shot("StarStable_2025-12-09_20-43-56.png", "2,8 MB"),
      shot("StarStable_2025-12-09_20-44-03.png", "2,6 MB"),
      shot("StarStable_2025-12-09_20-46-20.png", "2,5 MB"),
      shot("StarStable_2025-12-09_20-46-29.png", "2,8 MB"),
      shot("StarStable_2025-12-09_20-47-26.png", "2,8 MB"),
      shot("StarStable_2025-12-09_20-47-36.png", "2,9 MB"),
      shot("StarStable_2025-12-09_20-47-45.png", "2,5 MB"),
      shot("StarStable_2025-12-09_20-47-52.png", "2,5 MB"),
    ]),
    folder("2026-03 März", [
      shot("StarStable_2026-03-27_20-24-15.png", "2,2 MB"),
      shot("StarStable_2026-03-31_20-13-59.png", "8,0 MB"),
    ]),
    folder("2026-06 Juni", [
      shot("StarStable_2026-06-02_20-45-43.png", "1,9 MB"),
      shot("StarStable_2026-06-02_20-45-54.png", "1,8 MB"),
      shot("StarStable_2026-06-02_20-45-57.png", "2,0 MB"),
      shot("StarStable_2026-06-02_20-46-22.png", "1,9 MB"),
      shot("StarStable_2026-06-02_20-46-30.png", "2,0 MB"),
      shot("StarStable_2026-06-02_20-46-32.png", "2,2 MB"),
    ]),
    folder("2026-08 August", [
      shot("StarStable_2026-08-25_20-49-14.png", "2,3 MB"),
      shot("StarStable_2026-08-25_20-49-31.png", "1,9 MB"),
      shot("StarStable_2026-08-25_20-50-47.png", "2,1 MB"),
      shot("StarStable_2026-08-25_20-51-00.png", "2,0 MB"),
    ]),
    folder("2026-10 Oktober", [
      shot("StarStable_2026-10-02_20-18-17.png", "3,2 MB"),
    ]),
    // Raetsel: Foto von Crackles Stempelkarte, aufgenommen am Tag der Stempelkarten-Kontrolle (Kalender 16.12.)
    folder("2026-12 Dezember", [
      file("IMG_20261216_081412.png", {
        kind: "image",
        size: "1,8 MB",
        modified: "16.12.2026 08:14",
        mime: "image/png",
        src: "/gallery/8.png",
      }),
    ]),
    folder("Favoriten", [
      file("image.png", {
        kind: "image",
        size: "2,0 MB",
        modified: "15.12.2026 14:05",
        mime: "image/png",
        src: "/gallery/image.png",
      }),
    ]),
  ]),

  folder("Videos", [
    blob("quadrille_generalprobe.mp4", "video", "246 MB", "15.12.2026 21:05", "video/mp4"),
    blob("polarlicht_zeitraffer.mp4", "video", "88 MB", "16.12.2026 23:40", "video/mp4"),
    blob("dancer_pirouette.mp4", "video", "12 MB", "13.12.2026 15:12", "video/mp4"),
  ]),

  txt("updates.log", "14.12.2026 07:52", [
    "2026-11-02  Schneeflocken-Bildschirmschoner 2.3 -> 2.4",
    "2026-11-19  Druckertreiber aktualisiert",
    "2026-12-01  Sicherheitsupdate Dezember (Neustart erforderlich)",
    "2026-12-07  Star Stable Launcher 4.12.0",
    "2026-12-14  Kalender: Feiertage 2027 hinzugefügt",
  ]),
]);

/** Orte in der Seitenleiste. path = Namen vom Wurzelordner aus. */
export const SIDEBAR = [
  {
    title: "Orte",
    items: [
      { label: "Home", icon: "🏠", path: [] },
      { label: "Dokumente", icon: "📄", path: ["Dokumente"] },
      { label: "Downloads", icon: "⬇️", path: ["Downloads"] },
      { label: "Bilder", icon: "🖼️", path: ["Bilder"] },
      { label: "Videos", icon: "🎞️", path: ["Videos"] },
    ],
  },
  {
    title: "Angeheftet",
    items: [
      { label: "Meraki Dressage", icon: "📌", path: ["Dokumente", "Meraki Dressage"] },
      { label: "Nordpol", icon: "📌", path: ["Dokumente", "Nordpol"] },
    ],
  },
  {
    title: "Geräte",
    items: [{ label: "Lokaler Datenträger (C:)", icon: "💾", path: [] }],
  },
];
