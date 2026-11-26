"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { DESKTOP_SHORTCUTS } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon } from "@/components/icons/Win7Icons";

function isTouchOrCompactScreen() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
}

interface ContextMenuState {
  x: number;
  y: number;
}

export function DesktopIcons() {
  const selectedIconId = useWindowStore((s) => s.selectedIconId);
  const projectNotificationCount = useWindowStore((s) => s.projectNotificationCount);
  const recycleBinCount = useWindowStore((s) => s.recycleBinItems.length);
  const selectIcon = useWindowStore((s) => s.selectIcon);
  const openWindow = useWindowStore((s) => s.openWindow);
  const emptyRecycleBin = useWindowStore((s) => s.emptyRecycleBin);
  const resetRecycleBin = useWindowStore((s) => s.resetRecycleBin);

  const [recycleMenu, setRecycleMenu] = useState<ContextMenuState | null>(null);

  useEffect(() => {
    if (!recycleMenu) return;

    const closeMenu = () => setRecycleMenu(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRecycleMenu(null);
    };

    window.addEventListener("click", closeMenu);
    window.addEventListener("contextmenu", closeMenu);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("click", closeMenu);
      window.removeEventListener("contextmenu", closeMenu);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [recycleMenu]);

  return (
    <>
      <ul className="desktop-icons" aria-label="Ícones da área de trabalho">
        {DESKTOP_SHORTCUTS.map((shortcut) => {
          const isSelected = selectedIconId === shortcut.id;
          const badgeCount = shortcut.id === "projects" ? projectNotificationCount : 0;
          const isRecycleBin = shortcut.id === "recycleBin";
          const tooltip = isRecycleBin
            ? recycleBinCount > 0
              ? `Lixeira (${recycleBinCount} ${recycleBinCount === 1 ? "item" : "itens"}) — clique com o botão direito para opções`
              : "Lixeira (vazia)"
            : shortcut.description;

          return (
            <li key={shortcut.id} className="desktop-icon-item">
              <button
                type="button"
                title={tooltip}
                className={`desktop-icon ${isSelected ? "is-selected" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setRecycleMenu(null);
                  if (isTouchOrCompactScreen()) {
                    openWindow(shortcut.id);
                  } else {
                    selectIcon(shortcut.id);
                  }
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setRecycleMenu(null);
                  openWindow(shortcut.id);
                }}
                onContextMenu={(e) => {
                  if (!isRecycleBin) return;
                  e.preventDefault();
                  e.stopPropagation();
                  selectIcon("recycleBin");
                  const maxX = Math.max(12, window.innerWidth - 208);
                  const maxY = Math.max(12, window.innerHeight - 165);
                  setRecycleMenu({
                    x: Math.min(e.clientX, maxX),
                    y: Math.min(e.clientY, maxY),
                  });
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

      {recycleMenu && (
        <div
          className="win7-context-menu"
          role="menu"
          aria-label="Menu de contexto da Lixeira"
          style={{ left: recycleMenu.x, top: recycleMenu.y }}
          onClick={(e) => e.stopPropagation()}
          onContextMenu={(e) => e.preventDefault()}
        >
          <button
            type="button"
            role="menuitem"
            className="win7-context-item is-default"
            onClick={() => {
              setRecycleMenu(null);
              openWindow("recycleBin");
            }}
          >
            Abrir
          </button>
          <button
            type="button"
            role="menuitem"
            className="win7-context-item"
            disabled={recycleBinCount === 0}
            onClick={() => {
              setRecycleMenu(null);
              emptyRecycleBin();
            }}
          >
            Esvaziar Lixeira
          </button>
          {recycleBinCount === 0 && (
            <>
              <div className="win7-context-sep" role="separator" />
              <button
                type="button"
                role="menuitem"
                className="win7-context-item"
                onClick={() => {
                  setRecycleMenu(null);
                  resetRecycleBin();
                }}
              >
                Restaurar itens de exemplo
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
