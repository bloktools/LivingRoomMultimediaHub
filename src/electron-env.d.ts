export interface IElectronAPI {
  readFile: (path: string) => Promise<string | { error: string }>;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}