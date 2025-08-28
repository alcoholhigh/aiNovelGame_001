import { app, BrowserWindow } from "electron";
import path from "path";

const createWindow = async () => {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: { contextIsolation: true }
  });
  await win.loadFile(path.join(__dirname, "../public/index.html"));
};

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
