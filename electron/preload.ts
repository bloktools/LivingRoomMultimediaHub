import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld('electronAPI', {
    readFile: (path: string) => ipcRenderer.invoke('list-files', path)
})