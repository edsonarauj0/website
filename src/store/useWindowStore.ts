"use client";

import { create } from "zustand";
import { INITIAL_RECYCLE_BIN_ITEMS, PROJECTS } from "@/data/portfolio";
import { playWin7Sound } from "@/lib/win7Audio";
import type { AppId, RecycleBinItem, WindowPosition, WindowSize, WindowState } from "@/types/window";

export type BootPhase = "booting" | "welcome" | "ready";

interface WindowStore {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  topZIndex: number;
  isStartMenuOpen: boolean;
  selectedIconId: AppId | null;

  bootPhase: BootPhase;
  isMuted: boolean;
  projectNotificationCount: number;
  isBalloonVisible: boolean;
  hasTriggeredProjectNotif: boolean;
  hasAutoOpenedAbout: boolean;
  recycleBinItems: RecycleBinItem[];
  browserLaunchRequest: { url: string; title?: string; nonce: number } | null;
  isWindowTransforming: boolean;
  contactNudgeNonce: number;
  showGadgets: boolean;

  openWindow: (id: AppId) => void;
  openInBrowser: (url: string, title?: string) => void;
  setWindowTransforming: (active: boolean) => void;
  triggerContactNudge: () => void;
  toggleGadgets: () => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  toggleMaximizeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  toggleFromTaskbar: (id: AppId) => void;
  updateWindowPosition: (id: AppId, position: WindowPosition) => void;
  updateWindowSize: (id: AppId, size: WindowSize, position: WindowPosition) => void;
  toggleStartMenu: () => void;
  closeStartMenu: () => void;
  selectIcon: (id: AppId | null) => void;

  setBootPhase: (phase: BootPhase) => void;
  restartComputer: () => void;
  toggleMute: () => void;
  triggerProjectNotification: () => void;
  triggerAutoOpenAbout: () => void;
  dismissBalloon: () => void;
  showBalloon: () => void;
  clearProjectNotifications: () => void;
  emptyRecycleBin: () => void;
  restoreRecycleItem: (itemId: string) => void;
  restoreAllRecycleItems: () => void;
  resetRecycleBin: () => void;
}

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
  readme: {
    id: "readme",
    title: "Leia-me.txt - Bloco de Notas",
    taskbarLabel: "Leia-me.txt",
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 160, y: 64 },
    size: { width: 540, height: 370 },
    minWidth: 340,
    minHeight: 240,
  },
  about: {
    id: "about",
    title: "Sobre Mim",
    taskbarLabel: "Sobre Mim",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 210, y: 88 },
    size: { width: 580, height: 460 },
    minWidth: 420,
    minHeight: 320,
  },
  projects: {
    id: "projects",
    title: "Meus Projetos",
    taskbarLabel: "Meus Projetos",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 2,
    position: { x: 130, y: 52 },
    size: { width: 700, height: 460 },
    minWidth: 480,
    minHeight: 340,
  },
  photos: {
    id: "photos",
    title: "Minhas Fotos - Media Player",
    taskbarLabel: "Minhas Fotos",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 3,
    position: { x: 175, y: 36 },
    size: { width: 700, height: 520 },
    minWidth: 480,
    minHeight: 380,
  },
  skills: {
    id: "skills",
    title: "Habilidades e Tecnologias",
    taskbarLabel: "Habilidades",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 4,
    position: { x: 250, y: 96 },
    size: { width: 560, height: 420 },
    minWidth: 400,
    minHeight: 320,
  },
  contact: {
    id: "contact",
    title: "Edson Araújo - Windows Live Messenger",
    taskbarLabel: "MSN (Contato)",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 245, y: 54 },
    size: { width: 620, height: 520 },
    minWidth: 420,
    minHeight: 380,
  },
  minesweeper: {
    id: "minesweeper",
    title: "Campo Minado",
    taskbarLabel: "Campo Minado",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 6,
    position: { x: 310, y: 46 },
    size: { width: 450, height: 530 },
    minWidth: 340,
    minHeight: 430,
  },
  memoryGame: {
    id: "memoryGame",
    title: "Purble Pairs - Jogo da Memória",
    taskbarLabel: "Purble Pairs",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 7,
    position: { x: 270, y: 36 },
    size: { width: 520, height: 585 },
    minWidth: 360,
    minHeight: 460,
  },
  browser: {
    id: "browser",
    title: "Windows Internet Explorer",
    taskbarLabel: "Internet Explorer",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 7,
    position: { x: 115, y: 28 },
    size: { width: 920, height: 610 },
    minWidth: 460,
    minHeight: 360,
  },
  calculator: {
    id: "calculator",
    title: "Calculadora",
    taskbarLabel: "Calculadora",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 8,
    position: { x: 380, y: 80 },
    size: { width: 310, height: 420 },
    minWidth: 280,
    minHeight: 390,
  },
  computer: {
    id: "computer",
    title: "Computador",
    taskbarLabel: "Computador",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 9,
    position: { x: 140, y: 42 },
    size: { width: 820, height: 520 },
    minWidth: 480,
    minHeight: 360,
  },
  recycleBin: {
    id: "recycleBin",
    title: "Lixeira",
    taskbarLabel: "Lixeira",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 195, y: 74 },
    size: { width: 670, height: 440 },
    minWidth: 440,
    minHeight: 320,
  },
};

