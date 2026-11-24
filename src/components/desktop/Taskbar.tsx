"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWindowStore } from "@/store/useWindowStore";
import { ActionFlagIcon, AppIcon, SpeakerIcon, StartOrbIcon } from "@/components/icons/Win7Icons";

function useLiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);

  if (!now) {
    return { time: "--:--", date: "--/--/----" };
  }

  return {
    time: now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    date: now.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }),
  };
}

export function Taskbar() {
  const windows = useWindowStore((s) => s.windows);
  const activeWindowId = useWindowStore((s) => s.activeWindowId);
  const isStartMenuOpen = useWindowStore((s) => s.isStartMenuOpen);
  const isMuted = useWindowStore((s) => s.isMuted);
  const projectNotificationCount = useWindowStore((s) => s.projectNotificationCount);
  const isBalloonVisible = useWindowStore((s) => s.isBalloonVisible);

  const toggleStartMenu = useWindowStore((s) => s.toggleStartMenu);
  const toggleFromTaskbar = useWindowStore((s) => s.toggleFromTaskbar);
  const toggleMute = useWindowStore((s) => s.toggleMute);
  const showBalloon = useWindowStore((s) => s.showBalloon);
  const dismissBalloon = useWindowStore((s) => s.dismissBalloon);
  const openWindow = useWindowStore((s) => s.openWindow);

  const openWindows = Object.values(windows).filter((w) => w.isOpen);
  const { time, date } = useLiveClock();

  const handleActionCenterClick = () => {
    if (projectNotificationCount > 0) {
      if (isBalloonVisible) {
        dismissBalloon();
      } else {
        showBalloon();
      }
    } else {
      openWindow("projects");
    }
  };

  return (
    <footer className="taskbar" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        className={`start-orb-btn ${isStartMenuOpen ? "is-open" : ""}`}
        aria-label="Menu Iniciar"
        aria-expanded={isStartMenuOpen}
        onClick={toggleStartMenu}
      >
        <StartOrbIcon size={30} />
      </button>

      <div className="taskbar-apps" role="toolbar" aria-label="Janelas abertas">
        {openWindows.map((win) => {
          const isFocused = activeWindowId === win.id && !win.isMinimized;
          return (
            <button
              key={win.id}
              type="button"
              className={`taskbar-app-btn ${isFocused ? "is-active" : ""} ${
                win.isMinimized ? "is-minimized" : ""
              }`}
              onClick={() => toggleFromTaskbar(win.id)}
              title={win.title}
            >
              <AppIcon id={win.id} size={18} />
              <span className="taskbar-app-label">{win.taskbarLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="taskbar-tray-icons">
        <button
          type="button"
          className="tray-icon-btn"
          aria-label={
            projectNotificationCount > 0
              ? `Central de Ações: ${projectNotificationCount} notificações de projetos`
              : "Central de Ações: nenhuma notificação"
          }
          title={
            projectNotificationCount > 0
              ? `${projectNotificationCount} projetos disponíveis`
              : "Notificações"
          }
          onClick={handleActionCenterClick}
        >
          <ActionFlagIcon size={16} />
          <AnimatePresence>
            {projectNotificationCount > 0 && (
              <motion.span
                key="tray-notif-dot"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 20 }}
                className="tray-notif-dot"
              />
            )}
          </AnimatePresence>
        </button>

        <button
          type="button"
          className="tray-icon-btn"
          aria-label={isMuted ? "Ativar sons do sistema" : "Silenciar sons do sistema"}
          title={isMuted ? "Som desativado (clique para ativar)" : "Som ativado (clique para silenciar)"}
          onClick={toggleMute}
        >
          <SpeakerIcon muted={isMuted} size={16} />
        </button>
      </div>

      <div className="taskbar-tray" aria-label="Relógio do sistema">
        <span className="tray-time">{time}</span>
        <span className="tray-date">{date}</span>
      </div>
    </footer>
  );
}
