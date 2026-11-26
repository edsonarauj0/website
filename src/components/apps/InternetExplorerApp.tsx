"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BROWSER_BOOKMARKS, isEmbeddableProjectUrl } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { InternetExplorerIcon } from "@/components/icons/Win7Icons";

const HOME_URL = "about:home";

interface BrowserTab {
  id: string;
  title: string;
  history: string[];
  historyIndex: number;
  reloadKey: number;
}

function normalizeUrlInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase() === HOME_URL || trimmed.toLowerCase() === "inicio") {
    return HOME_URL;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function getTitleForUrl(url: string, fallbackTitle?: string): string {
  if (url === HOME_URL) return "Página Inicial — Demos Vercel";
  const matched = BROWSER_BOOKMARKS.find(
    (b) => b.url.replace(/\/+$/, "") === url.replace(/\/+$/, "")
  );
  if (matched) return matched.shortTitle;
  if (fallbackTitle) return fallbackTitle;
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function createInitialTabs(): BrowserTab[] {
  const defaultBookmark = BROWSER_BOOKMARKS[0];
  const secondBookmark = BROWSER_BOOKMARKS[1];

  const tabs: BrowserTab[] = [];
  if (defaultBookmark) {
    tabs.push({
      id: "tab-initial-1",
      title: defaultBookmark.shortTitle,
      history: [defaultBookmark.url],
      historyIndex: 0,
      reloadKey: 0,
    });
  }
  if (secondBookmark) {
    tabs.push({
      id: "tab-initial-2",
      title: secondBookmark.shortTitle,
      history: [secondBookmark.url],
      historyIndex: 0,
      reloadKey: 0,
    });
  }
  if (tabs.length === 0) {
    tabs.push({
      id: "tab-home",
      title: "Página Inicial",
      history: [HOME_URL],
      historyIndex: 0,
      reloadKey: 0,
    });
  }
  return tabs;
}

export function InternetExplorerApp() {
  const browserLaunchRequest = useWindowStore((s) => s.browserLaunchRequest);
  const isWindowTransforming = useWindowStore((s) => s.isWindowTransforming);

  const [tabs, setTabs] = useState<BrowserTab[]>(createInitialTabs);
  const [activeTabId, setActiveTabId] = useState<string>(() => createInitialTabs()[0].id);
  const [addressInput, setAddressInput] = useState<string>(() => {
    const first = createInitialTabs()[0];
    return first.history[first.historyIndex] ?? HOME_URL;
  });
  const [loadingByTab, setLoadingByTab] = useState<Record<string, boolean>>(() => {
    const first = createInitialTabs()[0];
    const url = first.history[first.historyIndex];
    return { [first.id]: url !== HOME_URL && isEmbeddableProjectUrl(url) };
  });

  const lastHandledNonceRef = useRef<number | null>(null);

  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];
  const currentUrl = activeTab.history[activeTab.historyIndex] ?? HOME_URL;
  const isHome = currentUrl === HOME_URL;
  const isEmbeddable = !isHome && isEmbeddableProjectUrl(currentUrl);
  const isLoading = Boolean(loadingByTab[activeTab.id]) && isEmbeddable;

  useEffect(() => {
    setAddressInput(currentUrl);
  }, [activeTab.id, currentUrl]);

  useEffect(() => {
    if (!browserLaunchRequest) return;
    if (lastHandledNonceRef.current === browserLaunchRequest.nonce) return;
    lastHandledNonceRef.current = browserLaunchRequest.nonce;

    const targetUrl = normalizeUrlInput(browserLaunchRequest.url);
    const targetTitle = getTitleForUrl(targetUrl, browserLaunchRequest.title);

    setTabs((prev) => {
      const existing = prev.find(
        (t) =>
          t.history[t.historyIndex]?.replace(/\/+$/, "") === targetUrl.replace(/\/+$/, "")
      );
      if (existing) {
        setActiveTabId(existing.id);
        return prev;
      }

      const newId = `tab-${Date.now()}`;
      setActiveTabId(newId);
      setLoadingByTab((curr) => ({
        ...curr,
        [newId]: targetUrl !== HOME_URL && isEmbeddableProjectUrl(targetUrl),
      }));
      return [
        ...prev,
        {
          id: newId,
          title: targetTitle,
          history: [targetUrl],
          historyIndex: 0,
          reloadKey: 0,
        },
      ];
    });
  }, [browserLaunchRequest]);

  const navigateActiveTab = (rawUrl: string, explicitTitle?: string) => {
    const nextUrl = normalizeUrlInput(rawUrl);
    const nextTitle = getTitleForUrl(nextUrl, explicitTitle);
    const shouldLoad = nextUrl !== HOME_URL && isEmbeddableProjectUrl(nextUrl);

    setTabs((prev) =>
      prev.map((tab) => {
        if (tab.id !== activeTab.id) return tab;
        const sliced = tab.history.slice(0, tab.historyIndex + 1);
        const isSameUrl = sliced[sliced.length - 1] === nextUrl;
        const nextHistory = isSameUrl ? sliced : [...sliced, nextUrl];
        return {
          ...tab,
          title: nextTitle,
          history: nextHistory,
          historyIndex: nextHistory.length - 1,
          reloadKey: isSameUrl ? tab.reloadKey + 1 : tab.reloadKey,
        };
      })
    );

    setAddressInput(nextUrl);
    setLoadingByTab((curr) => ({ ...curr, [activeTab.id]: shouldLoad }));
  };

  const handleAddressSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigateActiveTab(addressInput);
  };

  const handleBack = () => {
    if (activeTab.historyIndex <= 0) return;
    const prevUrl = activeTab.history[activeTab.historyIndex - 1];
    setTabs((prev) =>
      prev.map((tab) =>
        tab.id === activeTab.id
          ? {
              ...tab,
              title: getTitleForUrl(prevUrl),
              historyIndex: tab.historyIndex - 1,
            }
          : tab
      )
    );
    setLoadingByTab((curr) => ({
      ...curr,
      [activeTab.id]: prevUrl !== HOME_URL && isEmbeddableProjectUrl(prevUrl),
    }));
  };

  const handleForward = () => {
    if (activeTab.historyIndex >= activeTab.history.length - 1) return;
    const nextUrl = activeTab.history[activeTab.historyIndex + 1];
    setTabs((prev) =>
      prev.map((tab) =>
        tab.id === activeTab.id
          ? {
              ...tab,
              title: getTitleForUrl(nextUrl),
              historyIndex: tab.historyIndex + 1,
            }
          : tab
      )
    );
    setLoadingByTab((curr) => ({
      ...curr,
      [activeTab.id]: nextUrl !== HOME_URL && isEmbeddableProjectUrl(nextUrl),
    }));
  };

  const handleReload = () => {
    if (!isEmbeddable) return;
    setLoadingByTab((curr) => ({ ...curr, [activeTab.id]: true }));
    setTabs((prev) =>
      prev.map((tab) =>
        tab.id === activeTab.id ? { ...tab, reloadKey: tab.reloadKey + 1 } : tab
      )
    );
  };

  const handleStopLoading = () => {
    setLoadingByTab((curr) => ({ ...curr, [activeTab.id]: false }));
  };

  const handleNewTab = (initialUrl = HOME_URL, title?: string) => {
    const normalized = normalizeUrlInput(initialUrl);
    const id = `tab-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const nextTab: BrowserTab = {
      id,
      title: getTitleForUrl(normalized, title),
      history: [normalized],
      historyIndex: 0,
      reloadKey: 0,
    };
    setTabs((prev) => [...prev, nextTab]);
    setActiveTabId(id);
    setLoadingByTab((curr) => ({
      ...curr,
      [id]: normalized !== HOME_URL && isEmbeddableProjectUrl(normalized),
    }));
  };

  const handleCloseTab = (tabId: string) => {
    setTabs((prev) => {
      if (prev.length <= 1) {
        const homeTab: BrowserTab = {
          id: "tab-home-reset",
          title: "Página Inicial — Demos Vercel",
          history: [HOME_URL],
          historyIndex: 0,
          reloadKey: 0,
        };
        setActiveTabId(homeTab.id);
        return [homeTab];
      }

      const idx = prev.findIndex((t) => t.id === tabId);
      const next = prev.filter((t) => t.id !== tabId);
      if (activeTabId === tabId) {
        const fallback = next[Math.max(0, idx - 1)] ?? next[0];
        setActiveTabId(fallback.id);
      }
      return next;
    });
  };

  const handleSelectTab = (tab: BrowserTab) => {
    if (tab.id === activeTab.id) return;
    setActiveTabId(tab.id);
    const url = tab.history[tab.historyIndex] ?? HOME_URL;
    if (url !== HOME_URL && isEmbeddableProjectUrl(url)) {
      setLoadingByTab((curr) => ({ ...curr, [tab.id]: true }));
    }
  };

  const activeBookmark = BROWSER_BOOKMARKS.find(
    (b) => b.url.replace(/\/+$/, "") === currentUrl.replace(/\/+$/, "")
  );

  return (
    <div className="win-app-column ie-shell">
      {/* Classic Windows 7 IE Aero Top Bar */}
      <div className="ie-navbar">
        <div className="ie-nav-buttons">
          <button
            type="button"
            className="ie-round-btn"
            disabled={activeTab.historyIndex <= 0}
            onClick={handleBack}
            title="Voltar"
            aria-label="Voltar"
          >
            ◀
          </button>
          <button
            type="button"
            className="ie-round-btn"
            disabled={activeTab.historyIndex >= activeTab.history.length - 1}
            onClick={handleForward}
            title="Avançar"
            aria-label="Avançar"
          >
            ▶
          </button>
        </div>

        <form className="ie-address-form" onSubmit={handleAddressSubmit}>
          <span className="ie-address-icon" aria-hidden="true">
            <InternetExplorerIcon size={15} />
          </span>
          <input
            type="text"
            className="ie-address-input"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            aria-label="Barra de endereços"
            placeholder="Digite um endereço da Vercel ou Railway..."
            spellCheck={false}
          />
          {isEmbeddable && (
            <span className="ie-security-badge" title="Conexão HTTPS incorporada (Vercel/Railway)">
              🔒
            </span>
          )}
          <button
            type="button"
            className="ie-inline-btn"
            onClick={isLoading ? handleStopLoading : handleReload}
            disabled={!isEmbeddable}
            title={isLoading ? "Parar" : "Atualizar"}
            aria-label={isLoading ? "Parar carregamento" : "Atualizar página"}
          >
            {isLoading ? "✕" : "↻"}
          </button>
        </form>

        <div className="ie-nav-actions">
          <button
            type="button"
            className="ie-tool-btn"
            onClick={() => navigateActiveTab(HOME_URL)}
            title="Página Inicial"
            aria-label="Ir para Página Inicial"
          >
            🏠
          </button>
          {!isHome && (
            <a
              href={currentUrl}
              target="_blank"
              rel="noreferrer"
              className="ie-popout-link"
              title="Abrir demo em uma nova aba real do navegador"
            >
              Nova Aba ↗
            </a>
          )}
        </div>
      </div>

      {/* Favorites Bar */}
      <div className="ie-favorites-bar" role="toolbar" aria-label="Barra de Favoritos">
        <span className="ie-fav-label">Favoritos:</span>
        <button
          type="button"
          className={`ie-fav-btn ${isHome ? "is-active" : ""}`}
          onClick={() => navigateActiveTab(HOME_URL)}
        >
          ★ Portal Vercel
        </button>
        {BROWSER_BOOKMARKS.map((bookmark) => {
          const isCurrent =
            currentUrl.replace(/\/+$/, "") === bookmark.url.replace(/\/+$/, "");
          return (
            <button
              key={bookmark.id}
              type="button"
              className={`ie-fav-btn ${isCurrent ? "is-active" : ""}`}
              onClick={() => navigateActiveTab(bookmark.url, bookmark.shortTitle)}
              title={`${bookmark.title} (${bookmark.url})`}
            >
              <span className="ie-fav-dot" aria-hidden="true" />
              <span>{bookmark.shortTitle}</span>
              <span className="ie-host-chip">{bookmark.hostLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Classic IE Tab Strip */}
      <div className="ie-tabs-bar" role="tablist" aria-label="Guias abertas">
        {tabs.map((tab) => {
          const isSelected = tab.id === activeTab.id;
          const tabLoading = Boolean(loadingByTab[tab.id]);
          return (
            <div
              key={tab.id}
              role="tab"
              aria-selected={isSelected}
              className={`ie-tab ${isSelected ? "is-active" : ""}`}
              onClick={() => handleSelectTab(tab)}
            >
              <InternetExplorerIcon size={13} />
              <span className="ie-tab-title">
                {tabLoading ? `Carregando ${tab.title}...` : tab.title}
              </span>
              <button
                type="button"
                className="ie-tab-close"
                aria-label={`Fechar guia ${tab.title}`}
                title="Fechar guia"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCloseTab(tab.id);
                }}
              >
                ×
              </button>
            </div>
          );
        })}
        <button
          type="button"
          className="ie-new-tab-btn"
          aria-label="Nova guia"
          title="Nova guia"
          onClick={() => handleNewTab(HOME_URL)}
        >
          +
        </button>
      </div>

      {/* Live Demo Viewport */}
      <div className="ie-viewport">
        {isHome ? (
          <div className="ie-home-page">
            <header className="ie-home-hero">
              <InternetExplorerIcon size={46} />
              <div>
                <h2 className="ie-home-title">Windows Internet Explorer — Demos ao Vivo</h2>
                <p className="ie-home-subtitle">
                  Navegue pelos projetos hospedados na <strong>Vercel</strong> diretamente dentro do
                  portfólio em tempo real.
                </p>
              </div>
            </header>

            <section className="ie-home-grid" aria-label="Projetos hospedados na Vercel">
              {BROWSER_BOOKMARKS.map((bookmark) => (
                <article key={bookmark.id} className="ie-demo-card">
                  <div className="ie-demo-thumb">
                    <img src={bookmark.image} alt={`Preview de ${bookmark.shortTitle}`} />
                    <span className="ie-demo-badge">● Online na {bookmark.hostLabel}</span>
                  </div>
                  <div className="ie-demo-body">
                    <h3>{bookmark.shortTitle}</h3>
                    <p>{bookmark.summary}</p>
                    <div className="ie-demo-tags">
                      {bookmark.stack.map((tech) => (
                        <span key={tech} className="explorer-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="ie-demo-actions">
                      <button
                        type="button"
                        className="default"
                        onClick={() => navigateActiveTab(bookmark.url, bookmark.shortTitle)}
                      >
                        Abrir Demo Aqui
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNewTab(bookmark.url, bookmark.shortTitle)}
                      >
                        Nova Guia
                      </button>
                      <a href={bookmark.url} target="_blank" rel="noreferrer">
                        <button type="button">Externa ↗</button>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside className="ie-home-info-box">
              <strong>Como funciona este navegador retrô?</strong>
              <p>
                Projetos hospedados na <strong>Vercel</strong> e no <strong>Railway</strong> onde
                controlamos os cabeçalhos HTTP podem ser incorporados diretamente em{" "}
                <code>&lt;iframe&gt;</code> como demo interativa ao vivo. Sites de terceiros
                normalmente enviam <code>X-Frame-Options</code> ou{" "}
                <code>CSP frame-ancestors</code> bloqueando incorporação — nesse caso, o Internet
                Explorer avisa e oferece o atalho para abrir em uma nova aba.
              </p>
            </aside>
          </div>
        ) : isEmbeddable ? (
          <div className="ie-iframe-stage">
            {isLoading && (
              <div className="ie-loading-banner" role="status" aria-live="polite">
                <span className="ie-spinner" aria-hidden="true" />
                <span>Conectando a {getHostname(currentUrl)}...</span>
              </div>
            )}

            <iframe
              key={`${activeTab.id}-${currentUrl}-${activeTab.reloadKey}`}
              src={currentUrl}
              title={activeTab.title}
              className="ie-iframe"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals"
              allow="microphone; clipboard-read; clipboard-write"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() =>
                setLoadingByTab((curr) => ({ ...curr, [activeTab.id]: false }))
              }
            />

            {isWindowTransforming && <div className="ie-drag-shield" aria-hidden="true" />}

            {activeBookmark && (
              <div className="ie-demo-infobar">
                <span>
                  Demo ao vivo hospedada na <strong>{activeBookmark.hostLabel}</strong>:{" "}
                  <code>{getHostname(activeBookmark.url)}</code>
                </span>
                <a href={activeBookmark.url} target="_blank" rel="noreferrer">
                  Abrir em tela cheia ↗
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="ie-blocked-page">
            <div className="ie-blocked-card">
              <div className="ie-blocked-header">
                <span className="ie-blocked-icon" aria-hidden="true">
                  🛡️
                </span>
                <div>
                  <h3>O Internet Explorer não pode exibir este site incorporado</h3>
                  <p className="ie-blocked-url">{currentUrl}</p>
                </div>
              </div>
              <p className="ie-blocked-desc">
                Sites de terceiros normalmente bloqueiam exibição dentro de{" "}
                <code>&lt;iframe&gt;</code> por segurança (<code>X-Frame-Options</code> /{" "}
                <code>frame-ancestors</code>). Este navegador incorporado é dedicado às demos ao
                vivo hospedadas na <strong>Vercel</strong> e no <strong>Railway</strong>.
              </p>
              <div className="ie-blocked-actions">
                <a href={currentUrl} target="_blank" rel="noreferrer">
                  <button type="button" className="default">
                    Abrir em nova aba do navegador ↗
                  </button>
                </a>
                <button type="button" onClick={() => navigateActiveTab(HOME_URL)}>
                  Voltar ao Portal Vercel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Classic Windows 7 IE Status Bar */}
      <div className="status-bar ie-statusbar">
        <p className="status-bar-field ie-status-text">
          {isHome
            ? "Pronto — Selecione um projeto da Vercel para abrir ao vivo"
            : isLoading
              ? `Aguardando ${getHostname(currentUrl)}...`
              : isEmbeddable
                ? `Concluído — ${getHostname(currentUrl)}`
                : "Incorporação bloqueada para domínios de terceiros"}
        </p>
        {isLoading && (
          <div className="status-bar-field ie-status-progress-wrap" aria-hidden="true">
            <div className="ie-status-progress-bar" />
          </div>
        )}
        <p className="status-bar-field ie-status-zone">
          🌐 Internet | Modo Protegido: Ativado
        </p>
      </div>
    </div>
  );
}
