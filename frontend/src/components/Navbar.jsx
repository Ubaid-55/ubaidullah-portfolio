import React from 'react';
import { FileText, LayoutDashboard, ArrowLeft } from 'lucide-react';

export default function Navbar({
  view,
  onChangeView,
  onOpenResume,
  inquiryCount = 0
}) {
  return (
    <header className="navbar no-print">
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            if (view !== 'portfolio') {
              e.preventDefault();
              onChangeView('portfolio');
            }
          }}
        >
          <span className="brand-mark">
            <img
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt="Ubaidullah Ghousudeen"
              className="brand-avatar"
            />
          </span>
          <span>
            Ubaidullah Ghousudeen
            <span className="brand-subtitle">Plant Operations &amp; Engineering Leader</span>
          </span>
        </a>

        {view === 'portfolio' ? (
          <nav className="nav-links" aria-label="Primary navigation">
            <a className="nav-link" href="#overview">How I Help</a>
            <a className="nav-link" href="#projects">Case Studies</a>
            <a className="nav-link" href="#experience">Experience</a>
            <a className="nav-link" href="#skills">Skills &amp; Audits</a>
            <a className="nav-link" href="#contact">Contact</a>
          </nav>
        ) : (
          <div className="nav-links">
            <span className="badge badge-emerald">Open Management Console</span>
          </div>
        )}

        <div className="nav-actions">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenResume}>
            <FileText size={15} />
            Clean Resume
          </button>

          {view === 'portfolio' ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onChangeView('dashboard')}
              title="Manage portfolio content and view inquiries"
            >
              <LayoutDashboard size={15} />
              Manage {inquiryCount > 0 ? `(${inquiryCount})` : ''}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onChangeView('portfolio')}
            >
              <ArrowLeft size={15} />
              Back to Portfolio
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
