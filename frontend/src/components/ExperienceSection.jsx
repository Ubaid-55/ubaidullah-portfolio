import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function ExperienceSection({ experiences }) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">
              <Briefcase size={14} />
              Career Progression
            </div>
            <h2 className="section-title">11+ Years of Industrial &amp; Technical Experience</h2>
            <p className="section-subtitle">
              Progressive ownership from plant maintenance engineering to leading greenfield factory
              construction, ETP/ZLD commissioning, procurement, and internal compliance audits.
            </p>
          </div>
        </div>

        <div className="timeline">
          {experiences.map((exp) => (
            <article className="timeline-card" key={exp.id}>
              <div className="timeline-head">
                <div>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <div className="timeline-company">{exp.company}</div>
                </div>

                <div className="timeline-meta">
                  <span className="meta-item">
                    <Calendar size={14} />
                    {exp.period} {exp.duration ? `(${exp.duration})` : ''}
                  </span>
                  {exp.location && (
                    <span className="meta-item">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>

              {exp.summary && <p className="timeline-summary">{exp.summary}</p>}

              <ul className="highlight-list">
                {(exp.highlights || []).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
