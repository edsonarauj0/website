"use client";

import type { ReactNode } from "react";
import { Rnd } from "react-rnd";
import { motion } from "framer-motion";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon } from "@/components/icons/Win7Icons";
import type { WindowState } from "@/types/window";

interface WindowFrameProps {
  win: WindowState;
  children: ReactNode;
}

export function WindowFrame({ win, children }: WindowFrameProps) {
  const activeWindowId = useWindowStore((s) => s.activeWindowId);
  const focusWindow = useWindowStore((s) => s.focusWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useWindowStore((s) => s.toggleMaximizeWindow);
  const updateWindowPosition = useWindowStore((s) => s.updateWindowPosition);
  const updateWindowSize = useWindowStore((s) => s.updateWindowSize);

  const isActive = activeWindowId === win.id;

  return (
    <Rnd
      size={
        win.isMaximized
          ? { width: "100%", height: "100%" }
          : { width: win.size.width, height: win.size.height }
      }
      position={win.isMaximized ? { x: 0, y: 0 } : win.position}
      minWidth={win.minWidth}
      minHeight={win.minHeight}
      bounds="parent"
      dragHandleClassName="window-drag-handle"
      cancel=".title-bar-controls, .title-bar-controls *"
      disableDragging={win.isMaximized}
      enableResizing={!win.isMaximized}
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
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 14 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className={`window glass aero-window ${isActive ? "active" : ""} ${
          win.isMaximized ? "is-maximized" : ""
        }`}
      >
        <div
          className="title-bar window-drag-handle"
          onDoubleClick={() => toggleMaximizeWindow(win.id)}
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
            <button
              type="button"
              aria-label={win.isMaximized ? "Restore" : "Maximize"}
              title={win.isMaximized ? "Restaurar" : "Maximizar"}
              onClick={() => toggleMaximizeWindow(win.id)}
            />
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
