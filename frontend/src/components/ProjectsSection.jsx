import React, { useMemo, useState } from 'react';
import { Layers, Cpu, Star } from 'lucide-react';

const FILTERS = ['All', 'Industrial Engineering', 'AI & Automation'];

export default function ProjectsSection({ projects }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">
              <Layers size={14} />
              Delivered Projects &amp; Systems
            </div>
            <h2 className="section-title">Execution Across Plant Floor &amp; Automation</h2>
            <p className="section-subtitle">
              Major capital engineering, environmental compliance, and energy projects alongside
              supporting AI workflow systems.
            </p>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter projects by domain">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((project) => {
            const isAI = project.category === 'AI & Automation';
            return (
              <article className="project-card" key={project.id}>
                <div>
                  <div className="project-top">
                    <span className={`badge ${isAI ? 'badge-slate' : 'badge-emerald'}`}>
                      {isAI ? <Cpu size={12} /> : <Layers size={12} />}
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="badge badge-amber">
                        <Star size={11} />
                        Featured
                      </span>
                    )}
                  </div>

                  <h3>{project.title}</h3>
                  {project.impact && (
                    <div className="project-impact">{project.impact}</div>
                  )}
                  <p className="project-summary">{project.summary}</p>
                </div>

                <div className="tag-row">
                  {(project.tags || []).map((tag) => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
