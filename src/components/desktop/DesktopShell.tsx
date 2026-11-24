"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { useWindowStore } from "@/store/useWindowStore";
import { flushPendingStartup, unlockAudio } from "@/lib/win7Audio";
import type { AppId } from "@/types/window";
import { BootScreen } from "./BootScreen";
import { DesktopIcons } from "./DesktopIcons";
import { WindowFrame } from "./WindowFrame";
import { NotificationBalloon } from "./NotificationBalloon";
import { StartMenu } from "./StartMenu";
import { Taskbar } from "./Taskbar";
import { NotepadApp } from "@/components/apps/NotepadApp";
import { AboutApp } from "@/components/apps/AboutApp";
import { ProjectsApp } from "@/components/apps/ProjectsApp";
import { PhotosPlayerApp } from "@/components/apps/PhotosPlayerApp";
import { SkillsApp } from "@/components/apps/SkillsApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { MinesweeperApp } from "@/components/apps/MinesweeperApp";

function renderAppContent(id: AppId): ReactNode {
  switch (id) {
    case "readme":
      return <NotepadApp />;
    case "about":
      return <AboutApp />;
    case "projects":
      return <ProjectsApp />;
    case "photos":
      return <PhotosPlayerApp />;
    case "skills":
      return <SkillsApp />;
    case "contact":
      return <ContactApp />;
    case "minesweeper":
      return <MinesweeperApp />;
  }
}

export function DesktopShell() {
  const windows = useWindowStore((s) => s.windows);
  const bootPhase = useWindowStore((s) => s.bootPhase);
  const hasTriggeredProjectNotif = useWindowStore((s) => s.hasTriggeredProjectNotif);
  const closeStartMenu = useWindowStore((s) => s.closeStartMenu);
  const selectIcon = useWindowStore((s) => s.selectIcon);
  const triggerProjectNotification = useWindowStore((s) => s.triggerProjectNotification);

  useEffect(() => {
    const handleFirstInteraction = async () => {
      const unlocked = await unlockAudio();
      if (unlocked) {
        flushPendingStartup(useWindowStore.getState().isMuted);
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  useEffect(() => {
    if (bootPhase !== "ready" || hasTriggeredProjectNotif) return;

    const timer = setTimeout(() => {
      triggerProjectNotification();
    }, 3200);

    return () => clearTimeout(timer);
  }, [bootPhase, hasTriggeredProjectNotif, triggerProjectNotification]);

  const openWindows = Object.values(windows).filter((win) => win.isOpen);

  return (
    <main
      className="aero-desktop"
      onClick={() => {
        closeStartMenu();
        selectIcon(null);
      }}
    >
      <div className="aero-wallpaper-glow" aria-hidden="true" />

      <div className="desktop-workspace">
        <DesktopIcons />

        <AnimatePresence>
          {openWindows.map((win) => (
            <WindowFrame key={win.id} win={win}>
              {renderAppContent(win.id)}
            </WindowFrame>
          ))}
        </AnimatePresence>
      </div>

      <NotificationBalloon />
      <StartMenu />
      <Taskbar />
      <BootScreen />
    </main>
  );
}
