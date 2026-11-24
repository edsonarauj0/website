"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon } from "@/components/icons/Win7Icons";

export function NotificationBalloon() {
  const isBalloonVisible = useWindowStore((s) => s.isBalloonVisible);
  const dismissBalloon = useWindowStore((s) => s.dismissBalloon);
  const openWindow = useWindowStore((s) => s.openWindow);

  useEffect(() => {
    if (!isBalloonVisible) return;
    const autoHide = setTimeout(() => {
      dismissBalloon();
    }, 10000);
    return () => clearTimeout(autoHide);
  }, [isBalloonVisible, dismissBalloon]);

  return (
    <AnimatePresence>
      {isBalloonVisible && (
        <motion.aside
          key="win7-balloon"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="win7-balloon"
          role="status"
          aria-live="polite"
          onClick={(e) => {
            e.stopPropagation();
            openWindow("projects");
          }}
        >
          <div className="win7-balloon-header">
            <div className="win7-balloon-title">
              <AppIcon id="projects" size={18} />
              <strong>Meus Projetos</strong>
            </div>
            <button
              type="button"
              className="win7-balloon-close"
              aria-label="Fechar notificação"
              onClick={(e) => {
                e.stopPropagation();
                dismissBalloon();
              }}
            >
              ×
            </button>
          </div>

          <p className="win7-balloon-body">
            <strong>{PROJECTS.length} projetos</strong> disponíveis em <em>Meus Projetos</em>.
            Clique aqui para ver os detalhes.
          </p>

          <div className="win7-balloon-footer">
            <span className="win7-balloon-hint">Clique para abrir</span>
          </div>

          <span className="win7-balloon-arrow" aria-hidden="true" />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
