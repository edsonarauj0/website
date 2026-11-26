"use client";

import { useMemo, useState } from "react";
import { useWindowStore } from "@/store/useWindowStore";
import { RecycleBinIcon, RecycleFileIcon } from "@/components/icons/Win7Icons";

function formatTotalSize(totalKb: number): string {
  if (totalKb <= 0) return "0 KB";
  if (totalKb >= 1024) {
    return `${(totalKb / 1024).toFixed(1).replace(".", ",")} MB`;
  }
  return `${totalKb} KB`;
}

export function RecycleBinApp() {
  const items = useWindowStore((s) => s.recycleBinItems);
  const emptyRecycleBin = useWindowStore((s) => s.emptyRecycleBin);
  const restoreRecycleItem = useWindowStore((s) => s.restoreRecycleItem);
  const restoreAllRecycleItems = useWindowStore((s) => s.restoreAllRecycleItems);
  const resetRecycleBin = useWindowStore((s) => s.resetRecycleBin);

  const [selectedId, setSelectedId] = useState<string | null>(items[0]?.id ?? null);
  const [confirmEmptyOpen, setConfirmEmptyOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const selectedItem = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId]
  );

  const totalKb = useMemo(
    () => items.reduce((sum, item) => sum + item.sizeKb, 0),
    [items]
  );

  const handleConfirmEmpty = () => {
    emptyRecycleBin();
    setSelectedId(null);
    setConfirmEmptyOpen(false);
    setStatusMessage("A Lixeira foi esvaziada permanentemente.");
  };

  const handleRestoreSelected = () => {
    if (!selectedItem) return;
    const restoredName = selectedItem.name;
    const currentIndex = items.findIndex((item) => item.id === selectedItem.id);
    const nextFallback = items[currentIndex + 1] ?? items[currentIndex - 1] ?? null;

    restoreRecycleItem(selectedItem.id);
    setSelectedId(nextFallback?.id ?? null);
    setStatusMessage(`"${restoredName}" restaurado para o local original.`);
  };

  const handleRestoreAll = () => {
    if (items.length === 0) return;
    const count = items.length;
    restoreAllRecycleItems();
    setSelectedId(null);
    setStatusMessage(`${count} item(ns) restaurado(s) para os locais originais.`);
  };

  const handleResetDemo = () => {
    resetRecycleBin();
    setStatusMessage("Arquivos nostálgicos devolvidos à Lixeira.");
  };

  return (
    <div className="win-app-column recycle-shell">
      <div className="explorer-addressbar">
        <span className="explorer-path recycle-path">
          <RecycleBinIcon size={15} full={items.length > 0} />
          <span>Área de Trabalho ▸ Lixeira</span>
        </span>
      </div>

      <div className="recycle-commandbar" role="toolbar" aria-label="Comandos da Lixeira">
        <button
          type="button"
          className="recycle-cmd-btn"
          disabled={items.length === 0}
          onClick={() => setConfirmEmptyOpen(true)}
        >
          Esvaziar Lixeira
        </button>

        {selectedItem ? (
          <button
            type="button"
            className="recycle-cmd-btn"
            onClick={handleRestoreSelected}
          >
            Restaurar este item
          </button>
        ) : (
          <button
            type="button"
            className="recycle-cmd-btn"
            disabled={items.length === 0}
            onClick={handleRestoreAll}
          >
            Restaurar todos os itens
          </button>
        )}

        {selectedItem && items.length > 1 && (
          <button
            type="button"
            className="recycle-cmd-btn"
            onClick={handleRestoreAll}
          >
            Restaurar todos os itens
          </button>
        )}

        {items.length === 0 && (
          <button
            type="button"
            className="recycle-cmd-btn"
            onClick={handleResetDemo}
          >
            Recarregar itens de exemplo
          </button>
        )}
      </div>

      <div className="recycle-list-area" onClick={() => setSelectedId(null)}>
        {items.length === 0 ? (
          <div className="recycle-empty-state">
            <RecycleBinIcon size={58} full={false} />
            <p className="recycle-empty-title">Esta pasta está vazia.</p>
            <p className="recycle-empty-sub">
              Nenhum arquivo excluído no momento. A Lixeira da área de trabalho também ficou vazia!
            </p>
            <button type="button" onClick={handleResetDemo}>
              Trazer arquivos de volta
            </button>
          </div>
        ) : (
          <div className="recycle-table-wrap">
            <table className="recycle-table" role="grid" aria-label="Itens excluídos na Lixeira">
              <thead>
                <tr>
                  <th scope="col">Nome</th>
                  <th scope="col" className="recycle-col-path">
                    Local Original
                  </th>
                  <th scope="col" className="recycle-col-date">
                    Data de Exclusão
                  </th>
                  <th scope="col" className="recycle-col-size">
                    Tamanho
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const isSelected = selectedItem?.id === item.id;
                  return (
                    <tr
                      key={item.id}
                      className={`recycle-row ${isSelected ? "is-selected" : ""}`}
                      tabIndex={0}
                      aria-selected={isSelected}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(item.id);
                        setStatusMessage(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(item.id);
                          setStatusMessage(null);
                        }
                      }}
                    >
                      <td className="recycle-cell-name">
                        <RecycleFileIcon kind={item.kind} size={18} />
                        <span>{item.name}</span>
                      </td>
                      <td className="recycle-col-path">{item.originalPath}</td>
                      <td className="recycle-col-date">{item.deletedAt}</td>
                      <td className="recycle-col-size">{item.sizeLabel}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="recycle-details-pane">
        {selectedItem ? (
          <div className="recycle-details-content">
            <div className="recycle-details-icon">
              <RecycleFileIcon kind={selectedItem.kind} size={36} />
            </div>
            <div className="recycle-details-meta">
              <div className="recycle-details-title-row">
                <strong>{selectedItem.name}</strong>
                <span className="recycle-details-type">{selectedItem.type}</span>
              </div>
              <p className="recycle-details-note">{selectedItem.note}</p>
              <div className="recycle-details-kv">
                <span>
                  <strong>Local original:</strong> {selectedItem.originalPath}
                </span>
                <span>
                  <strong>Excluído em:</strong> {selectedItem.deletedAt}
                </span>
                <span>
                  <strong>Tamanho:</strong> {selectedItem.sizeLabel}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="recycle-details-content">
            <div className="recycle-details-icon">
              <RecycleBinIcon size={36} full={items.length > 0} />
            </div>
            <div className="recycle-details-meta">
              <div className="recycle-details-title-row">
                <strong>Lixeira</strong>
                <span className="recycle-details-type">Pasta do Sistema</span>
              </div>
              <p className="recycle-details-note">
                {items.length > 0
                  ? `Contém ${items.length} arquivo(s) excluído(s) (${formatTotalSize(totalKb)}). Selecione um item para ver detalhes ou restaurar.`
                  : "A Lixeira está vazia. Clique com o botão direito no ícone da área de trabalho ou use o botão acima para restaurar os exemplos."}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="status-bar">
        <p className="status-bar-field">
          {items.length} {items.length === 1 ? "item" : "itens"}
        </p>
        <p className="status-bar-field">
          {statusMessage ?? `Tamanho total: ${formatTotalSize(totalKb)}`}
        </p>
      </div>

      {confirmEmptyOpen && (
        <div
          className="recycle-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recycle-confirm-title"
          onClick={() => setConfirmEmptyOpen(false)}
        >
          <div
            className="window active recycle-confirm-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="title-bar">
              <div className="title-bar-text" id="recycle-confirm-title">
                Excluir Vários Itens
              </div>
              <div className="title-bar-controls">
                <button
                  type="button"
                  aria-label="Close"
                  title="Fechar"
                  onClick={() => setConfirmEmptyOpen(false)}
                />
              </div>
            </div>
            <div className="window-body recycle-confirm-body">
              <div className="recycle-confirm-message">
                <RecycleBinIcon size={44} full />
                <div>
                  <p className="recycle-confirm-heading">
                    Tem certeza de que deseja excluir permanentemente{" "}
                    {items.length === 1 ? "este item" : `estes ${items.length} itens`}?
                  </p>
                  <p className="recycle-confirm-sub">
                    Os arquivos serão removidos da Lixeira ({formatTotalSize(totalKb)} liberados).
                  </p>
                </div>
              </div>
              <div className="recycle-confirm-actions">
                <button type="button" className="default" onClick={handleConfirmEmpty}>
                  Sim
                </button>
                <button type="button" onClick={() => setConfirmEmptyOpen(false)}>
                  Não
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
