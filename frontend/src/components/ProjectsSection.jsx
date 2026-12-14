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
    <section id="projects" className="section band-dark-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">
              <Layers size={14} />
              Delivered Case Studies
            </div>
            <h2 className="section-title">Real Problems Solved on the Plant Floor &amp; Beyond</h2>
            <p className="section-subtitle">
              Each initiative below breaks down the business challenge, the engineering or automation
              action taken, and the measurable result achieved.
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
                        Key Impact
                      </span>
                    )}
                  </div>

                  <h3>{project.title}</h3>
                  {project.impact && (
                    <div className="project-impact">{project.impact}</div>
                  )}

                  <div className="case-blocks">
                    {project.challenge && (
                      <div className="case-block">
                        <span className="case-block-label">The Challenge</span>
                        {project.challenge}
                      </div>
                    )}
                    <div className="case-block">
                      <span className="case-block-label">What Was Built / Led</span>
                      {project.summary}
                    </div>
                    {project.outcome && (
                      <div className="case-block case-block-outcome">
                        <span className="case-block-label">Business Outcome</span>
                        {project.outcome}
                      </div>
                    )}
                    {project.deliverables && project.deliverables.length > 0 && (
                      <div className="case-block">
                        <span className="case-block-label">Key Deliverables &amp; Scope</span>
                        <ul className="deliverables-list">
                          {project.deliverables.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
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
