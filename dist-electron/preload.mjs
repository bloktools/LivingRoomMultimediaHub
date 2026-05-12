let electron = require("electron");
//#region electron/preload.ts
electron.contextBridge.exposeInMainWorld("electronAPI", { readFile: (path) => electron.ipcRenderer.invoke("list-files", path) });
//#endregion
