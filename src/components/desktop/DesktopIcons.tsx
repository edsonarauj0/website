"use client";

import { AnimatePresence, m } from "framer-motion";
import { DESKTOP_SHORTCUTS } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon } from "@/components/icons/Win7Icons";

function isTouchOrCompactScreen() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
}

export function DesktopIcons() {
  const selectedIconId = useWindowStore((s) => s.selectedIconId);
  const projectNotificationCount = useWindowStore((s) => s.projectNotificationCount);
  const selectIcon = useWindowStore((s) => s.selectIcon);
  const openWindow = useWindowStore((s) => s.openWindow);

  return (
    <ul className="desktop-icons" aria-label="Ícones da área de trabalho">
      {DESKTOP_SHORTCUTS.map((shortcut) => {
        const isSelected = selectedIconId === shortcut.id;
        const badgeCount = shortcut.id === "projects" ? projectNotificationCount : 0;

        return (
          <li key={shortcut.id} className="desktop-icon-item">
            <button
              type="button"
              title={shortcut.description}
              className={`desktop-icon ${isSelected ? "is-selected" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                if (isTouchOrCompactScreen()) {
                  openWindow(shortcut.id);
                } else {
                  selectIcon(shortcut.id);
                }
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                openWindow(shortcut.id);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  openWindow(shortcut.id);
                }
              }}
            >
              <span className="desktop-icon-glyph">
                <AppIcon id={shortcut.id} size={42} />

                <AnimatePresence>
                  {badgeCount > 0 && (
                    <m.span
                      key="projects-badge"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 520, damping: 22 }}
                      className="notif-badge"
                      aria-label={`${badgeCount} notificações de projetos`}
                    >
                      {badgeCount}
                    </m.span>
                  )}
                </AnimatePresence>
              </span>
              <span className="desktop-icon-label">{shortcut.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
