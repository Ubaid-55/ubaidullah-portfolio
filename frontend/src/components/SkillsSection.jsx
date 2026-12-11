import React from 'react';
import { Award, GraduationCap, Wrench } from 'lucide-react';

export default function SkillsSection({ skillGroups, certifications, education }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">
              <Wrench size={14} />
              Capabilities &amp; Credentials
            </div>
            <h2 className="section-title">Core Engineering Competencies &amp; Certifications</h2>
            <p className="section-subtitle">
              Grounded in Electrical &amp; Electronics Engineering, industrial standards auditing,
              and modern data and AI automation tools.
            </p>
          </div>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.id}>
              <h3>{group.category}</h3>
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
            <h3>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Award size={17} />
                Certifications &amp; Audit Credentials
              </span>
            </h3>
            <div className="cred-list">
              {certifications.map((cert) => (
                <div className="cred-item" key={cert.id}>
                  <div>
                    <div className="cred-title">{cert.title}</div>
                    <div className="cred-issuer">{cert.issuer}</div>
                  </div>
                  <span className="badge badge-slate">{cert.category}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-card">
            <h3>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <GraduationCap size={17} />
                Academic Foundation
              </span>
            </h3>
            <div className="cred-list">
              {education.map((edu) => (
                <div className="cred-item" key={edu.id} style={{ alignItems: 'flex-start', flexDirection: 'column' }}>
                  <div className="cred-title">{edu.degree}</div>
                  <div className="cred-issuer">{edu.institution}</div>
                  <div className="tag-row" style={{ marginTop: 4 }}>
                    <span className="tag">{edu.period}</span>
                    <span className="tag">{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
