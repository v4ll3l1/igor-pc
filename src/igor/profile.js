// Wer ist Igor und wie meldet man sich an?
//
// Achtung: Das Kennwort liegt im Klartext im Quellcode. Fuer den echten Abend
// sollte das spaeter besser versteckt werden (z. B. als Hash).

const env = import.meta.env;

export const USERNAME = (env.VITE_IGOR_USERNAME).toLowerCase();
export const PASSWORD = env.VITE_IGOR_PASSWORD;
export const PASSWORD_HINT = 'An einem Dezembermorgen finden die Mitglieder der Meraki Dressage auf dem Tisch etwas mit vielen kleinen Türen. Hinter keiner davon ist ein Zimmer, und trotzdem müssen sie jeden Tag genau eine öffnen. Öffnen sie mehrere auf einmal, bekommen sie zwar mehr auf einmal zu sehen, aber die Reihenfolge ist dahin. Am Ende ist nichts mehr verborgen – und Weihnachten steht vor der Tür. Was ist es?';

/** Name, der im Startmenue steht. */
export const DISPLAY_NAME = env.VITE_IGOR_DISPLAY_NAME;

/** Titel des Browser-Tabs. */
export const PC_NAME = env.VITE_IGOR_PC_NAME;
