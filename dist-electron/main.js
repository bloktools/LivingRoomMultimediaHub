import { BrowserWindow, app, ipcMain, shell } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs/promises";
//#region electron/main.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
process.env.DIST = path.join(__dirname, "../dist");
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(process.env.DIST, "../public");
var win;
function createWindow() {
	win = new BrowserWindow({
		icon: path.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
		webPreferences: {
			preload: path.join(__dirname, "preload.mjs"),
			nodeIntegration: true,
			contextIsolation: true
		}
	});
	if (process.env.VITE_DEV_SERVER_URL) win.loadURL(process.env.VITE_DEV_SERVER_URL);
	else win.loadFile(path.join(process.env.DIST, "index.html"));
}
app.on("ready", () => {});
app.on("window-all-closed", () => {
	if (process.platform !== "darwin") app.quit();
});
app.whenReady().then(createWindow);
ipcMain.handle("list-files", async (_, folderPath) => {
	try {
		return await fs.readdir(folderPath);
	} catch (err) {
		return { error: err.message };
	}
});
ipcMain.handle("delete-file", async (_, filePath) => {
	try {
		await shell.trashItem(filePath);
		return { success: true };
	} catch (err) {
		return { error: err.message };
	}
});
//#endregion
