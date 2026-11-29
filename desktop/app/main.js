// Die Stillen als Desktop-App (Electron): ein Fenster, das die fertige Spieldatei game/index.html aus dem Programm lädt.
// Kein Netz nötig, keine fremden Inhalte. Spielstände liegen im Benutzerordner der App (localStorage des Fensters).
'use strict';
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
let win = null;
function create() {
  win = new BrowserWindow({ width: 1280, height: 800, minWidth: 640, minHeight: 400, backgroundColor: '#08070d', title: 'Die Stillen', show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false } });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'game', 'index.html'));
  // Links nach außen im Browser öffnen, nie im Spielfenster; das Fenster verlässt die Spieldatei nicht
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  win.on('closed', () => { win = null; });
}
const menu = [
  { label: 'Die Stillen', submenu: [ { role: 'about', label: 'Über Die Stillen' }, { type: 'separator' }, { role: 'hide', label: 'Die Stillen ausblenden' }, { role: 'hideOthers', label: 'Andere ausblenden' }, { role: 'unhide', label: 'Alle einblenden' }, { type: 'separator' }, { role: 'quit', label: 'Die Stillen beenden' } ] },
  { label: 'Darstellung', submenu: [ { role: 'togglefullscreen', label: 'Vollbild' }, { type: 'separator' }, { role: 'reload', label: 'Zum Titelbild (neu laden)' } ] },
  { label: 'Fenster', submenu: [ { role: 'minimize', label: 'Im Dock ablegen' }, { role: 'close', label: 'Schließen' } ] }
];
app.setName('Die Stillen');
app.whenReady().then(() => { Menu.setApplicationMenu(Menu.buildFromTemplate(menu)); create(); app.on('activate', () => { if (!win) create(); }); });
app.on('window-all-closed', () => app.quit());
