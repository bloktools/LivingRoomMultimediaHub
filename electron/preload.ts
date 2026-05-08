import { contextBridge, ipcRenderer } from "electron";
import { readFile } from "fs";

contextBridge.exposeInMainWorld('electronAPI', {
    readFile: (path: string) => ipcRenderer.invoke('read-file', path)
})