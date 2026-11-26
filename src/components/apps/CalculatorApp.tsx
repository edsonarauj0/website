"use client";

import { useCallback, useEffect, useState } from "react";
import { playWin7Sound } from "@/lib/win7Audio";
import { useWindowStore } from "@/store/useWindowStore";

type Operator = "+" | "-" | "*" | "/";

function formatDisplay(raw: string): string {
  if (raw === "Erro" || raw === "Não é possível dividir por zero") return raw;
  return raw.replace(".", ",");
}

function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return "Erro";
  const rounded = Math.round(n * 1e10) / 1e10;
  return String(rounded);
}

function compute(a: number, b: number, op: Operator): number | "div0" {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? "div0" : a / b;
  }
}

export function CalculatorApp() {
  const activeWindowId = useWindowStore((s) => s.activeWindowId);
  const isMuted = useWindowStore((s) => s.isMuted);

  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [storedValue, setStoredValue] = useState<number | null>(null);
  const [pendingOp, setPendingOp] = useState<Operator | null>(null);
  const [resetNext, setResetNext] = useState(false);
  const [memory, setMemory] = useState<number>(0);
  const [hasMemory, setHasMemory] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const playTap = useCallback(() => {
    void playWin7Sound("click", isMuted);
  }, [isMuted]);

  const inputDigit = useCallback(
    (digit: string) => {
      playTap();
      setDisplay((curr) => {
        if (resetNext || curr === "0" || curr === "Erro" || curr.startsWith("Não")) {
          setResetNext(false);
          return digit;
        }
        if (curr.length >= 16) return curr;
        return curr + digit;
      });
    },
    [playTap, resetNext]
  );

  const inputDecimal = useCallback(() => {
    playTap();
    setDisplay((curr) => {
      if (resetNext || curr === "Erro" || curr.startsWith("Não")) {
        setResetNext(false);
        return "0.";
      }
      if (curr.includes(".")) return curr;
      return `${curr}.`;
    });
  }, [playTap, resetNext]);

  const clearAll = useCallback(() => {
    playTap();
    setDisplay("0");
    setExpression("");
    setStoredValue(null);
    setPendingOp(null);
    setResetNext(false);
  }, [playTap]);

  const clearEntry = useCallback(() => {
    playTap();
    setDisplay("0");
    setResetNext(false);
  }, [playTap]);

  const backspace = useCallback(() => {
    playTap();
    setDisplay((curr) => {
      if (resetNext || curr === "Erro" || curr.startsWith("Não")) return "0";
      if (curr.length <= 1 || (curr.length === 2 && curr.startsWith("-"))) return "0";
      return curr.slice(0, -1);
    });
  }, [playTap, resetNext]);

  const chooseOperator = useCallback(
    (nextOp: Operator) => {
      playTap();
      const currentNum = Number(display);
      if (Number.isNaN(currentNum)) return;

      const opSymbol = nextOp === "*" ? "×" : nextOp === "/" ? "÷" : nextOp;

      if (storedValue !== null && pendingOp && !resetNext) {
        const res = compute(storedValue, currentNum, pendingOp);
        if (res === "div0") {
          setDisplay("Não é possível dividir por zero");
          setExpression("");
          setStoredValue(null);
          setPendingOp(null);
          setResetNext(true);
          return;
        }
        const formatted = formatNumber(res);
        setDisplay(formatted);
        setStoredValue(res);
        setExpression(`${formatDisplay(formatted)} ${opSymbol}`);
      } else {
        setStoredValue(currentNum);
        setExpression(`${formatDisplay(formatNumber(currentNum))} ${opSymbol}`);
      }

      setPendingOp(nextOp);
      setResetNext(true);
    },
    [display, pendingOp, playTap, resetNext, storedValue]
  );

  const evaluate = useCallback(() => {
    playTap();
    if (storedValue === null || !pendingOp) return;
    const currentNum = Number(display);
    if (Number.isNaN(currentNum)) return;

    const opSymbol = pendingOp === "*" ? "×" : pendingOp === "/" ? "÷" : pendingOp;
    const res = compute(storedValue, currentNum, pendingOp);
    if (res === "div0") {
      setDisplay("Não é possível dividir por zero");
      setExpression("");
      setStoredValue(null);
      setPendingOp(null);
      setResetNext(true);
      return;
    }

    const formatted = formatNumber(res);
    setExpression(
      `${formatDisplay(formatNumber(storedValue))} ${opSymbol} ${formatDisplay(
        formatNumber(currentNum)
      )} =`
    );
    setDisplay(formatted);
    setStoredValue(null);
    setPendingOp(null);
    setResetNext(true);
  }, [display, pendingOp, playTap, storedValue]);

  const applyUnary = useCallback(
    (kind: "sign" | "sqrt" | "inv" | "percent") => {
      playTap();
      const currentNum = Number(display);
      if (Number.isNaN(currentNum)) return;

      if (kind === "sign") {
        setDisplay(formatNumber(-currentNum));
        return;
      }

      if (kind === "sqrt") {
        if (currentNum < 0) {
          setDisplay("Erro");
          setResetNext(true);
          return;
        }
        setExpression(`√(${formatDisplay(formatNumber(currentNum))})`);
        setDisplay(formatNumber(Math.sqrt(currentNum)));
        setResetNext(true);
        return;
      }

      if (kind === "inv") {
        if (currentNum === 0) {
          setDisplay("Não é possível dividir por zero");
          setResetNext(true);
          return;
        }
        setExpression(`1/(${formatDisplay(formatNumber(currentNum))})`);
        setDisplay(formatNumber(1 / currentNum));
        setResetNext(true);
        return;
      }

      if (kind === "percent") {
        const pct = storedValue !== null ? (storedValue * currentNum) / 100 : currentNum / 100;
        setDisplay(formatNumber(pct));
        setResetNext(true);
      }
    },
    [display, playTap, storedValue]
  );

  const handleMemory = (action: "MC" | "MR" | "MS" | "M+" | "M-") => {
    playTap();
    const currentNum = Number(display);
    if (action === "MC") {
      setMemory(0);
      setHasMemory(false);
    } else if (action === "MR") {
      setDisplay(formatNumber(memory));
      setResetNext(true);
    } else if (action === "MS" && !Number.isNaN(currentNum)) {
      setMemory(currentNum);
      setHasMemory(true);
      setResetNext(true);
    } else if (action === "M+" && !Number.isNaN(currentNum)) {
      setMemory((m) => m + currentNum);
      setHasMemory(true);
      setResetNext(true);
    } else if (action === "M-" && !Number.isNaN(currentNum)) {
      setMemory((m) => m - currentNum);
      setHasMemory(true);
      setResetNext(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatDisplay(display));
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 1600);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (activeWindowId !== "calculator") return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        inputDigit(e.key);
      } else if (e.key === "." || e.key === ",") {
        e.preventDefault();
        inputDecimal();
      } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
        e.preventDefault();
        chooseOperator(e.key);
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        evaluate();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        backspace();
      } else if (e.key === "Escape") {
        e.preventDefault();
        clearAll();
      } else if (e.key === "%") {
        e.preventDefault();
        applyUnary("percent");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeWindowId, applyUnary, backspace, chooseOperator, clearAll, evaluate, inputDecimal, inputDigit]);

  return (
    <div className="win-app-column calc-shell">
      <div className="calc-menubar">
        <span className="calc-menu-item">Exibir: Padrão</span>
        <button type="button" className="calc-menu-btn" onClick={() => void handleCopy()}>
          {copiedNotice ? "✓ Copiado" : "Copiar"}
        </button>
      </div>

      <div className="calc-body">
        <div className="calc-screen" aria-live="polite">
          <div className="calc-screen-top">
            <span className="calc-memory-flag">{hasMemory ? "M" : ""}</span>
            <span className="calc-expression">{expression || "\u00A0"}</span>
          </div>
          <div className={`calc-value ${display.length > 13 ? "is-compact" : ""}`}>
            {formatDisplay(display)}
          </div>
        </div>

        <div className="calc-grid">
          <button type="button" className="calc-btn is-mem" onClick={() => handleMemory("MC")}>
            MC
          </button>
          <button type="button" className="calc-btn is-mem" onClick={() => handleMemory("MR")}>
            MR
          </button>
          <button type="button" className="calc-btn is-mem" onClick={() => handleMemory("MS")}>
            MS
          </button>
          <button type="button" className="calc-btn is-mem" onClick={() => handleMemory("M+")}>
            M+
          </button>
          <button type="button" className="calc-btn is-mem" onClick={() => handleMemory("M-")}>
            M-
          </button>

          <button type="button" className="calc-btn is-fn" onClick={backspace} title="Backspace">
            ←
          </button>
          <button type="button" className="calc-btn is-fn" onClick={clearEntry}>
            CE
          </button>
          <button type="button" className="calc-btn is-fn" onClick={clearAll}>
            C
          </button>
          <button type="button" className="calc-btn is-fn" onClick={() => applyUnary("sign")}>
            ±
          </button>
          <button type="button" className="calc-btn is-fn" onClick={() => applyUnary("sqrt")}>
            √
          </button>

          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("7")}>
            7
          </button>
          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("8")}>
            8
          </button>
          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("9")}>
            9
          </button>
          <button type="button" className="calc-btn is-op" onClick={() => chooseOperator("/")}>
            ÷
          </button>
          <button type="button" className="calc-btn is-fn" onClick={() => applyUnary("percent")}>
            %
          </button>

          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("4")}>
            4
          </button>
          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("5")}>
            5
          </button>
          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("6")}>
            6
          </button>
          <button type="button" className="calc-btn is-op" onClick={() => chooseOperator("*")}>
            ×
          </button>
          <button type="button" className="calc-btn is-fn" onClick={() => applyUnary("inv")}>
            1/x
          </button>

          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("1")}>
            1
          </button>
          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("2")}>
            2
          </button>
          <button type="button" className="calc-btn is-num" onClick={() => inputDigit("3")}>
            3
          </button>
          <button type="button" className="calc-btn is-op" onClick={() => chooseOperator("-")}>
            −
          </button>
          <button type="button" className="calc-btn is-eq" onClick={evaluate}>
            =
          </button>

          <button type="button" className="calc-btn is-num is-zero" onClick={() => inputDigit("0")}>
            0
          </button>
          <button type="button" className="calc-btn is-num" onClick={inputDecimal}>
            ,
          </button>
          <button type="button" className="calc-btn is-op" onClick={() => chooseOperator("+")}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}
