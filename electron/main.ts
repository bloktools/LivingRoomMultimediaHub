import { app, BrowserWindow, Menu, ipcMain, shell } from 'electron'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from "node:fs/promises"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
process.env.DIST = path.join(__dirname, '../dist')
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(process.env.DIST, '../public')

let win: BrowserWindow | null

function createWindow() {  
  win = new BrowserWindow({
    icon: path.join(process.env.VITE_PUBLIC!, 'electron-vite.svg'),
    // width: 1920,
    // height: 1080,
    // fullscreen: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
      nodeIntegration: true,
      contextIsolation: true, // Standard for simple projects; change for higher security
    },
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(process.env.DIST!, 'index.html'))
  }
}

app.on('ready', () => {
  // Menu.setApplicationMenu(null);
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.whenReady().then(createWindow)

ipcMain.handle('list-files', async (_, folderPath: string) => {
  try {
    const files = await fs.readdir(folderPath);
    return files;
  } catch (err: any) {
    return { error: err.message };
  }
});

ipcMain.handle('delete-file', async (_, filePath: string) => {
  try {
    // shell.trashItem is safer than fs.unlink as it moves to Recycle Bin
    await shell.trashItem(filePath);
    return { success: true };
  } catch (err: any) {
    return { error: err.message };
  }
});