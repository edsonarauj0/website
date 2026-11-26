"use client";

import { useMemo, useState } from "react";
import { COMPUTER_DRIVES, type FsNode } from "@/data/gitProjectsTree";
import { isEmbeddableProjectUrl } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon, RecycleFileIcon } from "@/components/icons/Win7Icons";
import type { RecycleFileKind } from "@/types/window";

function findNodePath(nodes: FsNode[], targetId: string, trail: FsNode[] = []): FsNode[] | null {
  for (const node of nodes) {
    const nextTrail = [...trail, node];
    if (node.id === targetId) return nextTrail;
    if (node.children) {
      const found = findNodePath(node.children, targetId, nextTrail);
      if (found) return found;
    }
  }
  return null;
}

function mapExtToIconKind(ext?: string): RecycleFileKind {
  switch (ext) {
    case "java":
    case "ts":
    case "tsx":
    case "js":
    case "css":
    case "json":
    case "xml":
    case "sql":
      return "code";
    case "html":
      return "html";
    case "pdf":
      return "doc";
    default:
      return "text";
  }
}

function DriveIcon() {
  return (
    <svg width={36} height={36} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="6" y="15" width="36" height="19" rx="3.5" fill="#d9e6f2" stroke="#5b7896" strokeWidth="1.6" />
      <path d="M8 17h32v6H8v-6z" fill="#ffffff" fillOpacity="0.65" />
      <rect x="10" y="27" width="16" height="3" rx="1.5" fill="#4f8bc9" />
      <circle cx="35" cy="28.5" r="2" fill="#32b844" />
    </svg>
  );
}

