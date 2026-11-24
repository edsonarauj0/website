"use client";

import { useState, type FormEvent } from "react";
import { PROFILE } from "@/data/portfolio";

export function ContactApp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contato pelo Portfólio - ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nE-mail: ${email}\n\n${message}`);
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
  };

  return (
    <div className="win-app-scroll has-space">
      <fieldset>
        <legend>Redes Sociais & Contato Direto</legend>
        <div className="contact-links">
          <a href={`mailto:${PROFILE.email}`}>
            <button type="button" className="default">
              E-mail: {PROFILE.email}
            </button>
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <button type="button">LinkedIn</button>
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            <button type="button">GitHub</button>
          </a>
          <a href={PROFILE.instagram} target="_blank" rel="noreferrer">
            <button type="button">Instagram</button>
          </a>
          <a href={PROFILE.twitter} target="_blank" rel="noreferrer">
            <button type="button">Twitter / X</button>
          </a>
        </div>
      </fieldset>

      <fieldset>
        <legend>Enviar Mensagem</legend>
        {sent ? (
          <div className="contact-success">
            <p>
              <strong>Tudo certo!</strong> Seu cliente de e-mail foi aberto com a mensagem pronta
              para <code>{PROFILE.email}</code>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setName("");
                setEmail("");
                setMessage("");
              }}
            >
              Nova mensagem
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="field-row-stacked">
              <label htmlFor="contact-name">Nome:</label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
              />
            </div>

            <div className="field-row-stacked">
              <label htmlFor="contact-email">E-mail:</label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
              />
            </div>

            <div className="field-row-stacked">
              <label htmlFor="contact-message">Mensagem:</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escreva sua mensagem para Edson Araújo..."
              />
            </div>

            <div className="contact-form-actions">
              <button type="submit" className="default">
                Enviar
              </button>
            </div>
          </form>
        )}
      </fieldset>
    </div>
  );
}
