"use client";

import { useState } from "react";
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/portfolio";

function getProgressBarStateClass(level: number): string | undefined {
  if (level < 30) return "error";
  if (level <= 70) return "paused";
  return undefined;
}

export function SkillsApp() {
  const [activeTab, setActiveTab] = useState<string>(SKILL_GROUPS[0].id);
  const currentGroup = SKILL_GROUPS.find((g) => g.id === activeTab);

  return (
    <div className="win-app-scroll has-space">
      <section className="tabs">
        <menu role="tablist" aria-label="Categorias de Habilidades">
          {SKILL_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeTab === group.id}
              onClick={() => setActiveTab(group.id)}
            >
              {group.label}
            </button>
          ))}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "certifications"}
            onClick={() => setActiveTab("certifications")}
          >
            Certificações
          </button>
        </menu>

        <article role="tabpanel" className="skills-tabpanel">
          {activeTab === "certifications" ? (
            <ul className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <li key={`${cert.year}-${cert.name}`} className="cert-item">
                  <span className="cert-year">{cert.year}</span>
                  <span>{cert.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            currentGroup?.items.map((skill) => (
              <div key={skill.name} className="skill-row">
                <div className="skill-row-header">
                  <strong>{skill.name}</strong>
                  <span>{skill.level}%</span>
                </div>
                <div
                  role="progressbar"
                  className={getProgressBarStateClass(skill.level)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={skill.level}
                >
                  <div style={{ width: `${skill.level}%` }} />
                </div>
                <p className="skill-note">{skill.note}</p>
              </div>
            ))
          )}
        </article>
      </section>
    </div>
  );
}
