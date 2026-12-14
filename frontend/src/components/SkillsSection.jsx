import React from 'react';
import { Award, GraduationCap, Wrench } from 'lucide-react';

export default function SkillsSection({ skillGroups, certifications, education }) {
  return (
    <section id="skills" className="section band-mist">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">
              <Wrench size={14} />
              Capabilities &amp; Credentials
            </div>
            <h2 className="section-title">What I Know &amp; How It Helps Your Operations</h2>
            <p className="section-subtitle">
              Practical skills explained clearly—spanning factory engineering, cost-controlled
              purchasing, global audit standards, and modern AI workflow tools.
            </p>
          </div>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.id}>
              <h3>{group.category}</h3>
              {group.description && <p className="skill-desc">{group.description}</p>}
              <div className="skill-chips">
                {(group.items || []).map((skill) => (
                  <span className="skill-chip" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="credentials-grid">
          <div className="skill-card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={18} color="var(--emerald-700)" />
              Certifications &amp; Audit Credentials
            </h3>
            <div className="cred-list">
              {certifications.map((cert) => (
                <div className="cred-item" key={cert.id}>
                  <div>
                    <div className="cred-title">{cert.title}</div>
                    <div className="cred-issuer">{cert.issuer}</div>
                    {cert.description && <div className="cred-desc">{cert.description}</div>}
                  </div>
                  <span className="badge badge-slate-light" style={{ flexShrink: 0 }}>
                    {cert.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <aside className="edu-dark-card">
            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <GraduationCap size={19} />
                Academic Foundation
              </h3>
              {education.map((edu) => (
                <div key={edu.id}>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: 6 }}>
                    {edu.degree}
                  </div>
                  <div style={{ color: 'var(--emerald-400)', fontWeight: 600, fontSize: '0.94rem', marginBottom: 12 }}>
                    {edu.institution}
                  </div>
                  <div className="tag-row">
                    <span className="tag">{edu.period}</span>
                    <span className="tag">{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.86rem', color: 'var(--dark-subtext)' }}>
              Grounded in core Electrical &amp; Electronics Engineering—ideal for heavy plant power
              systems, MEP execution, utility optimization, and industrial automation.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
