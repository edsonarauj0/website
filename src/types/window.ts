export type AppId = "readme" | "about" | "projects" | "photos" | "skills" | "contact" | "minesweeper";

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: AppId;
  title: string;
  taskbarLabel: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
  minWidth: number;
  minHeight: number;
}

export interface DesktopShortcut {
  id: AppId;
  label: string;
  description: string;
}
