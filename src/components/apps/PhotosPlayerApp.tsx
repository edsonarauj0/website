"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PhotoItem } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { playWin7Sound } from "@/lib/win7Audio";

const SLIDESHOW_INTERVAL_MS = 4500;
type PlayerView = "now-playing" | "library";

export function PhotosPlayerApp() {
  const isMuted = useWindowStore((s) => s.isMuted);

  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [view, setView] = useState<PlayerView>("now-playing");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);

  useEffect(() => {
    let active = true;
    async function loadPhotos() {
      try {
        const res = await fetch("/api/photos", { cache: "no-store" });
        if (!res.ok) throw new Error("Falha ao buscar fotos");
        const data = (await res.json()) as { photos?: PhotoItem[] };
        if (active) {
          setPhotos(Array.isArray(data.photos) ? data.photos : []);
          setErrorMsg(null);
        }
      } catch {
        if (active) {
          setErrorMsg("Não foi possível carregar a galeria.");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }
    void loadPhotos();
    return () => {
      active = false;
    };
  }, []);

  const currentPhoto = photos[currentIndex] ?? photos[0] ?? null;

  const resetTransforms = () => {
    setZoom(1);
    setRotation(0);
  };

  const goToIndex = (index: number, playAudio = true) => {
    if (photos.length === 0) return;
    const wrapped = (index + photos.length) % photos.length;
    setCurrentIndex(wrapped);
    setSlideProgress(0);
    resetTransforms();
    if (playAudio) {
      void playWin7Sound("click", isMuted);
    }
  };

  const handleNext = () => goToIndex(currentIndex + 1);
  const handlePrev = () => goToIndex(currentIndex - 1);

  const handleTogglePlay = () => {
    if (photos.length <= 1) return;
    void playWin7Sound("click", isMuted);
    setView("now-playing");
    setIsPlaying((prev) => !prev);
  };

  useEffect(() => {
    if (!isPlaying || photos.length <= 1) {
      setSlideProgress(0);
      return;
    }

    const stepMs = 100;
    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += stepMs;
      const pct = Math.min(100, (elapsed / SLIDESHOW_INTERVAL_MS) * 100);
      setSlideProgress(pct);

      if (elapsed >= SLIDESHOW_INTERVAL_MS) {
        elapsed = 0;
        setSlideProgress(0);
        setCurrentIndex((prev) => (prev + 1) % photos.length);
        setZoom(1);
        setRotation(0);
      }
    }, stepMs);

    return () => clearInterval(timer);
  }, [isPlaying, photos.length]);

  return (
    <div className="wmp-shell">
      <div className="wmp-topbar">
        <nav className="wmp-topbar-left" aria-label="Modos do Media Player">
          <button
            type="button"
            aria-pressed={view === "now-playing"}
            className={`wmp-tab-btn ${view === "now-playing" ? "is-active" : ""}`}
            onClick={() => {
              void playWin7Sound("click", isMuted);
              setView("now-playing");
            }}
          >
            Em Execução
          </button>
          <button
            type="button"
            aria-pressed={view === "library"}
            className={`wmp-tab-btn ${view === "library" ? "is-active" : ""}`}
            onClick={() => {
              void playWin7Sound("click", isMuted);
              setIsPlaying(false);
              setView("library");
            }}
          >
            Biblioteca ({photos.length})
          </button>
        </nav>

        <span className="wmp-counter">
          {photos.length > 0 ? `Foto ${currentIndex + 1} de ${photos.length}` : "Galeria"}
        </span>
      </div>

      {isLoading ? (
        <div className="wmp-stage wmp-center-message">
          <p>Carregando biblioteca de fotos...</p>
        </div>
      ) : errorMsg ? (
        <div className="wmp-stage wmp-center-message">
          <p>{errorMsg}</p>
        </div>
      ) : photos.length === 0 ? (
        <div className="wmp-stage wmp-center-message">
          <p>Nenhuma foto cadastrada ainda.</p>
        </div>
      ) : view === "library" ? (
        <div className="wmp-stage wmp-library-scroll">
          <div className="wmp-library-grid">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className={`wmp-library-card ${idx === currentIndex ? "is-active" : ""}`}
                onClick={() => {
                  goToIndex(idx);
                  setView("now-playing");
                }}
              >
                <div className="wmp-library-thumb">
                  <img src={photo.src} alt={photo.title} />
                </div>
                <strong className="wmp-library-title">{photo.title}</strong>
                <span className="wmp-library-date">{photo.date}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="wmp-stage">
            <div className="wmp-photo-viewport">
              <AnimatePresence mode="wait">
                {currentPhoto && (
                  <motion.div
                    key={currentPhoto.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="wmp-photo-frame"
                  >
                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.title}
                      className="wmp-photo-img"
                      style={{
                        transform: `scale(${zoom}) rotate(${rotation}deg)`,
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {currentPhoto && (
              <div className="wmp-caption-overlay">
                <div className="wmp-caption-display">
                  <div className="wmp-caption-meta">
                    <strong>{currentPhoto.title}</strong>
                    <span>{currentPhoto.date}</span>
                  </div>
                  {currentPhoto.caption && (
                    <p className="wmp-caption-text">{currentPhoto.caption}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="wmp-filmstrip" role="listbox" aria-label="Miniaturas das fotos">
            {photos.map((photo, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`wmp-thumb ${isSelected ? "is-active" : ""}`}
                  onClick={() => goToIndex(idx)}
                  title={photo.title}
                >
                  <img src={photo.src} alt={photo.title} />
                  <span>{photo.title}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="wmp-controls-dock">
        <div className="wmp-progress-track" aria-hidden="true">
          <div
            className="wmp-progress-fill"
            style={{ width: `${isPlaying ? slideProgress : 0}%` }}
          />
        </div>

        <div className="wmp-controls-row">
          <div className="wmp-controls-group">
            <button
              type="button"
              className="wmp-ctrl-btn"
              onClick={() => {
                void playWin7Sound("click", isMuted);
                setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)));
              }}
              title="Diminuir zoom"
            >
              −
            </button>
            <button
              type="button"
              className="wmp-ctrl-btn wmp-zoom-label"
              onClick={() => {
                void playWin7Sound("click", isMuted);
                resetTransforms();
              }}
              title="Resetar zoom e rotação"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="wmp-ctrl-btn"
              onClick={() => {
                void playWin7Sound("click", isMuted);
                setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)));
              }}
              title="Aumentar zoom"
            >
              +
            </button>
            <button
              type="button"
              className="wmp-ctrl-btn"
              onClick={() => {
                void playWin7Sound("click", isMuted);
                setRotation((r) => (r + 90) % 360);
              }}
              title="Girar foto 90°"
            >
              ↻
            </button>
          </div>

          <div className="wmp-transport">
            <button
              type="button"
              className="wmp-transport-btn"
              onClick={handlePrev}
              aria-label="Foto anterior"
              title="Anterior"
            >
              ⏮
            </button>

            <button
              type="button"
              className={`wmp-play-orb ${isPlaying ? "is-playing" : ""}`}
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pausar apresentação" : "Iniciar apresentação de slides"}
              title={isPlaying ? "Pausar apresentação" : "Reproduzir apresentação de slides"}
            >
              {isPlaying ? "❚❚" : "▶"}
            </button>

            <button
              type="button"
              className="wmp-transport-btn"
              onClick={handleNext}
              aria-label="Próxima foto"
              title="Próxima"
            >
              ⏭
            </button>
          </div>

          <div className="wmp-status-pill">
            <span className={`wmp-led ${isPlaying ? "is-on" : ""}`} />
            <span>{isPlaying ? "Apresentação" : "Pronto"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
