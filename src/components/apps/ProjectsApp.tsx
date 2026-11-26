"use client";

import { useState } from "react";
import { isEmbeddableProjectUrl, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";
import { AppIcon } from "@/components/icons/Win7Icons";

type CategoryFilter = "Todos" | ProjectItem["category"];
const CATEGORIES: CategoryFilter[] = ["Todos", "Full Stack", "Front-end", "Back-end"];

export function ProjectsApp() {
  const openInBrowser = useWindowStore((s) => s.openInBrowser);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("Todos");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0]?.id ?? "");

  const filteredProjects =
    selectedCategory === "Todos"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const selectedProject =
    filteredProjects.find((p) => p.id === selectedProjectId) ?? filteredProjects[0] ?? null;

  return (
    <div className="win-app-column">
      <div className="explorer-addressbar">
        <span className="explorer-path">Computador ▸ Disco Local (C:) ▸ Edson Araújo ▸ Projetos</span>
      </div>

      <div className="explorer-body">
        <aside className="explorer-sidebar" aria-label="Categorias de projetos">
          <p className="explorer-sidebar-heading">Categorias</p>
          <ul className="explorer-nav-list">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  className={`explorer-nav-btn ${selectedCategory === category ? "is-active" : ""}`}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextFirst =
                      category === "Todos"
                        ? PROJECTS[0]
                        : PROJECTS.find((item) => item.category === category);
                    if (nextFirst) setSelectedProjectId(nextFirst.id);
                  }}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="explorer-content">
          <div className="explorer-grid">
            {filteredProjects.map((project) => {
              const isSelected = selectedProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  className={`explorer-item ${isSelected ? "is-selected" : ""}`}
                  onClick={() => setSelectedProjectId(project.id)}
                >
                  <AppIcon id="projects" size={34} />
                  <span className="explorer-item-name">{project.name}</span>
                  <span className="explorer-item-meta">
                    {project.category} • {project.year}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedProject && (
            <div className="explorer-details">
              <div className="explorer-details-layout">
                <div className="explorer-preview-box">
                  <img
                    src={selectedProject.image}
                    alt={`Preview do projeto ${selectedProject.name}`}
                    className="explorer-preview-img"
                  />
                </div>

                <div className="explorer-details-info">
                  <div className="explorer-details-header">
                    <strong>{selectedProject.name}</strong>
                    <span>{selectedProject.year}</span>
                  </div>
                  <p className="explorer-details-summary">{selectedProject.summary}</p>
                  <div className="explorer-stack-tags">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className="explorer-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="explorer-details-links">
                    <a href={selectedProject.repoUrl} target="_blank" rel="noreferrer">
                      <button type="button">Ver Repositório</button>
                    </a>
                    {selectedProject.liveUrl && isEmbeddableProjectUrl(selectedProject.liveUrl) ? (
                      <>
                        <button
                          type="button"
                          className="default"
                          onClick={() =>
                            openInBrowser(selectedProject.liveUrl!, selectedProject.name)
                          }
                        >
                          Abrir no Internet Explorer
                        </button>
                        <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                          <button type="button">Nova Aba ↗</button>
                        </a>
                      </>
                    ) : (
                      selectedProject.liveUrl && (
                        <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                          <button type="button" className="default">
                            Abrir Site
                          </button>
                        </a>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="status-bar">
        <p className="status-bar-field">{filteredProjects.length} projeto(s)</p>
        <p className="status-bar-field">
          {selectedProject ? `Selecionado: ${selectedProject.name}` : "Nenhum selecionado"}
        </p>
      </div>
    </div>
  );
}
