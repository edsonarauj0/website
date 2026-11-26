"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Rnd } from "react-rnd";
import { m } from "framer-motion";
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
  const contactNudgeNonce = useWindowStore((s) => s.contactNudgeNonce);
  const focusWindow = useWindowStore((s) => s.focusWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useWindowStore((s) => s.toggleMaximizeWindow);
  const updateWindowPosition = useWindowStore((s) => s.updateWindowPosition);
  const updateWindowSize = useWindowStore((s) => s.updateWindowSize);
  const setWindowTransforming = useWindowStore((s) => s.setWindowTransforming);

  const [isNudging, setIsNudging] = useState(false);
  const prevNudgeNonceRef = useRef(contactNudgeNonce);

  useEffect(() => {
    if (win.id !== "contact") return;
    if (contactNudgeNonce === prevNudgeNonceRef.current) return;
    prevNudgeNonceRef.current = contactNudgeNonce;

    setIsNudging(true);
    const timer = setTimeout(() => {
      setIsNudging(false);
    }, 560);
    return () => clearTimeout(timer);
  }, [win.id, contactNudgeNonce]);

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
      onDragStart={() => {
        setWindowTransforming(true);
      }}
      onDragStop={(_e, data) => {
        setWindowTransforming(false);
        updateWindowPosition(win.id, { x: data.x, y: data.y });
      }}
      onResizeStart={() => {
        setWindowTransforming(true);
      }}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        setWindowTransforming(false);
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
      <m.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={
          isNudging
            ? {
                opacity: 1,
                scale: 1,
                x: [0, -12, 12, -10, 10, -8, 8, -5, 5, -2, 0],
                y: [0, 6, -6, 5, -5, 4, -4, 2, -2, 1, 0],
              }
            : { opacity: 1, scale: 1, x: 0, y: 0 }
        }
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={
          isNudging
            ? { duration: 0.54, ease: "easeInOut" }
            : { duration: 0.16, ease: "easeOut" }
        }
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
      </m.div>
    </Rnd>
  );
}
