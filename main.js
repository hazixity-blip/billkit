const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1150, height: 750, autoHideMenuBar: true });
  win.loadFile('app/index.html');
});
app.on('window-all-closed', () => app.quit());
