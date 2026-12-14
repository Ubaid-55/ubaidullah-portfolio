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
  Send,
  ArrowDownRight
} from 'lucide-react';

export default function HeroSection({ profile, metrics, onOpenResume }) {
  return (
    <section id="top" className="hero band-dark">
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
                Discuss an Opportunity
              </a>
              <a href="#projects" className="btn btn-secondary">
                <ArrowDownRight size={16} />
                View Real Case Studies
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
                <div className="hero-profile-degree">B.E. Electrical &amp; Electronics Engineering</div>
                <div className="hero-profile-badges">
                  <span className="badge badge-emerald">11+ Yrs Exp</span>
                  <span className="badge badge-slate">ISO &amp; LWG Auditor</span>
                </div>
              </div>
            </div>

            <div className="hero-card-title">At a Glance — What I Deliver</div>
            <div className="pillar-list">
              <div className="pillar-item">
                <div className="pillar-icon"><Factory size={17} /></div>
                <div>
                  <h4>New Factory Construction &amp; Water Recycling</h4>
                  <p>AutoCAD floor layouts, Civil &amp; MEP utilities, machine commissioning, and ETP/ZLD treatment plants.</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon"><Wrench size={17} /></div>
                <div>
                  <h4>Maintenance &amp; Cost-Controlled Purchasing</h4>
                  <p>Preventive maintenance programs, vendor negotiation, spare-parts control, and utility energy savings.</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon"><ShieldCheck size={17} /></div>
                <div>
                  <h4>International Audit Readiness</h4>
                  <p>Lead Internal Auditor for Quality (ISO 9001), Environment (14001), Safety (45001), SA 8000 &amp; LWG.</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon"><Bot size={17} /></div>
                <div>
                  <h4>Practical AI &amp; Digital Automation</h4>
                  <p>Automated vendor invoice reading, WhatsApp sales assistants, n8n workflows, and Power BI reporting.</p>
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
