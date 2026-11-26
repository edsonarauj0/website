"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { PROFILE } from "@/data/portfolio";
import { playWin7Sound } from "@/lib/win7Audio";
import { useWindowStore } from "@/store/useWindowStore";
import { MsnMessengerIcon, MsnNudgeIcon } from "@/components/icons/Win7Icons";

type ChatEntryKind = "edson" | "visitor" | "nudge" | "system";

interface ChatEntry {
  id: string;
  kind: ChatEntryKind;
  sender?: string;
  text: string;
  time: string;
  mailtoHref?: string;
  deliveredVia?: "resend" | "mailto";
}

const EMOTICONS = ["😊", "😄", "😂", "😉", "😎", "👍", "🚀", "☕", "🔥", "❤️", "🎉", "💻"];

const NUDGE_REPLIES = [
  "Ei! Tô aqui sim 😄 Pode escrever sua mensagem aqui embaixo que ela vai direto pro meu e-mail!",
  "Calmaaa, quase derrubou meu café no teclado! ☕😂 Manda sua mensagem aí!",
  "Saudades de chamar atenção no MSN até o Windows travar hahaha. Como posso te ajudar?",
  "Opa! Janela chacoalhada com sucesso ⚡ Escreve seu nome, e-mail e mensagem pra gente conversar!",
];

