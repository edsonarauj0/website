"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { DESKTOP_SHORTCUTS, PROFILE } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon } from "@/components/icons/Win7Icons";

export function StartMenu() {
  const isStartMenuOpen = useWindowStore((s) => s.isStartMenuOpen);
  const openWindow = useWindowStore((s) => s.openWindow);
  const closeStartMenu = useWindowStore((s) => s.closeStartMenu);
  const restartComputer = useWindowStore((s) => s.restartComputer);
  const showGadgets = useWindowStore((s) => s.showGadgets);
  const toggleGadgets = useWindowStore((s) => s.toggleGadgets);
  const [query, setQuery] = useState("");

  const filteredApps = DESKTOP_SHORTCUTS.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {isStartMenuOpen && (
        <m.aside
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.98 }}
          transition={{ duration: 0.14, ease: "easeOut" }}
          className="start-menu"
          aria-label="Menu Iniciar"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="start-menu-columns">
            <div className="start-menu-left">
              <div className="start-menu-programs">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    className="start-program-item"
                    onClick={() => {
                      openWindow(app.id);
                      setQuery("");
                    }}
                  >
                    <AppIcon id={app.id} size={26} />
                    <span className="start-program-text">
                      <strong>{app.label}</strong>
                      <small>{app.description}</small>
                    </span>
                  </button>
                ))}

                {filteredApps.length === 0 && (
                  <p className="start-empty">Nenhum programa encontrado.</p>
                )}
              </div>

              <div className="start-search-wrap">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pesquisar programas..."
                  aria-label="Pesquisar programas"
                />
              </div>
            </div>

            <div className="start-menu-right">
              <div className="start-user-badge">
                <div className="start-user-avatar">
                  <img src={PROFILE.avatar} alt={PROFILE.name} className="start-user-avatar-img" />
                </div>
                <span className="start-user-name">{PROFILE.name}</span>
              </div>

              <nav className="start-places" aria-label="Atalhos rápidos">
                <button type="button" onClick={() => openWindow("computer")}>
                  Computador
                </button>
                <button type="button" onClick={() => openWindow("about")}>
                  Sobre Mim
                </button>
                <button type="button" onClick={() => openWindow("projects")}>
                  Meus Projetos
                </button>
                <button type="button" onClick={() => openWindow("photos")}>
                  Minhas Fotos
                </button>
                <button type="button" onClick={() => openWindow("skills")}>
                  Habilidades
                </button>
                <button type="button" onClick={() => openWindow("contact")}>
                  Contato (MSN)
                </button>
                <button type="button" onClick={() => openWindow("browser")}>
                  Internet Explorer
                </button>
                <button type="button" onClick={() => openWindow("calculator")}>
                  Calculadora
                </button>
                <button type="button" onClick={() => openWindow("minesweeper")}>
                  Campo Minado
                </button>
                <button type="button" onClick={() => openWindow("memoryGame")}>
                  Purble Pairs
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleGadgets();
                    closeStartMenu();
                  }}
                >
                  {showGadgets ? "Ocultar Gadgets" : "Mostrar Gadgets"}
                </button>
                <hr className="start-divider" />
                <a href={PROFILE.github} target="_blank" rel="noreferrer" onClick={closeStartMenu}>
                  GitHub ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" onClick={closeStartMenu}>
                  LinkedIn ↗
                </a>
                <a href={PROFILE.instagram} target="_blank" rel="noreferrer" onClick={closeStartMenu}>
                  Instagram ↗
                </a>
                <a href={PROFILE.twitter} target="_blank" rel="noreferrer" onClick={closeStartMenu}>
                  Twitter / X ↗
                </a>
                <a href={PROFILE.resumePdf} target="_blank" rel="noreferrer" onClick={closeStartMenu}>
                  Currículo (PDF) ↗
                </a>
              </nav>

              <div className="start-power-bar">
                <button
                  type="button"
                  className="start-restart-btn"
                  onClick={restartComputer}
                  title="Rever animação de inicialização do Portfólio"
                >
                  ↻ Reiniciar
                </button>
              </div>
            </div>
          </div>
        </m.aside>
      )}
    </AnimatePresence>
  );
}
