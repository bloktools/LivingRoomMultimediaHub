let electron = require("electron");
//#region electron/preload.ts
electron.contextBridge.exposeInMainWorld("electronAPI", { readFile: (path) => electron.ipcRenderer.invoke("read-file", path) });
//#endregion
