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

export const ROOT = folder("Igor", [
  folder("Dokumente", [
    folder("Projekte", [
      folder("Ideen", [
        file("ideen.txt", {
          kind: "text",
          size: "1 KB",
          modified: "02.11.2026 21:14",
          mime: "text/plain",
          content:
            "Ideen (Platzhalter)\n\n- Irgendwas mit einem Dinner\n- Jemand ist nicht pünktlich\n- Der Butler weiß mehr, als er sagt",
        }),
      ]),
      file("todo.txt", {
        kind: "text",
        size: "412 B",
        modified: "09.11.2026 08:03",
        mime: "text/plain",
        content:
          "TODO (Platzhalter)\n\n[x] Einladungen verschicken\n[ ] Wein besorgen\n[ ] Alibi überprüfen\n[ ] Nicht vergessen: niemandem trauen",
      }),
    ]),
    file("notizen.txt", {
      kind: "text",
      size: "1 KB",
      modified: "13.11.2026 18:47",
      mime: "text/plain",
      content: "Platzhalter-Text.\nHier kommt später Igors Notiz hin.",
    }),
    file("platzhalter_1.doc", {
      kind: "document",
      size: "24 KB",
      modified: "05.11.2026 14:22",
      mime: "application/msword",
    }),
    file("platzhalter_2.doc", {
      kind: "document",
      size: "31 KB",
      modified: "06.11.2026 16:40",
      mime: "application/msword",
    }),
  ]),

  folder("Downloads", [
    file("setup_platzhalter.exe", {
      kind: "app",
      size: "48,2 MB",
      modified: "01.11.2026 10:11",
      mime: "application/x-msdownload",
    }),
    file("archiv.zip", {
      kind: "archive",
      size: "3,1 MB",
      modified: "03.11.2026 19:58",
      mime: "application/zip",
    }),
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
    file("foto_platzhalter.jpg", {
      kind: "image",
      size: "2,4 MB",
      modified: "10.11.2026 20:05",
      mime: "image/jpeg",
      src: "/gallery/root.jpg",
    }),
  ]),

  folder("Videos", [
    file("video_platzhalter.mp4", {
      kind: "video",
      size: "128 MB",
      modified: "07.11.2026 22:19",
      mime: "video/mp4",
    }),
  ]),

  file("log.txt", {
    kind: "text",
    size: "2 KB",
    modified: "13.11.2026 23:31",
    mime: "text/plain",
    content: [
      "[19:00] System gestartet",
      "[19:02] Benutzer igor angemeldet",
      "[19:15] Datei geöffnet: notizen.txt",
      "[19:48] Verbindung zu unbekanntem Gerät",
      "[20:31] Datei verschoben: platzhalter_2.doc",
      "[21:07] Papierkorb geleert",
      "[22:40] Anmeldung fehlgeschlagen (3 Versuche)",
      "[23:30] Eingehender Anruf: Nummer unterdrückt",
      "[23:31] System heruntergefahren",
    ].join("\n"),
  }),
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
      { label: "Projekte", icon: "📌", path: ["Dokumente", "Projekte"] },
    ],
  },
  {
    title: "Geräte",
    items: [{ label: "Lokaler Datenträger (C:)", icon: "💾", path: [] }],
  },
];