function findTopVisibleWindow(windows: Record<AppId, WindowState>, excludeId?: AppId): AppId | null {
  let highest: WindowState | null = null;
  for (const win of Object.values(windows)) {
    if (win.id === excludeId) continue;
    if (!win.isOpen || win.isMinimized) continue;
    if (!highest || win.zIndex > highest.zIndex) {
      highest = win;
    }
  }
  return highest ? highest.id : null;
}

export const useWindowStore = create<WindowStore>((set, get) => ({
  windows: INITIAL_WINDOWS,
  activeWindowId: "readme",
  topZIndex: 10,
  isStartMenuOpen: false,
  selectedIconId: null,

  bootPhase: "booting",
  isMuted: false,
  projectNotificationCount: 0,
  isBalloonVisible: false,
  hasTriggeredProjectNotif: false,
  hasAutoOpenedAbout: false,
  recycleBinItems: INITIAL_RECYCLE_BIN_ITEMS,
  browserLaunchRequest: null,
  isWindowTransforming: false,
  contactNudgeNonce: 0,
  showGadgets: true,

  openWindow: (id) => {
    const { isMuted } = get();
    void playWin7Sound("windowOpen", isMuted);

    set((state) => {
      const nextZ = state.topZIndex + 1;
      const target = state.windows[id];
      const clearingProjects = id === "projects";

      return {
        topZIndex: nextZ,
        activeWindowId: id,
        isStartMenuOpen: false,
        hasAutoOpenedAbout: id === "about" ? true : state.hasAutoOpenedAbout,
        projectNotificationCount: clearingProjects ? 0 : state.projectNotificationCount,
        isBalloonVisible: clearingProjects ? false : state.isBalloonVisible,
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    });
  },

  openInBrowser: (url, title) => {
    const state = get();
    set({
      browserLaunchRequest: {
        url,
        title,
        nonce: Date.now() + Math.random(),
      },
    });
    state.openWindow("browser");
  },

  setWindowTransforming: (active) => set({ isWindowTransforming: active }),

  triggerContactNudge: () => {
    const { isMuted } = get();
    void playWin7Sound("msnNudge", isMuted);
    set((state) => ({ contactNudgeNonce: state.contactNudgeNonce + 1 }));
  },

  toggleGadgets: () => {
    const { isMuted } = get();
    void playWin7Sound("click", isMuted);
    set((state) => ({ showGadgets: !state.showGadgets }));
  },

  closeWindow: (id) => {
    const { isMuted } = get();
    void playWin7Sound("windowClose", isMuted);

    set((state) => {
      const updatedWindows: Record<AppId, WindowState> = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
      return {
        windows: updatedWindows,
        activeWindowId:
          state.activeWindowId === id ? findTopVisibleWindow(updatedWindows, id) : state.activeWindowId,
      };
    });
  },

  minimizeWindow: (id) => {
    const { isMuted } = get();
    void playWin7Sound("minimize", isMuted);

    set((state) => {
      const updatedWindows: Record<AppId, WindowState> = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isMinimized: true,
        },
      };
      return {
        windows: updatedWindows,
        activeWindowId:
          state.activeWindowId === id ? findTopVisibleWindow(updatedWindows, id) : state.activeWindowId,
      };
    });
  },

  toggleMaximizeWindow: (id) => {
    const { isMuted } = get();
    void playWin7Sound("click", isMuted);

    set((state) => {
      const nextZ = state.topZIndex + 1;
      const target = state.windows[id];
      return {
        topZIndex: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isMaximized: !target.isMaximized,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    });
  },

  focusWindow: (id) =>
    set((state) => {
      const target = state.windows[id];
      if (!target.isOpen) return state;
      const nextZ = state.topZIndex + 1;
      return {
        topZIndex: nextZ,
        activeWindowId: id,
        isStartMenuOpen: false,
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }),

  toggleFromTaskbar: (id) => {
    const state = get();
    const target = state.windows[id];

    if (!target.isOpen) {
      state.openWindow(id);
      return;
    }

    if (state.activeWindowId === id && !target.isMinimized) {
      state.minimizeWindow(id);
      return;
    }

    void playWin7Sound("click", state.isMuted);
    set((curr) => {
      const nextZ = curr.topZIndex + 1;
      return {
        topZIndex: nextZ,
        activeWindowId: id,
        isStartMenuOpen: false,
        windows: {
          ...curr.windows,
          [id]: { ...curr.windows[id], isMinimized: false, zIndex: nextZ },
        },
      };
    });
  },

  updateWindowPosition: (id, position) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position,
        },
      },
    })),

  updateWindowSize: (id, size, position) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          size,
          position,
        },
      },
    })),

  toggleStartMenu: () => {
    const { isStartMenuOpen, isMuted } = get();
    if (!isStartMenuOpen) {
      void playWin7Sound("startMenu", isMuted);
    } else {
      void playWin7Sound("click", isMuted);
    }
    set({ isStartMenuOpen: !isStartMenuOpen });
  },

  closeStartMenu: () => set({ isStartMenuOpen: false }),

  selectIcon: (id) => {
    const { selectedIconId, isMuted } = get();
    if (id && id !== selectedIconId) {
      void playWin7Sound("click", isMuted);
    }
    set({ selectedIconId: id });
  },

  setBootPhase: (phase) => set({ bootPhase: phase }),

  restartComputer: () => {
    const { isMuted } = get();
    void playWin7Sound("windowClose", isMuted);
    set({
      windows: INITIAL_WINDOWS,
      activeWindowId: "readme",
      topZIndex: 10,
      bootPhase: "booting",
      isStartMenuOpen: false,
      projectNotificationCount: 0,
      isBalloonVisible: false,
      hasTriggeredProjectNotif: false,
      hasAutoOpenedAbout: false,
      selectedIconId: null,
      recycleBinItems: INITIAL_RECYCLE_BIN_ITEMS,
    });
  },

  toggleMute: () => {
    const nextMuted = !get().isMuted;
    set({ isMuted: nextMuted });
    if (!nextMuted) {
      void playWin7Sound("click", false);
    }
  },

  triggerProjectNotification: () => {
    const state = get();
    if (state.hasTriggeredProjectNotif) return;

    if (state.windows.projects.isOpen) {
      set({ hasTriggeredProjectNotif: true });
      return;
    }

    void playWin7Sound("notify", state.isMuted);
    set({
      hasTriggeredProjectNotif: true,
      projectNotificationCount: PROJECTS.length,
      isBalloonVisible: true,
    });
  },

  triggerAutoOpenAbout: () => {
    const state = get();
    if (state.hasAutoOpenedAbout) return;

    if (state.windows.about.isOpen) {
      set({ hasAutoOpenedAbout: true });
      return;
    }

    state.openWindow("about");
  },

  dismissBalloon: () => {
    void playWin7Sound("click", get().isMuted);
    set({ isBalloonVisible: false });
  },

  showBalloon: () => {
    void playWin7Sound("click", get().isMuted);
    set({ isBalloonVisible: true });
  },

  clearProjectNotifications: () =>
    set({
      projectNotificationCount: 0,
      isBalloonVisible: false,
    }),

  emptyRecycleBin: () => {
    const { recycleBinItems, isMuted } = get();
    if (recycleBinItems.length === 0) return;
    void playWin7Sound("recycleEmpty", isMuted);
    set({ recycleBinItems: [] });
  },

  restoreRecycleItem: (itemId) => {
    const { isMuted } = get();
    void playWin7Sound("click", isMuted);
    set((state) => ({
      recycleBinItems: state.recycleBinItems.filter((item) => item.id !== itemId),
    }));
  },

  restoreAllRecycleItems: () => {
    const { recycleBinItems, isMuted } = get();
    if (recycleBinItems.length === 0) return;
    void playWin7Sound("click", isMuted);
    set({ recycleBinItems: [] });
  },

  resetRecycleBin: () => {
    const { isMuted } = get();
    void playWin7Sound("click", isMuted);
    set({ recycleBinItems: INITIAL_RECYCLE_BIN_ITEMS });
  },
}));
