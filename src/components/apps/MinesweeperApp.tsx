"use client";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { useWindowStore } from "@/store/useWindowStore";
import { playWin7Sound } from "@/lib/win7Audio";

type DifficultyKey = "easy" | "medium" | "hard";
type GameStatus = "idle" | "playing" | "won" | "lost";

interface DifficultyConfig {
  label: string;
  rows: number;
  cols: number;
  mines: number;
}

interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  exploded: boolean;
  adjacent: number;
}

const DIFFICULTIES: Record<DifficultyKey, DifficultyConfig> = {
  easy: { label: "Fácil", rows: 9, cols: 9, mines: 10 },
  medium: { label: "Médio", rows: 12, cols: 12, mines: 22 },
  hard: { label: "Difícil", rows: 14, cols: 14, mines: 36 },
};

const STORAGE_PREFIX = "portfolio-minesweeper-best-";

function createEmptyBoard(rows: number, cols: number): Cell[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      row: r,
      col: c,
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      exploded: false,
      adjacent: 0,
    }))
  );
}

function getNeighbors(rows: number, cols: number, r: number, c: number): [number, number][] {
  const result: [number, number][] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        result.push([nr, nc]);
      }
    }
  }
  return result;
}

function populateMines(
  baseBoard: Cell[][],
  mines: number,
  safeRow: number,
  safeCol: number
): Cell[][] {
  const rows = baseBoard.length;
  const cols = baseBoard[0].length;
  const next = baseBoard.map((row) => row.map((cell) => ({ ...cell })));

  const candidates: [number, number][] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.abs(r - safeRow) <= 1 && Math.abs(c - safeCol) <= 1) continue;
      candidates.push([r, c]);
    }
  }

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  for (let i = 0; i < Math.min(mines, candidates.length); i++) {
    const [r, c] = candidates[i];
    next[r][c].isMine = true;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (next[r][c].isMine) continue;
      let count = 0;
      for (const [nr, nc] of getNeighbors(rows, cols, r, c)) {
        if (next[nr][nc].isMine) count++;
      }
      next[r][c].adjacent = count;
    }
  }

  return next;
}

function revealArea(board: Cell[][], startRow: number, startCol: number): Cell[][] {
  const rows = board.length;
  const cols = board[0].length;
  const next = board.map((row) => row.map((cell) => ({ ...cell })));
  const queue: [number, number][] = [[startRow, startCol]];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) continue;
    const [r, c] = current;
    const cell = next[r][c];
    if (cell.isRevealed || cell.isFlagged) continue;

    cell.isRevealed = true;

    if (cell.adjacent === 0 && !cell.isMine) {
      for (const [nr, nc] of getNeighbors(rows, cols, r, c)) {
        if (!next[nr][nc].isRevealed && !next[nr][nc].isFlagged) {
          queue.push([nr, nc]);
        }
      }
    }
  }

  return next;
}

function formatCounter(value: number): string {
  const clamped = Math.max(-99, Math.min(999, value));
  if (clamped < 0) {
    return `-${String(Math.abs(clamped)).padStart(2, "0")}`;
  }
  return String(clamped).padStart(3, "0");
}