function getTimeLabel(): string {
  return new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function buildMailtoHref(name: string, email: string, message: string): string {
  const subject = encodeURIComponent(`Contato pelo MSN do Portfólio - ${name}`);
  const body = encodeURIComponent(
    `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`
  );
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export function ContactApp() {
  const triggerContactNudge = useWindowStore((s) => s.triggerContactNudge);
  const isMuted = useWindowStore((s) => s.isMuted);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoticons, setShowEmoticons] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lastReceivedTime, setLastReceivedTime] = useState<string>("--:--");

  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      id: "welcome-1",
      kind: "edson",
      sender: PROFILE.name,
      text: "E aí! Bem-vindo ao meu Windows Live Messenger 😄",
      time: "",
    },
    {
      id: "welcome-2",
      kind: "edson",
      sender: PROFILE.name,
      text: `Preencha seu nome e e-mail e mande sua mensagem aqui — ela será enviada direto para ${PROFILE.email}. (E sim, o botão de chamar atenção chacoalha a janela!)`,
      time: "",
    },
  ]);

  const historyRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const lastNudgeAtRef = useRef<number>(0);
  const nudgeCountRef = useRef<number>(0);
  const pendingTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const initialTime = getTimeLabel();
    setLastReceivedTime(initialTime);
    setMessages((prev) =>
      prev.map((m) => (m.time === "" ? { ...m, time: initialTime } : m))
    );
  }, []);

  useEffect(() => {
    const el = historyRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    const timers = pendingTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const scheduleEdsonReply = (text: string, delayMs = 950) => {
    setIsTyping(true);
    const timer = window.setTimeout(() => {
      const now = getTimeLabel();
      setIsTyping(false);
      setLastReceivedTime(now);
      void playWin7Sound("msnMessage", useWindowStore.getState().isMuted);
      setMessages((prev) => [
        ...prev,
        {
          id: `edson-${Date.now()}-${Math.random()}`,
          kind: "edson",
          sender: PROFILE.name,
          text,
          time: now,
        },
      ]);
    }, delayMs);
    pendingTimersRef.current.push(timer);
  };

  const handleNudge = () => {
    const nowMs = Date.now();
    const cooldownMs = 2400;

    if (nowMs - lastNudgeAtRef.current < cooldownMs) {
      setMessages((prev) => [
        ...prev,
        {
          id: `nudge-limit-${nowMs}`,
          kind: "system",
          text: "Você não pode chamar a atenção com tanta frequência.",
          time: getTimeLabel(),
        },
      ]);
      return;
    }

    lastNudgeAtRef.current = nowMs;
    const reply = NUDGE_REPLIES[nudgeCountRef.current % NUDGE_REPLIES.length];
    nudgeCountRef.current += 1;

    triggerContactNudge();
    setShowEmoticons(false);

    setMessages((prev) => [
      ...prev,
      {
        id: `nudge-${nowMs}`,
        kind: "nudge",
        text: "Você acabou de chamar a atenção!",
        time: getTimeLabel(),
      },
    ]);

    scheduleEdsonReply(reply, 900);
  };

  const handleInsertEmoticon = (emoji: string) => {
    setDraft((prev) => `${prev}${prev && !prev.endsWith(" ") ? " " : ""}${emoji} `);
    setShowEmoticons(false);
    textareaRef.current?.focus();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      void playWin7Sound("click", isMuted);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.open(`mailto:${PROFILE.email}`, "_blank");
    }
  };

  const sendMessage = async () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = draft.trim();

    if (!cleanName) {
      setValidationError("Informe seu nome para enviar o e-mail.");
      nameInputRef.current?.focus();
      return;
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setValidationError("Informe um e-mail válido para Edson poder responder.");
      emailInputRef.current?.focus();
      return;
    }

    if (!cleanMessage) {
      setValidationError("Escreva uma mensagem antes de enviar.");
      textareaRef.current?.focus();
      return;
    }

    setValidationError(null);
    setShowEmoticons(false);
    setIsSending(true);

    const sentTime = getTimeLabel();
    const mailtoHref = buildMailtoHref(cleanName, cleanEmail, cleanMessage);

    setMessages((prev) => [
      ...prev,
      {
        id: `visitor-${Date.now()}`,
        kind: "visitor",
        sender: cleanName,
        text: cleanMessage,
        time: sentTime,
      },
    ]);
    setDraft("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
        }),
      });

      const data = (await response.json()) as {
        delivered?: boolean;
        mode?: "resend" | "mailto";
      };

      if (data.delivered) {
        setMessages((prev) => [
          ...prev,
          {
            id: `sys-delivered-${Date.now()}`,
            kind: "system",
            text: `E-mail enviado com sucesso para ${PROFILE.email}.`,
            time: getTimeLabel(),
            deliveredVia: "resend",
          },
        ]);
        scheduleEdsonReply(
          `Valeu, ${cleanName}! Recebi sua mensagem no meu e-mail e te respondo em ${cleanEmail} assim que possível 😉`,
          850
        );
      } else {
        window.open(mailtoHref, "_blank");
        setMessages((prev) => [
          ...prev,
          {
            id: `sys-mailto-${Date.now()}`,
            kind: "system",
            text: `Abrindo seu cliente de e-mail com a mensagem pronta para ${PROFILE.email}.`,
            time: getTimeLabel(),
            mailtoHref,
            deliveredVia: "mailto",
          },
        ]);
        scheduleEdsonReply(
          `Show, ${cleanName}! É só confirmar o envio no seu app de e-mail que chega direto na minha caixa de entrada 😉`,
          950
        );
      }
    } catch {
      window.open(mailtoHref, "_blank");
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-fallback-${Date.now()}`,
          kind: "system",
          text: `Abrindo seu cliente de e-mail com a mensagem pronta para ${PROFILE.email}.`,
          time: getTimeLabel(),
          mailtoHref,
          deliveredVia: "mailto",
        },
      ]);
      scheduleEdsonReply(
        `Mensagem pronta, ${cleanName}! Só confirmar no seu e-mail para enviar para ${PROFILE.email}.`,
        950
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage();
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isSending) {
        void sendMessage();
      }
    }
  };

  return (
    <div className="win-app-column msn-shell">
      {/* Classic Windows Live Messenger 2009 Scene Header */}
      <header className="msn-header">
        <div className="msn-header-main">
          <div className="msn-status-orb" title="Disponível" aria-hidden="true" />
          <div className="msn-header-identity">
            <div className="msn-header-name-row">
              <strong>{PROFILE.name}</strong>
              <span className="msn-status-tag">(Disponível)</span>
            </div>
            <p className="msn-subnick">
              ♪ Linkin Park - Numb &lt;•&gt; {PROFILE.role} — {PROFILE.location}
            </p>
          </div>
        </div>

        <nav className="msn-social-bar" aria-label="Links diretos de contato">
          <a href={`mailto:${PROFILE.email}`} className="msn-social-pill" title={PROFILE.email}>
            ✉ E-mail
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="msn-social-pill">
            in LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="msn-social-pill">
            ⌘ GitHub
          </a>
          <a href={PROFILE.instagram} target="_blank" rel="noreferrer" className="msn-social-pill">
            ◎ Instagram
          </a>
        </nav>
      </header>

      {/* Main MSN Two-Column Body */}
      <div className="msn-body">
        <div className="msn-chat-column">
          {/* Conversation Log */}
          <div className="msn-history" ref={historyRef} role="log" aria-live="polite">
            {messages.map((entry) => {
              if (entry.kind === "nudge") {
                return (
                  <div key={entry.id} className="msn-nudge-line">
                    <span className="msn-nudge-rule" />
                    <span className="msn-nudge-text">
                      <MsnNudgeIcon size={14} />
                      <span>{entry.text}</span>
                      <span className="msn-msg-time">({entry.time})</span>
                    </span>
                    <span className="msn-nudge-rule" />
                  </div>
                );
              }

              if (entry.kind === "system") {
                return (
                  <div key={entry.id} className="msn-system-line">
                    <span>
                      {entry.deliveredVia === "resend" ? "✓ " : "✉ "}
                      {entry.text}
                    </span>
                    {entry.mailtoHref && (
                      <a href={entry.mailtoHref} className="msn-mailto-retry">
                        Abrir no app de e-mail ↗
                      </a>
                    )}
                  </div>
                );
              }

              const isVisitor = entry.kind === "visitor";
              return (
                <div
                  key={entry.id}
                  className={`msn-message ${isVisitor ? "is-visitor" : "is-edson"}`}
                >
                  <div className="msn-message-meta">
                    <span className="msn-message-sender">
                      {entry.sender} diz:
                    </span>
                    <span className="msn-msg-time">({entry.time})</span>
                  </div>
                  <p className="msn-message-text">{entry.text}</p>
                </div>
              );
            })}

            {isTyping && (
              <div className="msn-typing-inline">
                <span className="msn-typing-dots" aria-hidden="true">
                  •••
                </span>
                <span>{PROFILE.name} está escrevendo uma mensagem...</span>
              </div>
            )}
          </div>

          {/* Classic MSN Formatting & Nudge Toolbar */}
          <div className="msn-toolbar" role="toolbar" aria-label="Ferramentas da conversa">
            <div className="msn-toolbar-left">
              <div className="msn-emoticon-wrap">
                <button
                  type="button"
                  className={`msn-tool-btn ${showEmoticons ? "is-active" : ""}`}
                  onClick={() => setShowEmoticons((v) => !v)}
                  title="Inserir emoticon"
                >
                  😊 Emoticons
                </button>
                {showEmoticons && (
                  <div className="msn-emoticon-popover" role="listbox" aria-label="Emoticons">
                    {EMOTICONS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        className="msn-emoji-pick"
                        onClick={() => handleInsertEmoticon(emoji)}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="msn-tool-btn msn-nudge-btn"
                onClick={handleNudge}
                title="Chamar a atenção (chacoalhar a janela!)"
              >
                <MsnNudgeIcon size={15} />
                <span>Chamar atenção</span>
              </button>
            </div>

            <button
              type="button"
              className="msn-tool-btn"
              onClick={() => void handleCopyEmail()}
              title={`Copiar ${PROFILE.email}`}
            >
              {copiedEmail ? "✓ E-mail copiado!" : "📋 Copiar e-mail"}
            </button>
          </div>

          {/* Compose & Email Identity Area */}
          <form className="msn-compose-form" onSubmit={handleSubmit}>
            <div className="msn-sender-fields">
              <label className="msn-inline-field">
                <span>Seu nome:</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Como devo te chamar?"
                  autoComplete="name"
                />
              </label>

              <label className="msn-inline-field">
                <span>Seu e-mail:</span>
                <input
                  ref={emailInputRef}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="voce@exemplo.com"
                  autoComplete="email"
                />
              </label>
            </div>

            {validationError && (
              <p className="msn-validation-error" role="alert">
                {validationError}
              </p>
            )}

            <div className="msn-input-row">
              <textarea
                ref={textareaRef}
                className="msn-textarea"
                rows={3}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                onKeyDown={handleTextareaKeyDown}
                placeholder="Digite sua mensagem e pressione Enter para enviar por e-mail..."
              />

              <button
                type="submit"
                className="msn-send-btn"
                disabled={isSending}
                title={`Enviar mensagem para ${PROFILE.email}`}
              >
                {isSending ? "Enviando..." : "Enviar"}
              </button>
            </div>
          </form>
        </div>

        {/* Classic Right MSN Display Pictures Column */}
        <aside className="msn-avatars-column" aria-label="Fotos de exibição">
          <div className="msn-avatar-card">
            <div className="msn-avatar-frame is-online">
              <img src={PROFILE.avatar} alt={PROFILE.name} className="msn-avatar-img" />
            </div>
            <span className="msn-avatar-caption">{PROFILE.name}</span>
          </div>

          <div className="msn-avatar-card">
            <div className="msn-avatar-frame is-guest">
              <MsnMessengerIcon size={54} />
            </div>
            <span className="msn-avatar-caption">{name.trim() || "Visitante"}</span>
          </div>
        </aside>
      </div>

      {/* Classic MSN Status Bar */}
      <div className="status-bar msn-statusbar">
        <p className="status-bar-field">
          {isTyping
            ? `${PROFILE.name} está escrevendo uma mensagem...`
            : `Última mensagem recebida às ${lastReceivedTime}`}
        </p>
        <p className="status-bar-field msn-status-email">{PROFILE.email}</p>
      </div>
    </div>
  );
}
