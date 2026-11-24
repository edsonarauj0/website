"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import {
  isAudioUnlocked,
  onAudioUnlock,
  playWin7Sound,
  queueStartupIfBlocked,
  unlockAudio,
} from "@/lib/win7Audio";

export function BootScreen() {
  const bootPhase = useWindowStore((s) => s.bootPhase);
  const setBootPhase = useWindowStore((s) => s.setBootPhase);
  const isMuted = useWindowStore((s) => s.isMuted);
  const [soundReady, setSoundReady] = useState(false);

  useEffect(() => {
    setSoundReady(isAudioUnlocked());
    return onAudioUnlock(() => setSoundReady(true));
  }, []);

  useEffect(() => {
    if (bootPhase === "booting") {
      const toWelcome = setTimeout(() => {
        setBootPhase("welcome");
      }, 650);
      return () => clearTimeout(toWelcome);
    }

    if (bootPhase === "welcome") {
      const mutedNow = useWindowStore.getState().isMuted;
      void (async () => {
        const played = await playWin7Sound("startup", mutedNow);
        if (!played) {
          queueStartupIfBlocked(mutedNow);
        }
      })();

      const toReady = setTimeout(() => {
        setBootPhase("ready");
      }, 550);
      return () => clearTimeout(toReady);
    }
  }, [bootPhase, setBootPhase]);

  const handleEnableSound = async () => {
    const unlocked = await unlockAudio();
    if (unlocked) {
      setSoundReady(true);
      if (bootPhase === "welcome") {
        void playWin7Sound("startup", isMuted);
      } else {
        void playWin7Sound("click", isMuted);
      }
    }
  };

  const handleSkip = async () => {
    await unlockAudio();
    void playWin7Sound("startup", isMuted);
    setBootPhase("ready");
  };

  return (
    <AnimatePresence>
      {bootPhase !== "ready" && (
        <m.div
          key="win7-boot-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={`boot-screen ${bootPhase === "welcome" ? "is-welcome" : "is-booting"}`}
          onClick={() => {
            if (!soundReady) {
              void handleEnableSound();
            }
          }}
        >
          <AnimatePresence mode="wait">
            {bootPhase === "booting" ? (
              <m.div
                key="boot-stage"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="boot-stage"
              >
                <div className="boot-orbs-container" aria-hidden="true">
                  <div className="boot-halo" />

                  <m.span
                    className="boot-orb orb-red"
                    initial={{ x: -46, y: -36, scale: 0.5 }}
                    animate={{ x: -13, y: -11, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  <m.span
                    className="boot-orb orb-green"
                    initial={{ x: 46, y: -34, scale: 0.5 }}
                    animate={{ x: 13, y: -9, scale: 1 }}
                    transition={{ duration: 0.52, ease: "easeOut" }}
                  />
                  <m.span
                    className="boot-orb orb-blue"
                    initial={{ x: -44, y: 38, scale: 0.5 }}
                    animate={{ x: -13, y: 12, scale: 1 }}
                    transition={{ duration: 0.52, ease: "easeOut" }}
                  />
                  <m.span
                    className="boot-orb orb-yellow"
                    initial={{ x: 46, y: 36, scale: 0.5 }}
                    animate={{ x: 13, y: 13, scale: 1 }}
                    transition={{ duration: 0.54, ease: "easeOut" }}
                  />
                </div>

                <p className="boot-title">Iniciando o Portfólio</p>

                <p className="boot-copyright">© Edson Araújo</p>
              </m.div>
            ) : (
              <m.div
                key="welcome-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="welcome-stage"
              >
                <div className="welcome-center">
                  <div className="welcome-spinner" aria-hidden="true" />
                  <h1 className="welcome-heading">Bem-vindo</h1>
                </div>
                <p className="welcome-sub">{PROFILE.name}</p>
                <div className="welcome-brand">
                  <span>Portfólio</span>
                  <small>Edson Araújo</small>
                </div>
              </m.div>
            )}
          </AnimatePresence>

          <div className="boot-controls" onClick={(e) => e.stopPropagation()}>
            {!soundReady && !isMuted && (
              <button type="button" className="boot-pill-btn" onClick={handleEnableSound}>
                🔊 Ativar som
              </button>
            )}
            <button type="button" className="boot-pill-btn" onClick={handleSkip}>
              Pular ▸
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