export function MinesweeperApp() {
  const isMuted = useWindowStore((s) => s.isMuted);
  const [difficulty, setDifficulty] = useState<DifficultyKey>("easy");
  const config = DIFFICULTIES[difficulty];

  const [board, setBoard] = useState<Cell[][]>(() =>
    createEmptyBoard(DIFFICULTIES.easy.rows, DIFFICULTIES.easy.cols)
  );
  const [status, setStatus] = useState<GameStatus>("idle");
  const [flagMode, setFlagMode] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [bestTime, setBestTime] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`${STORAGE_PREFIX}${difficulty}`);
      setBestTime(saved ? parseInt(saved, 10) : null);
    } catch {
      setBestTime(null);
    }
  }, [difficulty]);

  useEffect(() => {
    if (status !== "playing") return;
    const interval = setInterval(() => {
      setSeconds((prev) => Math.min(999, prev + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);

  const flaggedCount = useMemo(() => {
    let count = 0;
    for (const row of board) {
      for (const cell of row) {
        if (cell.isFlagged) count++;
      }
    }
    return count;
  }, [board]);

  const remainingMines = config.mines - flaggedCount;

  const resetGame = (nextDifficulty: DifficultyKey = difficulty) => {
    const nextCfg = DIFFICULTIES[nextDifficulty];
    setDifficulty(nextDifficulty);
    setBoard(createEmptyBoard(nextCfg.rows, nextCfg.cols));
    setStatus("idle");
    setSeconds(0);
    void playWin7Sound("click", isMuted);
  };

  const toggleFlag = (r: number, c: number) => {
    if (status === "won" || status === "lost") return;
    const cell = board[r][c];
    if (cell.isRevealed) return;

    void playWin7Sound("click", isMuted);
    setBoard((prev) =>
      prev.map((row, ri) =>
        row.map((item, ci) =>
          ri === r && ci === c ? { ...item, isFlagged: !item.isFlagged } : item
        )
      )
    );
  };

  const handleCellClick = (r: number, c: number) => {
    if (status === "won" || status === "lost") return;

    if (flagMode) {
      toggleFlag(r, c);
      return;
    }

    const currentCell = board[r][c];
    if (currentCell.isRevealed || currentCell.isFlagged) return;

    let workingBoard = board;
    if (status === "idle") {
      workingBoard = populateMines(board, config.mines, r, c);
      setStatus("playing");
    }

    if (workingBoard[r][c].isMine) {
      const lostBoard = workingBoard.map((row) =>
        row.map((cell) => ({
          ...cell,
          isRevealed: cell.isMine ? true : cell.isRevealed,
          exploded: cell.row === r && cell.col === c,
        }))
      );
      setBoard(lostBoard);
      setStatus("lost");
      void playWin7Sound("boom", isMuted);
      return;
    }

    const revealedBoard = revealArea(workingBoard, r, c);

    let safeLeft = 0;
    for (const row of revealedBoard) {
      for (const cell of row) {
        if (!cell.isMine && !cell.isRevealed) safeLeft++;
      }
    }

    if (safeLeft === 0) {
      const wonBoard = revealedBoard.map((row) =>
        row.map((cell) => (cell.isMine ? { ...cell, isFlagged: true } : cell))
      );
      setBoard(wonBoard);
      setStatus("won");
      void playWin7Sound("victory", isMuted);

      const finalTime = Math.max(1, seconds);
      if (bestTime === null || finalTime < bestTime) {
        setBestTime(finalTime);
        try {
          window.localStorage.setItem(`${STORAGE_PREFIX}${difficulty}`, String(finalTime));
        } catch {
          return;
        }
      }
    } else {
      setBoard(revealedBoard);
      void playWin7Sound("click", isMuted);
    }
  };

  const handleContextMenu = (e: MouseEvent, r: number, c: number) => {
    e.preventDefault();
    toggleFlag(r, c);
  };

  const faceIcon =
    status === "won" ? "😎" : status === "lost" ? "😵" : flagMode ? "🚩" : "🙂";

  return (
    <div className="ms-shell">
      <div className="ms-toolbar">
        <div className="ms-difficulties">
          {(Object.keys(DIFFICULTIES) as DifficultyKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`ms-diff-btn ${difficulty === key ? "is-active" : ""}`}
              onClick={() => resetGame(key)}
            >
              {DIFFICULTIES[key].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`ms-mode-btn ${flagMode ? "is-flag" : ""}`}
          onClick={() => {
            void playWin7Sound("click", isMuted);
            setFlagMode((prev) => !prev);
          }}
          title="Alternar entre cavar e marcar bandeira"
        >
          {flagMode ? "🚩 Bandeira" : "⛏️ Cavar"}
        </button>
      </div>

      <div className="ms-hud">
        <div className="ms-lcd" aria-label="Minas restantes">
          <span className="ms-lcd-icon">💣</span>
          <span>{formatCounter(remainingMines)}</span>
        </div>

        <button
          type="button"
          className="ms-face-btn"
          onClick={() => resetGame(difficulty)}
          title="Reiniciar partida"
          aria-label="Reiniciar partida"
        >
          {faceIcon}
        </button>

        <div className="ms-lcd" aria-label="Tempo decorrido">
          <span className="ms-lcd-icon">⏱</span>
          <span>{formatCounter(seconds)}</span>
        </div>
      </div>

      <div className="ms-board-wrap">
        <div
          className="ms-board"
          style={{
            gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
          }}
        >
          {board.map((row) =>
            row.map((cell) => {
              const key = `${cell.row}-${cell.col}`;
              const content = cell.isRevealed
                ? cell.isMine
                  ? "💣"
                  : cell.adjacent > 0
                    ? String(cell.adjacent)
                    : ""
                : cell.isFlagged
                  ? "🚩"
                  : "";

              return (
                <button
                  key={key}
                  type="button"
                  className={`ms-cell ${cell.isRevealed ? "is-revealed" : "is-hidden"} ${
                    cell.exploded ? "is-exploded" : ""
                  } ${cell.isRevealed && cell.adjacent > 0 ? `n-${cell.adjacent}` : ""}`}
                  onClick={() => handleCellClick(cell.row, cell.col)}
                  onContextMenu={(e) => handleContextMenu(e, cell.row, cell.col)}
                  aria-label={`Linha ${cell.row + 1}, Coluna ${cell.col + 1}`}
                >
                  {content}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="status-bar ms-statusbar">
        <p className="status-bar-field">
          {status === "won"
            ? "Você venceu!"
            : status === "lost"
              ? "Boom! Clique na carinha para tentar de novo."
              : "Botão direito ou modo Bandeira marca minas."}
        </p>
        <p className="status-bar-field ms-best-field">
          {bestTime !== null ? `Recorde: ${bestTime}s` : "Sem recorde"}
        </p>
      </div>
    </div>
  );
}
