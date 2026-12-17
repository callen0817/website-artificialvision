export interface DesktopDownload {
  id: string;
  name: string;
  version: string;
  platform: string;
  price: number;
  downloadUrl: string;
  downloadFileName: string;
}

export const avSnapWindowsInstaller: DesktopDownload = {
  id: "av-snap",
  name: "AV Snap for Windows",
  version: "v1.0.0",
  platform: "Windows x64 (.exe)",
  price: 0,
  downloadUrl:
    "https://github.com/callen0817/av-snap/releases/download/v1.0.0/AV-Snap-Windows-x64-Setup.exe",
  downloadFileName: "AV-Snap-Windows-x64-Setup.exe",
};
