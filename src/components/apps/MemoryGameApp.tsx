"use client";

import { useEffect, useRef, useState } from "react";
import { playWin7Sound } from "@/lib/win7Audio";
import { useWindowStore } from "@/store/useWindowStore";

type DifficultyKey = "beginner" | "intermediate" | "advanced";

interface DifficultyConfig {
  label: string;
  cols: number;
  rows: number;
  pairs: number;
}

interface CardSymbol {
  id: string;
  emoji: string;
  label: string;
  tint: string;
}

interface MemoryCard {
  uid: string;
  symbolId: string;
  emoji: string;
  label: string;
  tint: string;
  isMatched: boolean;
}

const DIFFICULTIES: Record<DifficultyKey, DifficultyConfig> = {
  beginner: { label: "Iniciante (4×4)", cols: 4, rows: 4, pairs: 8 },
  intermediate: { label: "Intermediário (6×4)", cols: 6, rows: 4, pairs: 12 },
  advanced: { label: "Avançado (6×6)", cols: 6, rows: 6, pairs: 18 },
};

const PURBLE_SYMBOLS: CardSymbol[] = [
  { id: "cupcake", emoji: "🧁", label: "Cupcake", tint: "#ffe4f2" },
  { id: "clover", emoji: "🍀", label: "Trevo", tint: "#e0fbe2" },
  { id: "cake", emoji: "🎂", label: "Bolo", tint: "#fff1d6" },
  { id: "strawberry", emoji: "🍓", label: "Morango", tint: "#ffe2e5" },
  { id: "butterfly", emoji: "🦋", label: "Borboleta", tint: "#dff2ff" },
  { id: "rainbow", emoji: "🌈", label: "Arco-íris", tint: "#f0e8ff" },
  { id: "crown", emoji: "👑", label: "Coroa", tint: "#fff8d6" },
  { id: "donut", emoji: "🍩", label: "Donut", tint: "#fce6d8" },
  { id: "star", emoji: "⭐", label: "Estrela", tint: "#fff6cc" },
  { id: "heart", emoji: "💖", label: "Coração", tint: "#ffe0ef" },
  { id: "icecream", emoji: "🍦", label: "Sorvete", tint: "#e3f8ff" },
  { id: "cherry", emoji: "🍒", label: "Cereja", tint: "#ffe3e6" },
  { id: "balloon", emoji: "🎈", label: "Balão", tint: "#ffe8dc" },
  { id: "flower", emoji: "🌸", label: "Flor", tint: "#ffe8f5" },
  { id: "lollipop", emoji: "🍭", label: "Pirulito", tint: "#efe3ff" },
  { id: "gift", emoji: "🎁", label: "Presente", tint: "#e4f4ff" },
  { id: "sun", emoji: "🌞", label: "Sol", tint: "#fff4cf" },
  { id: "candy", emoji: "🍬", label: "Bala", tint: "#e4fff5" },
];

