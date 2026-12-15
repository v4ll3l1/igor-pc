// Igors Papierkorb. Dateien hier sind erst nach "Wiederherstellen" lesbar.
// origin = Ordner, in den die Datei zurueckgelegt wird (Pfad ab Wurzelordner).

import { file } from '../os/filesystem.js';

export const TRASH = [
  {
    origin: ['Dokumente'],
    deleted: '18.12.2026 14:31',
    node: file('entwurf_final.txt', {
      kind: 'text',
      size: '1 KB',
      modified: '18.12.2026 14:29',
      mime: 'text/plain',
      content: [
        '▓▒░ DATEI BESCHÄDIGT ░▒▓  CRC-FEHLER 0x7F3A',
        '#§4$%&/ 0x4F 3A 9C ▒▒▓ x7#!q 88 21 ░░ @@',
        '%$§ 01101101 ▓▓ 9#k2 ¿¿ ░░▒ 0x00 0x00 ▒▓',
        '▒░ 3 7 1 9 ▓ # ░░ { } ??  ░▒▓ 5 5 0 2 ¤¤',
        '░▒▓▓ M O R D P L A N ▓▓▒░',
        'x9 ▒ #### 4Ü% ░░ ¦¦ 0 1 1 0 ▓ §§ Weihnachtsm▒▒▒',
        '▓ 8 8 ▒ ░░ $$ ?? 2 4 . 1 2 . ▓▒░ ## 6 6 ¤',
        '░▒ { 0x1E } ▒▒ ░░ 1 4 : 2 ▓▓ ##  %% ░░',
        '▒▒ ¿ 9 9 ░ #§ 3 3 ▓ ,, ;; || Wa▒▒e: Pömpel ▒▒',
        '░░ ▒ ▓ 7 0 ## 0x2B ▒░ (Klo) ▓▓ !! 5 ░ ¶¶ ░',
        '▓▓ ?? 0 0 0 ░░ §§ 1 1 0 ▒▒ ## Ka▒te ▓▓ ░░',
        '▒ 4 2 ▓ ¤¤ #~ ░▒ 0 1 ▓▓ $$ %% ▒░ 9 1 ▒▒ ##',
        '░▒▓ 0x00 0x00 0x00 ▓▒░ ##### ▒▒▒ 8 8 ░░░',
        '¿¿ ▓ 3 1 4 1 5 9 ░ §§ ?? ▒▒ { } ░▒ ~~ ¤',
        '▒▒▓░░ ENDE DER DATEN ░░▓▒▒  [WIEDERHERSTELLUNG FEHLGESCHLAGEN]',
      ].join('\n'),
    }),
  },
];