export function MyComputerApp() {
  const openInBrowser = useWindowStore((s) => s.openInBrowser);

  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [history, setHistory] = useState<(string | null)[]>([null]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const breadcrumbNodes = useMemo(() => {
    if (!currentFolderId) return [];
    return findNodePath(COMPUTER_DRIVES, currentFolderId) ?? [];
  }, [currentFolderId]);

  const currentFolder = breadcrumbNodes[breadcrumbNodes.length - 1] ?? null;
  const items: FsNode[] = useMemo(
    () => (currentFolder ? (currentFolder.children ?? []) : COMPUTER_DRIVES),
    [currentFolder]
  );

  const selectedNode = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId]
  );

  // Find active Git repo metadata from breadcrumb or selected folder
  const activeRepoNode = useMemo(() => {
    if (selectedNode?.repoUrl) return selectedNode;
    for (let i = breadcrumbNodes.length - 1; i >= 0; i -= 1) {
      if (breadcrumbNodes[i].repoUrl) return breadcrumbNodes[i];
    }
    return null;
  }, [breadcrumbNodes, selectedNode]);

  const gitDrive = COMPUTER_DRIVES[0];
  const gitRepos = gitDrive?.children ?? [];

  const navigateTo = (folderId: string | null) => {
    const sliced = history.slice(0, historyIdx + 1);
    if (sliced[sliced.length - 1] === folderId) return;
    const nextHistory = [...sliced, folderId];
    setHistory(nextHistory);
    setHistoryIdx(nextHistory.length - 1);
    setCurrentFolderId(folderId);
    setSelectedId(null);
  };

  const goBack = () => {
    if (historyIdx <= 0) return;
    const nextIdx = historyIdx - 1;
    setHistoryIdx(nextIdx);
    setCurrentFolderId(history[nextIdx]);
    setSelectedId(null);
  };

  const goUp = () => {
    if (breadcrumbNodes.length === 0) return;
    const parent = breadcrumbNodes[breadcrumbNodes.length - 2] ?? null;
    navigateTo(parent ? parent.id : null);
  };

  const triggerFileDownload = (url: string, filename: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleOpenItem = (node: FsNode) => {
    if (node.kind === "drive" || node.kind === "folder") {
      navigateTo(node.id);
    } else {
      setSelectedId(node.id);
      if (node.downloadUrl) {
        triggerFileDownload(node.downloadUrl, node.downloadName ?? node.name);
      }
    }
  };

  return (
    <div className="win-app-column comp-shell">
      {/* Top Windows 7 Explorer Address Bar */}
      <div className="comp-topbar">
        <div className="comp-nav-btns">
          <button
            type="button"
            className="ie-round-btn"
            disabled={historyIdx <= 0}
            onClick={goBack}
            title="Voltar"
            aria-label="Voltar"
          >
            ◀
          </button>
          <button
            type="button"
            className="ie-round-btn"
            disabled={breadcrumbNodes.length === 0}
            onClick={goUp}
            title="Um nível acima"
            aria-label="Um nível acima"
          >
            ↑
          </button>
        </div>

        <nav className="comp-breadcrumbs" aria-label="Caminho da pasta">
          <button
            type="button"
            className={`comp-crumb ${currentFolderId === null ? "is-current" : ""}`}
            onClick={() => navigateTo(null)}
          >
            Computador
          </button>
          {breadcrumbNodes.map((node, index) => (
            <span key={node.id} className="comp-crumb-group">
              <span className="comp-crumb-sep" aria-hidden="true">
                ▸
              </span>
              <button
                type="button"
                className={`comp-crumb ${index === breadcrumbNodes.length - 1 ? "is-current" : ""}`}
                onClick={() => navigateTo(node.id)}
              >
                {node.name}
              </button>
            </span>
          ))}
        </nav>
      </div>

      {/* Explorer Command Bar */}
      <div className="recycle-commandbar">
        <button
          type="button"
          className="recycle-cmd-btn"
          onClick={() => navigateTo(null)}
        >
          Computador
        </button>
        <button
          type="button"
          className="recycle-cmd-btn"
          onClick={() => navigateTo("drive-git")}
        >
          Repositórios Git (G:)
        </button>
        {activeRepoNode?.repoUrl && (
          <a
            href={activeRepoNode.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="comp-cmd-link"
          >
            Ver no GitHub ↗
          </a>
        )}
        {activeRepoNode?.liveUrl && isEmbeddableProjectUrl(activeRepoNode.liveUrl) && (
          <button
            type="button"
            className="recycle-cmd-btn"
            onClick={() => openInBrowser(activeRepoNode.liveUrl!, activeRepoNode.name)}
          >
            Abrir Demo no IE
          </button>
        )}
        {selectedNode?.downloadUrl && (
          <a
            href={selectedNode.downloadUrl}
            download={selectedNode.downloadName ?? selectedNode.name}
            className="comp-cmd-link"
          >
            ⬇ Baixar {selectedNode.name}
          </a>
        )}
      </div>

      {/* Main 3-Pane Windows 7 Explorer */}
      <div className="comp-body">
        {/* Left Navigation Tree */}
        <aside className="explorer-sidebar comp-sidebar" aria-label="Árvore de diretórios">
          <p className="explorer-sidebar-heading">Computador</p>
          <ul className="explorer-nav-list">
            {COMPUTER_DRIVES.map((drive) => (
              <li key={drive.id}>
                <button
                  type="button"
                  className={`explorer-nav-btn ${currentFolderId === drive.id ? "is-active" : ""}`}
                  onClick={() => navigateTo(drive.id)}
                >
                  💽 {drive.name}
                </button>
              </li>
            ))}
          </ul>

          <p className="explorer-sidebar-heading comp-sidebar-gap">Projetos Git</p>
          <ul className="explorer-nav-list">
            {gitRepos.map((repo) => (
              <li key={repo.id}>
                <button
                  type="button"
                  className={`explorer-nav-btn comp-repo-nav ${
                    currentFolderId === repo.id ||
                    breadcrumbNodes.some((b) => b.id === repo.id)
                      ? "is-active"
                      : ""
                  }`}
                  onClick={() => navigateTo(repo.id)}
                  title={repo.name}
                >
                  📁 {repo.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Center Files/Drives Pane */}
        <section className="comp-main" onClick={() => setSelectedId(null)}>
          {currentFolderId === null ? (
            <div className="comp-drives-view">
              <h4 className="comp-group-title">Unidades de Disco Rígido ({COMPUTER_DRIVES.length})</h4>
              <div className="comp-drives-grid">
                {COMPUTER_DRIVES.map((drive) => {
                  const isSelected = selectedId === drive.id;
                  return (
                    <button
                      key={drive.id}
                      type="button"
                      className={`comp-drive-tile ${isSelected ? "is-selected" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(drive.id);
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        handleOpenItem(drive);
                      }}
                    >
                      <DriveIcon />
                      <div className="comp-drive-info">
                        <strong>{drive.name}</strong>
                        <div className="comp-drive-bar">
                          <span
                            className="comp-drive-bar-fill"
                            style={{ width: `${drive.usedPercent ?? 50}%` }}
                          />
                        </div>
                        <small>{drive.usedLabel}</small>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="comp-hint">
                Dica: clique duas vezes em <strong>Repositórios Git (G:)</strong> ou escolha um
                projeto na barra lateral para explorar pastas, arquivos e pré-visualizações de código.
              </p>
            </div>
          ) : (
            <div className="comp-entries-grid">
              {items.map((node) => {
                const isSelected = selectedId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`comp-entry ${isSelected ? "is-selected" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(node.id);
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      handleOpenItem(node);
                    }}
                  >
                    <span className="comp-entry-icon">
                      {node.kind === "folder" ? (
                        <AppIcon id="projects" size={32} />
                      ) : (
                        <RecycleFileIcon kind={mapExtToIconKind(node.ext)} size={28} />
                      )}
                    </span>
                    <span className="comp-entry-name">{node.name}</span>
                    <span className="comp-entry-meta">
                      {node.kind === "folder"
                        ? `${node.children?.length ?? 0} item(ns)`
                        : node.size ?? "Arquivo"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Right File Preview Pane */}
        <aside className="comp-preview-pane" aria-label="Painel de visualização">
          {selectedNode?.kind === "file" && selectedNode.preview ? (
            <div className="comp-preview-file">
              <div className="comp-preview-header">
                <strong>{selectedNode.name}</strong>
                <span>{selectedNode.size}</span>
              </div>
              <pre className="comp-code-box">
                <code>{selectedNode.preview}</code>
              </pre>
              {selectedNode.downloadUrl && (
                <div className="comp-preview-actions">
                  <a
                    href={selectedNode.downloadUrl}
                    download={selectedNode.downloadName ?? selectedNode.name}
                  >
                    <button type="button" className="default">
                      Baixar PDF
                    </button>
                  </a>
                  <a href={selectedNode.downloadUrl} target="_blank" rel="noreferrer">
                    <button type="button">Visualizar ↗</button>
                  </a>
                </div>
              )}
            </div>
          ) : selectedNode ? (
            <div className="comp-preview-summary">
              <strong>{selectedNode.name}</strong>
              <p>{selectedNode.description ?? "Clique duas vezes para abrir esta pasta."}</p>
              {selectedNode.stack && (
                <div className="explorer-stack-tags">
                  {selectedNode.stack.map((tech) => (
                    <span key={tech} className="explorer-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {(selectedNode.kind === "folder" || selectedNode.kind === "drive") && (
                <button
                  type="button"
                  className="default"
                  onClick={() => handleOpenItem(selectedNode)}
                >
                  Abrir Pasta
                </button>
              )}
            </div>
          ) : activeRepoNode ? (
            <div className="comp-preview-summary">
              <strong>{activeRepoNode.name}</strong>
              <p>{activeRepoNode.description}</p>
              {activeRepoNode.branch && (
                <p className="comp-branch-pill">⎇ branch: {activeRepoNode.branch}</p>
              )}
              {activeRepoNode.stack && (
                <div className="explorer-stack-tags">
                  {activeRepoNode.stack.map((tech) => (
                    <span key={tech} className="explorer-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <div className="comp-preview-actions">
                {activeRepoNode.repoUrl && (
                  <a href={activeRepoNode.repoUrl} target="_blank" rel="noreferrer">
                    <button type="button">GitHub ↗</button>
                  </a>
                )}
                {activeRepoNode.liveUrl && isEmbeddableProjectUrl(activeRepoNode.liveUrl) && (
                  <button
                    type="button"
                    className="default"
                    onClick={() => openInBrowser(activeRepoNode.liveUrl!, activeRepoNode.name)}
                  >
                    Demo no IE
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="comp-preview-empty">
              <p>Selecione um arquivo para pré-visualizar o código ou abra um repositório Git.</p>
            </div>
          )}
        </aside>
      </div>

      {/* Status Bar */}
      <div className="status-bar">
        <p className="status-bar-field">{items.length} item(ns)</p>
        <p className="status-bar-field">
          {selectedNode
            ? `Selecionado: ${selectedNode.name}`
            : activeRepoNode
              ? `Repositório: ${activeRepoNode.name} (${activeRepoNode.branch ?? "main"})`
              : "Portfólio OS — Explorador de Projetos Git"}
        </p>
      </div>
    </div>
  );
}
