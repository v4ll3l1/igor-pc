// Mechanik des Papierkorbs: Wiederherstellen + Fortschritt im Browser merken.
// Die Inhalte (welche Dateien im Papierkorb liegen) stehen in src/igor/trash.js.
//
// Gespeichert wird nur im Browser (localStorage). Damit bleibt ein
// wiederhergestellter Fund auch nach Neuladen, Tab schliessen oder Abmelden erhalten.
// Zuruecksetzen (z. B. fuer die naechste Gruppe): resetTrash() oder den Schluessel
// STORAGE_KEY im Browser loeschen.

import { TRASH, findNode } from '../igor/index.js';
import { notifyFsChanged } from './filesystem.js';

const STORAGE_KEY = 'igor-trash-restored';

const keyOf = (entry) => [...entry.origin, entry.node.name].join('/');

function loadRestored() {
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveRestored(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Speicher nicht verfuegbar (z. B. privater Modus): Fortschritt gilt dann nur bis zum Neuladen.
  }
}

/** Datei zurueck an den Ursprungsort legen und aus dem Papierkorb nehmen. */
function moveBack(index) {
  const entry = TRASH[index];
  const target = entry && findNode(entry.origin);
  if (!target || target.type !== 'folder') return null;

  if (!target.children.some((c) => c.name === entry.node.name)) target.children.push(entry.node);
  TRASH.splice(index, 1);
  return entry;
}

/** Icon "voll" / "leer" umschalten (CSS-Klasse am body, siehe apps/trash/trash.css). */
function updateTrashIcon() {
  document.body.classList.toggle('trash-full', TRASH.length > 0);
}

/** Vom Spieler ausgeloest: wiederherstellen und den Fortschritt speichern. */
export function restoreFromTrash(index) {
  const entry = moveBack(index);
  if (!entry) return null;

  const restored = loadRestored();
  if (!restored.includes(keyOf(entry))) saveRestored([...restored, keyOf(entry)]);
  updateTrashIcon();
  notifyFsChanged();
  return entry;
}

/** Beim Start: bereits wiederhergestellte Dateien direkt an ihren Ort legen. */
export function applySavedTrashState() {
  const restored = new Set(loadRestored());
  for (let i = TRASH.length - 1; i >= 0; i--) {
    if (restored.has(keyOf(TRASH[i]))) moveBack(i);
  }
  updateTrashIcon();
}

/** Fortschritt loeschen. Wirkt nach dem Neuladen der Seite. */
export function resetTrash() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignorieren */ }
}
