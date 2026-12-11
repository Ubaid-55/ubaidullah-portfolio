import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Factory,
  Wrench,
  ShieldCheck,
  Bot,
  Send
} from 'lucide-react';

export default function HeroSection({ profile, metrics, onOpenResume }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="status-pill">
              <span className="status-dot" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="hero-title">{profile.fullName}</h1>
            <p className="hero-role">{profile.headline}</p>
            <p className="hero-sub">{profile.subHeadline}</p>

            <div className="hero-cta-row">
              <a href="#contact" className="btn btn-primary">
                <Send size={16} />
                Get in Touch
              </a>
              <a href="#projects" className="btn btn-secondary">
                Explore Engineering Work
              </a>
              <button type="button" className="btn btn-ghost" onClick={onOpenResume}>
                Printable CV
              </button>
            </div>

            <div className="hero-meta-strip">
              <span className="meta-item">
                <MapPin size={15} />
                {profile.location}
              </span>
              <a className="meta-item" href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
                <Phone size={15} />
                {profile.phone}
              </a>
              <a className="meta-item" href={`mailto:${profile.email}`}>
                <Mail size={15} />
                {profile.email}
              </a>
              <a
                className="meta-item"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} />
                LinkedIn Profile
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Executive Profile and Core Pillars">
            <div className="hero-profile-banner">
              <div className="hero-portrait-wrap">
                <img
                  src={`${import.meta.env.BASE_URL}profile.jpg`}
                  alt={profile.fullName}
                  className="hero-portrait"
                />
              </div>
              <div className="hero-profile-info">
                <h3>{profile.fullName}</h3>
                <div className="hero-profile-degree">B.E. Electrical &amp; Electronics</div>
                <div className="hero-profile-badges">
                  <span className="badge badge-emerald">11+ Yrs Exp</span>
                  <span className="badge badge-slate">ISO &amp; LWG Auditor</span>
                </div>
              </div>
            </div>

            <div className="hero-card-title">Core Operational Pillars</div>
            <div className="pillar-list">
              <div className="pillar-item">
                <div className="pillar-icon"><Factory size={18} /></div>
                <div>
                  <h4>Greenfield &amp; ETP/ZLD Execution</h4>
                  <p>AutoCAD master layouts, Civil &amp; MEP coordination, machinery erection, and zero-liquid-discharge commissioning.</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon"><Wrench size={18} /></div>
                <div>
                  <h4>Maintenance &amp; Procure-to-Pay</h4>
                  <p>Preventive maintenance, vendor sourcing, spares inventory discipline, and measurable utility energy savings.</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon"><ShieldCheck size={18} /></div>
                <div>
                  <h4>ISO &amp; LWG Audit Leadership</h4>
                  <p>Lead Internal Auditor across ISO 9001, 14001, 45001, SA 8000, and Leather Working Group standards.</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon"><Bot size={18} /></div>
                <div>
                  <h4>Supporting AI &amp; Automation Edge</h4>
                  <p>n8n workflows, RAG agents, invoice extraction, and Power BI dashboards for digital operational speed.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="metrics-grid">
          {metrics.map((metric) => (
            <div className="metric-card" key={metric.id}>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
              <p className="metric-detail">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