const BEST_STORAGE_PREFIX = "portfolio-purble-pairs-best-";

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createDeck(difficulty: DifficultyKey): MemoryCard[] {
  const { pairs } = DIFFICULTIES[difficulty];
  const chosen = shuffleArray(PURBLE_SYMBOLS).slice(0, pairs);
  const doubled: MemoryCard[] = chosen.flatMap((sym) => [
    {
      uid: `${sym.id}-a-${Math.random().toString(36).slice(2, 7)}`,
      symbolId: sym.id,
      emoji: sym.emoji,
      label: sym.label,
      tint: sym.tint,
      isMatched: false,
    },
    {
      uid: `${sym.id}-b-${Math.random().toString(36).slice(2, 7)}`,
      symbolId: sym.id,
      emoji: sym.emoji,
      label: sym.label,
      tint: sym.tint,
      isMatched: false,
    },
  ]);
  return shuffleArray(doubled);
}

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function MemoryGameApp() {
  const isMuted = useWindowStore((s) => s.isMuted);

  const [difficulty, setDifficulty] = useState<DifficultyKey>("beginner");
  const [cards, setCards] = useState<MemoryCard[]>(() => createDeck("beginner"));
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<"idle" | "playing" | "won">("idle");
  const [peeksLeft, setPeeksLeft] = useState(2);
  const [isPeeking, setIsPeeking] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [bestMoves, setBestMoves] = useState<number | null>(null);

  const mismatchTimerRef = useRef<number | null>(null);
  const peekTimerRef = useRef<number | null>(null);

  const config = DIFFICULTIES[difficulty];
  const matchedPairs = cards.filter((c) => c.isMatched).length / 2;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`${BEST_STORAGE_PREFIX}${difficulty}`);
      setBestMoves(saved ? Number(saved) : null);
    } catch {
      setBestMoves(null);
    }
  }, [difficulty]);

  useEffect(() => {
    if (status !== "playing") return;
    const id = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [status]);

  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current) window.clearTimeout(mismatchTimerRef.current);
      if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);
    };
  }, []);

  const startNewGame = (nextDiff: DifficultyKey = difficulty) => {
    if (mismatchTimerRef.current) window.clearTimeout(mismatchTimerRef.current);
    if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);

    void playWin7Sound("click", isMuted);
    setDifficulty(nextDiff);
    setCards(createDeck(nextDiff));
    setFlippedUids([]);
    setMoves(0);
    setElapsed(0);
    setStatus("idle");
    setPeeksLeft(2);
    setIsPeeking(false);
    setIsChecking(false);
  };

  const handlePeek = () => {
    if (peeksLeft <= 0 || isPeeking || isChecking || status === "won") return;

    void playWin7Sound("notify", isMuted);
    setPeeksLeft((p) => p - 1);
    setIsPeeking(true);
    if (status === "idle") setStatus("playing");

    peekTimerRef.current = window.setTimeout(() => {
      setIsPeeking(false);
    }, 1450);
  };

  const handleCardClick = (card: MemoryCard) => {
    if (isChecking || isPeeking || status === "won") return;
    if (card.isMatched || flippedUids.includes(card.uid)) return;

    void playWin7Sound("click", isMuted);
    if (status === "idle") {
      setStatus("playing");
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length < 2) return;

    const nextMoves = moves + 1;
    setMoves(nextMoves);
    setIsChecking(true);

    const [firstUid, secondUid] = nextFlipped;
    const firstCard = cards.find((c) => c.uid === firstUid);
    const secondCard = cards.find((c) => c.uid === secondUid);

    if (firstCard && secondCard && firstCard.symbolId === secondCard.symbolId) {
      const updatedCards = cards.map((c) =>
        c.uid === firstUid || c.uid === secondUid ? { ...c, isMatched: true } : c
      );
      setCards(updatedCards);
      setFlippedUids([]);
      setIsChecking(false);

      const allMatched = updatedCards.every((c) => c.isMatched);
      if (allMatched) {
        setStatus("won");
        void playWin7Sound("victory", isMuted);
        if (bestMoves === null || nextMoves < bestMoves) {
          setBestMoves(nextMoves);
          try {
            window.localStorage.setItem(`${BEST_STORAGE_PREFIX}${difficulty}`, String(nextMoves));
          } catch {
            // ignore
          }
        }
      } else {
        void playWin7Sound("notify", isMuted);
      }
    } else {
      mismatchTimerRef.current = window.setTimeout(() => {
        setFlippedUids([]);
        setIsChecking(false);
      }, 720);
    }
  };

  return (
    <div className="win-app-column pp-shell">
      {/* Purble Place Toolbar */}
      <div className="pp-toolbar">
        <div className="pp-difficulties" role="group" aria-label="Nível de dificuldade">
          {(Object.keys(DIFFICULTIES) as DifficultyKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`pp-diff-btn ${difficulty === key ? "is-active" : ""}`}
              onClick={() => startNewGame(key)}
            >
              {DIFFICULTIES[key].label}
            </button>
          ))}
        </div>

        <div className="pp-actions">
          <button
            type="button"
            className="pp-peek-btn"
            disabled={peeksLeft <= 0 || isPeeking || isChecking || status === "won"}
            onClick={handlePeek}
            title="Revela todas as cartas rapidamente (estilo Purble Place!)"
          >
            👁 Espiar ({peeksLeft})
          </button>
          <button type="button" className="pp-reset-btn" onClick={() => startNewGame()}>
            ↻ Novo
          </button>
        </div>
      </div>

      {/* Purble Place HUD */}
      <div className="pp-hud">
        <div className="pp-stat-pill">
          <span className="pp-stat-label">Pares</span>
          <strong>
            {matchedPairs}/{config.pairs}
          </strong>
        </div>
        <div className="pp-stat-pill">
          <span className="pp-stat-label">Jogadas</span>
          <strong>{moves}</strong>
        </div>
        <div className="pp-stat-pill">
          <span className="pp-stat-label">Tempo</span>
          <strong>{formatClock(elapsed)}</strong>
        </div>
      </div>

      {/* Board */}
      <div className="pp-board-wrap">
        <div
          className={`pp-board is-${difficulty}`}
          style={{
            gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
          }}
          role="grid"
          aria-label="Tabuleiro do Purble Pairs"
        >
          {cards.map((card) => {
            const isFaceUp = isPeeking || card.isMatched || flippedUids.includes(card.uid);
            return (
              <button
                key={card.uid}
                type="button"
                className={`pp-card ${isFaceUp ? "is-flipped" : ""} ${
                  card.isMatched ? "is-matched" : ""
                }`}
                aria-label={isFaceUp ? card.label : "Carta virada para baixo"}
                aria-pressed={isFaceUp}
                onClick={() => handleCardClick(card)}
              >
                <span className="pp-card-inner">
                  <span className="pp-card-back" aria-hidden="true">
                    <span className="pp-clover-mark">🍀</span>
                  </span>
                  <span
                    className="pp-card-front"
                    style={{ backgroundColor: card.tint }}
                    aria-hidden="true"
                  >
                    <span className="pp-card-emoji">{card.emoji}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {status === "won" && (
          <div className="pp-victory-overlay" role="status" aria-live="polite">
            <div className="pp-victory-card">
              <div className="pp-victory-icon">🎉</div>
              <h3>Parabéns! Todos os pares encontrados!</h3>
              <p>
                Você completou <strong>{config.label}</strong> em <strong>{moves} jogadas</strong>{" "}
                ({formatClock(elapsed)}).
              </p>
              <button type="button" className="default" onClick={() => startNewGame()}>
                Jogar Novamente
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Classic Win7 Status Bar */}
      <div className="status-bar pp-statusbar">
        <p className="status-bar-field">
          {status === "won"
            ? "Vitória no Purble Pairs!"
            : isPeeking
              ? "Memorize as posições das cartas!"
              : "Encontre todos os pares iguais. Use 'Espiar' se precisar de uma ajuda!"}
        </p>
        <p className="status-bar-field pp-best-field">
          Recorde: {bestMoves !== null ? `${bestMoves} jogadas` : "--"}
        </p>
      </div>
    </div>
  );
}
