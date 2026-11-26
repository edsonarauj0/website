"use client";

import { PROFILE } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";

export function AboutApp() {
  const openWindow = useWindowStore((s) => s.openWindow);

  return (
    <div className="win-app-scroll has-space">
      <div className="about-hero">
        <div className="about-avatar">
          <img src={PROFILE.avatar} alt={PROFILE.name} className="about-avatar-img" />
        </div>
        <div>
          <h3 className="about-name">{PROFILE.name}</h3>
          <p className="about-role">{PROFILE.role}</p>
          <p className="about-edition">{PROFILE.osEdition}</p>
        </div>
      </div>

      <fieldset>
        <legend>Sobre mim</legend>
        {PROFILE.bio.map((paragraph, index) => (
          <p key={index} className="about-paragraph">
            {paragraph}
          </p>
        ))}
      </fieldset>

      <fieldset>
        <legend>Especificações do Sistema</legend>
        <dl className="system-specs">
          <dt>Stack Principal:</dt>
          <dd>{PROFILE.processor}</dd>
          <dt>Experiência:</dt>
          <dd>{PROFILE.memory}</dd>
          <dt>Atuação:</dt>
          <dd>{PROFILE.company}</dd>
          <dt>Formação:</dt>
          <dd>{PROFILE.education}</dd>
          <dt>Localização:</dt>
          <dd>{PROFILE.location}</dd>
        </dl>
      </fieldset>

      <div className="about-actions">
        <a href={PROFILE.resumePdf} download="Curriculo-Edson-Araujo.pdf">
          <button type="button">Baixar Currículo (PDF)</button>
        </a>
        <button type="button" onClick={() => openWindow("contact")}>
          Contato
        </button>
        <button type="button" className="default" onClick={() => openWindow("projects")}>
          Ver Meus Projetos
        </button>
      </div>
    </div>
  );
}
