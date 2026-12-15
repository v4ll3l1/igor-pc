import { Files } from './files/files.js';
import { Calendar } from './calendar/calendar.js';
import { Trash } from './trash/trash.js';
import { Browser } from './browser/browser.js';
import { Gallery } from './gallery/gallery.js';
import { TimeTracking } from './timetracking/timetracking.js';
import { Editor } from './editor/editor.js';
import { Help } from './help/help.js';

/**
 * Alle Apps in der Reihenfolge von Desktop und Startmenue.
 * Jede App liegt in einem eigenen Ordner (Klasse + CSS). Neue App = Ordner anlegen und hier eintragen.
 */
export const APPS = [Files, Gallery, Editor, Calendar, Browser, TimeTracking, Trash, Help];
