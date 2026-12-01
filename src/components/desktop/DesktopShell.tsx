"use client";

import { useEffect, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, LazyMotion, domAnimation } from "framer-motion";
import { useWindowStore } from "@/store/useWindowStore";
import { flushPendingStartup, unlockAudio } from "@/lib/win7Audio";
import type { AppId } from "@/types/window";
import { BootScreen } from "./BootScreen";
import { DesktopIcons } from "./DesktopIcons";
import { DesktopGadgets } from "./DesktopGadgets";
import { WindowFrame } from "./WindowFrame";
import { Taskbar } from "./Taskbar";
import { AboutApp } from "@/components/apps/AboutApp";
import { NotepadApp } from "@/components/apps/NotepadApp";
const ProjectsApp = dynamic(
  () => import("@/components/apps/ProjectsApp").then((mod) => mod.ProjectsApp),
  { ssr: false }
);
const PhotosPlayerApp = dynamic(
  () => import("@/components/apps/PhotosPlayerApp").then((mod) => mod.PhotosPlayerApp),
  { ssr: false }
);
const SkillsApp = dynamic(
  () => import("@/components/apps/SkillsApp").then((mod) => mod.SkillsApp),
  { ssr: false }
);
const ContactApp = dynamic(
  () => import("@/components/apps/ContactApp").then((mod) => mod.ContactApp),
  { ssr: false }
);
const MinesweeperApp = dynamic(
  () => import("@/components/apps/MinesweeperApp").then((mod) => mod.MinesweeperApp),
  { ssr: false }
);
const MemoryGameApp = dynamic(
  () => import("@/components/apps/MemoryGameApp").then((mod) => mod.MemoryGameApp),
  { ssr: false }
);
const InternetExplorerApp = dynamic(
  () =>
    import("@/components/apps/InternetExplorerApp").then((mod) => mod.InternetExplorerApp),
  { ssr: false }
);
const CalculatorApp = dynamic(
  () => import("@/components/apps/CalculatorApp").then((mod) => mod.CalculatorApp),
  { ssr: false }
);
const MyComputerApp = dynamic(
  () => import("@/components/apps/MyComputerApp").then((mod) => mod.MyComputerApp),
  { ssr: false }
);
const RecycleBinApp = dynamic(
  () => import("@/components/apps/RecycleBinApp").then((mod) => mod.RecycleBinApp),
  { ssr: false }
);
const StartMenu = dynamic(() => import("./StartMenu").then((mod) => mod.StartMenu), {
  ssr: false,
});
const NotificationBalloon = dynamic(
  () => import("./NotificationBalloon").then((mod) => mod.NotificationBalloon),
  { ssr: false }
);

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
    case "memoryGame":
      return <MemoryGameApp />;
    case "browser":
      return <InternetExplorerApp />;
    case "calculator":
      return <CalculatorApp />;
    case "computer":
      return <MyComputerApp />;
    case "recycleBin":
      return <RecycleBinApp />;
  }
}

export function DesktopShell() {
  const windows = useWindowStore((s) => s.windows);
  const bootPhase = useWindowStore((s) => s.bootPhase);
  const isStartMenuOpen = useWindowStore((s) => s.isStartMenuOpen);
  const isBalloonVisible = useWindowStore((s) => s.isBalloonVisible);
  const hasTriggeredProjectNotif = useWindowStore((s) => s.hasTriggeredProjectNotif);
  const hasAutoOpenedAbout = useWindowStore((s) => s.hasAutoOpenedAbout);
  const closeStartMenu = useWindowStore((s) => s.closeStartMenu);
  const selectIcon = useWindowStore((s) => s.selectIcon);
  const triggerProjectNotification = useWindowStore((s) => s.triggerProjectNotification);
  const triggerAutoOpenAbout = useWindowStore((s) => s.triggerAutoOpenAbout);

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

  useEffect(() => {
    if (bootPhase !== "ready" || hasAutoOpenedAbout) return;

    const timer = setTimeout(() => {
      triggerAutoOpenAbout();
    }, 1000);

    return () => clearTimeout(timer);
  }, [bootPhase, hasAutoOpenedAbout, triggerAutoOpenAbout]);

  const openWindows = Object.values(windows).filter((win) => win.isOpen);

  return (
    <LazyMotion features={domAnimation}>
      <main
        className="aero-desktop"
        onClick={() => {
          closeStartMenu();
          selectIcon(null);
        }}
      >
        <Image
          src="/wallpapers/aero-wallpaper.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="aero-wallpaper-img"
        />
        <div className="aero-wallpaper-glow" aria-hidden="true" />

        <div className="desktop-workspace">
          <DesktopIcons />
          <DesktopGadgets />

          <AnimatePresence initial={false}>
            {openWindows.map((win) => (
              <WindowFrame key={win.id} win={win}>
                {renderAppContent(win.id)}
              </WindowFrame>
            ))}
          </AnimatePresence>
        </div>

        {isBalloonVisible && <NotificationBalloon />}
        {isStartMenuOpen && <StartMenu />}
        <Taskbar />
        <BootScreen />
      </main>
    </LazyMotion>
  );
}
