"use client";

import { useState } from "react";
import { INITIAL_README_TEXT } from "@/data/portfolio";

export function NotepadApp() {
  const [content, setContent] = useState(INITIAL_README_TEXT);
  const lineCount = content.split("\n").length;

  return (
    <div className="win-app-column">
      <ul role="menubar" className="notepad-menubar">
        <li role="menuitem" tabIndex={0}>
          Arquivo
        </li>
        <li role="menuitem" tabIndex={0}>
          Editar
        </li>
        <li role="menuitem" tabIndex={0}>
          Formatar
        </li>
        <li role="menuitem" tabIndex={0}>
          Ajuda
        </li>
      </ul>

      <textarea
        className="notepad-textarea"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        aria-label="Conteúdo do Bloco de Notas"
        spellCheck={false}
      />

      <div className="status-bar">
        <p className="status-bar-field">Ln {lineCount}, Col 1</p>
        <p className="status-bar-field">{content.length} caracteres</p>
        <p className="status-bar-field">UTF-8</p>
      </div>
    </div>
  );
}
