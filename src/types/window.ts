export type AppId =
  | "readme"
  | "about"
  | "projects"
  | "photos"
  | "skills"
  | "contact"
  | "minesweeper"
  | "memoryGame"
  | "browser"
  | "calculator"
  | "computer"
  | "recycleBin";

export interface BrowserBookmark {
  id: string;
  projectId: string;
  title: string;
  shortTitle: string;
  url: string;
  hostLabel: "Vercel" | "Railway";
  summary: string;
  stack: string[];
  image: string;
  repoUrl: string;
}

export type RecycleFileKind = "html" | "zip" | "exe" | "code" | "doc" | "audio" | "text";

export interface RecycleBinItem {
  id: string;
  name: string;
  originalPath: string;
  deletedAt: string;
  sizeLabel: string;
  sizeKb: number;
  type: string;
  kind: RecycleFileKind;
  note: string;
}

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
