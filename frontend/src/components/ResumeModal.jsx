import React from 'react';
import { Printer, X } from 'lucide-react';

export default function ResumeModal({ portfolio, onClose }) {
  const { profile, experiences, skillGroups, certifications, education } = portfolio;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Clean Printable Resume">
      <div className="resume-sheet">
        <div className="resume-toolbar no-print">
          <span style={{ fontSize: '0.88rem', color: '#4b5563', fontWeight: 600 }}>
            Clean Resume Preview (Print / Save as PDF)
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
              <Printer size={15} />
              Print / Save PDF
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ color: '#111827', background: '#f3f4f6', borderColor: '#d1d5db' }}
              onClick={onClose}
            >
              <X size={15} />
              Close
            </button>
          </div>
        </div>

        <header className="resume-header resume-header-flex">
          <div>
            <h1>{profile.fullName}</h1>
            <p>{profile.headline}</p>
            <div className="resume-contact-line">
              <span>{profile.location}</span>
              <span>•</span>
              <span>{profile.phone}</span>
              <span>•</span>
              <span>{profile.email}</span>
              <span>•</span>
              <span>linkedin.com/in/ubaidullah-ghousudeen-5a70b0134</span>
            </div>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt={profile.fullName}
            className="resume-portrait"
          />
        </header>

        <section className="resume-section">
          <h2>Executive Summary</h2>
          {profile.summaryParagraphs.map((para, idx) => (
            <p key={idx} style={{ fontSize: '0.88rem', color: '#374151', marginBottom: 6 }}>
              {para}
            </p>
          ))}
        </section>

        <section className="resume-section">
          <h2>Experience</h2>
          {experiences.map((exp) => (
            <div className="resume-exp" key={exp.id}>
              <div className="resume-exp-top">
                <span>{exp.role} — {exp.company}</span>
                <span style={{ color: '#4b5563', fontWeight: 500 }}>{exp.period}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#6b7280' }}>{exp.location}</div>
              <ul>
                {(exp.highlights || []).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2>Core Competencies</h2>
          <div style={{ display: 'grid', gap: 6, fontSize: '0.86rem', color: '#374151' }}>
            {skillGroups.map((sg) => (
              <div key={sg.id}>
                <strong>{sg.category}:</strong> {(sg.items || []).join(', ')}
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2>Education &amp; Certifications</h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ fontSize: '0.88rem', marginBottom: 8 }}>
              <strong>{edu.degree}</strong> — {edu.institution} ({edu.period})
            </div>
          ))}
          <ul style={{ paddingLeft: 18, fontSize: '0.85rem', color: '#374151' }}>
            {certifications.map((cert) => (
              <li key={cert.id}>{cert.title}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
