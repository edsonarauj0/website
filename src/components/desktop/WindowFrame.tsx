"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Rnd } from "react-rnd";
import { motion } from "framer-motion";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon } from "@/components/icons/Win7Icons";
import type { WindowState } from "@/types/window";

interface WindowFrameProps {
  win: WindowState;
  children: ReactNode;
}

const MOBILE_BREAKPOINT = 768;
const TASKBAR_HEIGHT = 44;

function useViewport() {
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });

  useEffect(() => {
    const update = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return viewport;
}

export function WindowFrame({ win, children }: WindowFrameProps) {
  const activeWindowId = useWindowStore((s) => s.activeWindowId);
  const focusWindow = useWindowStore((s) => s.focusWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useWindowStore((s) => s.toggleMaximizeWindow);
  const updateWindowPosition = useWindowStore((s) => s.updateWindowPosition);
  const updateWindowSize = useWindowStore((s) => s.updateWindowSize);

  const viewport = useViewport();
  const isMobile = viewport.width < MOBILE_BREAKPOINT;
  const isFullscreen = isMobile || win.isMaximized;
  const isActive = activeWindowId === win.id;

  const workspaceWidth = Math.max(320, viewport.width);
  const workspaceHeight = Math.max(260, viewport.height - TASKBAR_HEIGHT);

  const safeWidth = Math.min(win.size.width, workspaceWidth - 16);
  const safeHeight = Math.min(win.size.height, workspaceHeight - 16);
  const safeX = Math.max(8, Math.min(win.position.x, Math.max(8, workspaceWidth - safeWidth - 8)));
  const safeY = Math.max(8, Math.min(win.position.y, Math.max(8, workspaceHeight - safeHeight - 8)));

  return (
    <Rnd
      size={
        isFullscreen
          ? { width: "100%", height: "100%" }
          : { width: safeWidth, height: safeHeight }
      }
      position={isFullscreen ? { x: 0, y: 0 } : { x: safeX, y: safeY }}
      minWidth={isMobile ? undefined : Math.min(win.minWidth, workspaceWidth - 16)}
      minHeight={isMobile ? undefined : Math.min(win.minHeight, workspaceHeight - 16)}
      bounds="parent"
      dragHandleClassName="window-drag-handle"
      cancel=".title-bar-controls, .title-bar-controls *"
      disableDragging={isFullscreen}
      enableResizing={!isFullscreen}
      style={{
        zIndex: win.zIndex,
        display: win.isMinimized ? "none" : "block",
      }}
      onMouseDown={() => {
        if (!isActive) focusWindow(win.id);
      }}
      onDragStop={(_e, data) => {
        updateWindowPosition(win.id, { x: data.x, y: data.y });
      }}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        updateWindowSize(
          win.id,
          {
            width: parseInt(ref.style.width, 10),
            height: parseInt(ref.style.height, 10),
          },
          position
        );
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className={`window glass aero-window ${isActive ? "active" : ""} ${
          isFullscreen ? "is-maximized" : ""
        }`}
      >
        <div
          className="title-bar window-drag-handle"
          onDoubleClick={() => {
            if (!isMobile) toggleMaximizeWindow(win.id);
          }}
        >
          <div className="title-bar-text aero-title-text">
            <AppIcon id={win.id} size={16} />
            <span>{win.title}</span>
          </div>
          <div className="title-bar-controls">
            <button
              type="button"
              aria-label="Minimize"
              title="Minimizar"
              onClick={() => minimizeWindow(win.id)}
            />
            {!isMobile && (
              <button
                type="button"
                aria-label={win.isMaximized ? "Restore" : "Maximize"}
                title={win.isMaximized ? "Restaurar" : "Maximizar"}
                onClick={() => toggleMaximizeWindow(win.id)}
              />
            )}
            <button
              type="button"
              aria-label="Close"
              title="Fechar"
              onClick={() => closeWindow(win.id)}
            />
          </div>
        </div>

        <div className="window-body aero-window-body">{children}</div>
      </motion.div>
    </Rnd>
  );
}
