"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
      }, 2800);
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
      }, 1900);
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
        <motion.div
          key="win7-boot-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className={`boot-screen ${bootPhase === "welcome" ? "is-welcome" : "is-booting"}`}
          onClick={() => {
            if (!soundReady) {
              void handleEnableSound();
            }
          }}
        >
          <AnimatePresence mode="wait">
            {bootPhase === "booting" ? (
              <motion.div
                key="boot-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="boot-stage"
              >
                <div className="boot-orbs-container" aria-hidden="true">
                  <div className="boot-halo" />

                  <motion.span
                    className="boot-orb orb-red"
                    initial={{ x: -58, y: -46, scale: 0.35, opacity: 0 }}
                    animate={{
                      x: [-58, -14, -13],
                      y: [-46, -12, -11],
                      scale: [0.35, 1.08, 1],
                      opacity: [0, 1, 1],
                    }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                  <motion.span
                    className="boot-orb orb-green"
                    initial={{ x: 58, y: -42, scale: 0.35, opacity: 0 }}
                    animate={{
                      x: [58, 14, 13],
                      y: [-42, -10, -9],
                      scale: [0.35, 1.08, 1],
                      opacity: [0, 1, 1],
                    }}
                    transition={{ duration: 1.55, delay: 0.08, ease: "easeInOut" }}
                  />
                  <motion.span
                    className="boot-orb orb-blue"
                    initial={{ x: -56, y: 48, scale: 0.35, opacity: 0 }}
                    animate={{
                      x: [-56, -14, -13],
                      y: [48, 13, 12],
                      scale: [0.35, 1.08, 1],
                      opacity: [0, 1, 1],
                    }}
                    transition={{ duration: 1.55, delay: 0.14, ease: "easeInOut" }}
                  />
                  <motion.span
                    className="boot-orb orb-yellow"
                    initial={{ x: 58, y: 46, scale: 0.35, opacity: 0 }}
                    animate={{
                      x: [58, 14, 13],
                      y: [46, 14, 13],
                      scale: [0.35, 1.08, 1],
                      opacity: [0, 1, 1],
                    }}
                    transition={{ duration: 1.6, delay: 0.2, ease: "easeInOut" }}
                  />
                </div>

                <motion.p
                  className="boot-title"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.6 }}
                >
                  Iniciando o Portfólio
                </motion.p>

                <p className="boot-copyright">© Edson Araújo</p>
              </motion.div>
            ) : (
              <motion.div
                key="welcome-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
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
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className="boot-controls"
            onClick={(e) => e.stopPropagation()}
          >
            {!soundReady && !isMuted && (
              <button type="button" className="boot-pill-btn" onClick={handleEnableSound}>
                🔊 Ativar som
              </button>
            )}
            <button type="button" className="boot-pill-btn" onClick={handleSkip}>
              Pular ▸
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
