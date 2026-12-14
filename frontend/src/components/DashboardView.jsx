import React, { useState } from 'react';
import {
  Inbox,
  UserCog,
  FolderPlus,
  Briefcase,
  Trash2,
  Save,
  Plus
} from 'lucide-react';
import { api } from '../api';

export default function DashboardView({
  portfolio,
  inquiries,
  onPortfolioChanged,
  onInquiriesChanged
}) {
  const [tab, setTab] = useState('inquiries');
  const [notice, setNotice] = useState(null);

  const [profileForm, setProfileForm] = useState({
    ...portfolio.profile,
    summaryText: (portfolio.profile.summaryParagraphs || []).join('\n\n')
  });

  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'Industrial Engineering',
    impact: '',
    challenge: '',
    summary: '',
    outcome: '',
    tagsText: '',
    featured: true
  });

  const [expForm, setExpForm] = useState({
    role: '',
    company: '',
    location: '',
    period: '',
    duration: '',
    category: 'Engineering Leadership',
    summary: '',
    highlightsText: ''
  });

  function showNotice(type, text) {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    try {
      const summaryParagraphs = profileForm.summaryText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      await api.updateProfile({
        fullName: profileForm.fullName,
        headline: profileForm.headline,
        subHeadline: profileForm.subHeadline,
        location: profileForm.location,
        phone: profileForm.phone,
        email: profileForm.email,
        linkedin: profileForm.linkedin,
        availability: profileForm.availability,
        summaryParagraphs
      });
      await onPortfolioChanged();
      showNotice('success', 'Profile updated successfully.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleAddProject(e) {
    e.preventDefault();
    try {
      const tags = projectForm.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      await api.createProject({
        title: projectForm.title,
        category: projectForm.category,
        impact: projectForm.impact,
        challenge: projectForm.challenge,
        summary: projectForm.summary,
        outcome: projectForm.outcome,
        tags,
        featured: projectForm.featured
      });
      setProjectForm({
        title: '',
        category: 'Industrial Engineering',
        impact: '',
        challenge: '',
        summary: '',
        outcome: '',
        tagsText: '',
        featured: true
      });
      await onPortfolioChanged();
      showNotice('success', 'Project added to portfolio.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleDeleteProject(id) {
    try {
      await api.deleteProject(id);
      await onPortfolioChanged();
      showNotice('success', 'Project removed.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleAddExperience(e) {
    e.preventDefault();
    try {
      const highlights = expForm.highlightsText
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean);

      await api.createExperience({
        role: expForm.role,
        company: expForm.company,
        location: expForm.location,
        period: expForm.period,
        duration: expForm.duration,
        category: expForm.category,
        summary: expForm.summary,
        highlights
      });
      setExpForm({
        role: '',
        company: '',
        location: '',
        period: '',
        duration: '',
        category: 'Engineering Leadership',
        summary: '',
        highlightsText: ''
      });
      await onPortfolioChanged();
      showNotice('success', 'Experience entry added.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleDeleteExperience(id) {
    try {
      await api.deleteExperience(id);
      await onPortfolioChanged();
      showNotice('success', 'Experience entry removed.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleInquiryStatus(id, status) {
    try {
      await api.updateInquiryStatus(id, status);
      await onInquiriesChanged();
      showNotice('success', `Inquiry marked as ${status}.`);
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  async function handleDeleteInquiry(id) {
    try {
      await api.deleteInquiry(id);
      await onInquiriesChanged();
      showNotice('success', 'Inquiry deleted.');
    } catch (err) {
      showNotice('error', err.message);
    }
  }

  return (
    <div className="band-dark">
      <div className="container dashboard-wrap">
        <div className="section-header" style={{ marginBottom: 22 }}>
          <div>
            <div className="eyebrow">Portfolio Workspace</div>
            <h1 className="section-title">Content &amp; Inquiry Manager</h1>
            <p className="section-subtitle">
              Manage profile details, case-study projects, career timeline, and incoming contact
              messages stored in the SQLite database.
            </p>
          </div>
        </div>

        {notice && (
          <div
            className={`alert ${notice.type === 'success' ? 'alert-success' : 'alert-error'}`}
            style={{ marginBottom: 18 }}
          >
            {notice.text}
          </div>
        )}

        <div className="dashboard-tabs">
          <button
            type="button"
            className={`filter-pill ${tab === 'inquiries' ? 'active' : ''}`}
            onClick={() => setTab('inquiries')}
          >
            <Inbox size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Inquiries ({inquiries.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${tab === 'profile' ? 'active' : ''}`}
            onClick={() => setTab('profile')}
          >
            <UserCog size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Edit Profile
          </button>
          <button
            type="button"
            className={`filter-pill ${tab === 'projects' ? 'active' : ''}`}
            onClick={() => setTab('projects')}
          >
            <FolderPlus size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Projects ({portfolio.projects.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${tab === 'experiences' ? 'active' : ''}`}
            onClick={() => setTab('experiences')}
          >
            <Briefcase size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Experience ({portfolio.experiences.length})
          </button>
        </div>

        {tab === 'inquiries' && (
          <div className="dash-card">
            <h2 style={{ fontSize: '1.15rem', marginBottom: 14 }}>Submitted Contact Inquiries</h2>
            {inquiries.length === 0 ? (
              <p style={{ color: 'var(--dark-subtext)' }}>
                No inquiries submitted yet. Messages sent through the Contact form appear here.
              </p>
            ) : (
              <div className="list-stack">
                {inquiries.map((inq) => (
                  <div className="item-box" key={inq.id}>
                    <div className="item-box-head">
                      <div>
                        <strong>{inq.subject}</strong>
                        <div style={{ fontSize: '0.85rem', color: 'var(--emerald-400)' }}>
                          {inq.name} • {inq.email} {inq.company ? `• ${inq.company}` : ''}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--dark-muted)' }}>
                          Received: {inq.createdAt}
                        </div>
                      </div>
                      <div className="item-actions">
                        <span className={`badge ${inq.status === 'new' ? 'badge-emerald' : 'badge-slate'}`}>
                          {inq.status}
                        </span>
                        {inq.status !== 'reviewed' && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleInquiryStatus(inq.id, 'reviewed')}
                          >
                            Mark Reviewed
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteInquiry(inq.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p style={{ color: 'var(--dark-subtext)', fontSize: '0.92rem' }}>{inq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'profile' && (
          <div className="dash-card">
            <h2 style={{ fontSize: '1.15rem', marginBottom: 16 }}>Update Profile Information</h2>
            <form className="form-grid" onSubmit={handleSaveProfile}>
              <div className="form-row-2">
                <div className="field">
                  <label>Full Name</label>
                  <input
                    className="input"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Availability Banner</label>
                  <input
                    className="input"
                    value={profileForm.availability}
                    onChange={(e) => setProfileForm({ ...profileForm, availability: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <label>Primary Headline</label>
                <input
                  className="input"
                  value={profileForm.headline}
                  onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                />
              </div>

              <div className="field">
                <label>Sub-Headline</label>
                <input
                  className="input"
                  value={profileForm.subHeadline}
                  onChange={(e) => setProfileForm({ ...profileForm, subHeadline: e.target.value })}
                />
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label>Phone</label>
                  <input
                    className="input"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input
                    className="input"
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label>Location</label>
                  <input
                    className="input"
                    value={profileForm.location}
                    onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>LinkedIn URL</label>
                  <input
                    className="input"
                    value={profileForm.linkedin}
                    onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <label>Executive Summary (separate paragraphs with a blank line)</label>
                <textarea
                  className="textarea"
                  style={{ minHeight: 170 }}
                  value={profileForm.summaryText}
                  onChange={(e) => setProfileForm({ ...profileForm, summaryText: e.target.value })}
                />
              </div>

              <div>
                <button type="submit" className="btn btn-primary">
                  <Save size={15} />
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        )}

        {tab === 'projects' && (
          <div className="dash-split">
            <div className="dash-card">
              <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Add New Case Study</h2>
              <form className="form-grid" onSubmit={handleAddProject}>
                <div className="field">
                  <label>Project Title *</label>
                  <input
                    className="input"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    placeholder="e.g. Boiler Condensate Recovery Upgrade"
                  />
                </div>
                <div className="field">
                  <label>Category</label>
                  <select
                    className="select"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                  >
                    <option value="Industrial Engineering">Industrial Engineering</option>
                    <option value="AI & Automation">AI &amp; Automation</option>
                  </select>
                </div>
                <div className="field">
                  <label>Headline Impact</label>
                  <input
                    className="input"
                    value={projectForm.impact}
                    onChange={(e) => setProjectForm({ ...projectForm, impact: e.target.value })}
                    placeholder="e.g. 12% water & thermal energy savings"
                  />
                </div>
                <div className="field">
                  <label>The Challenge</label>
                  <textarea
                    className="textarea"
                    style={{ minHeight: 78 }}
                    value={projectForm.challenge}
                    onChange={(e) => setProjectForm({ ...projectForm, challenge: e.target.value })}
                    placeholder="What problem needed solving?"
                  />
                </div>
                <div className="field">
                  <label>What Was Built / Led *</label>
                  <textarea
                    className="textarea"
                    style={{ minHeight: 84 }}
                    required
                    value={projectForm.summary}
                    onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Business Outcome</label>
                  <textarea
                    className="textarea"
                    style={{ minHeight: 74 }}
                    value={projectForm.outcome}
                    onChange={(e) => setProjectForm({ ...projectForm, outcome: e.target.value })}
                    placeholder="Measurable operational result"
                  />
                </div>
                <div className="field">
                  <label>Tags (comma-separated)</label>
                  <input
                    className="input"
                    value={projectForm.tagsText}
                    onChange={(e) => setProjectForm({ ...projectForm, tagsText: e.target.value })}
                    placeholder="AutoCAD, MEP, Cost Reduction"
                  />
                </div>
                <div>
                  <button type="submit" className="btn btn-primary">
                    <Plus size={15} />
                    Add Project
                  </button>
                </div>
              </form>
            </div>

            <div className="dash-card">
              <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Existing Projects</h2>
              <div className="list-stack">
                {portfolio.projects.map((p) => (
                  <div className="item-box" key={p.id}>
                    <div className="item-box-head">
                      <div>
                        <strong>{p.title}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--emerald-400)' }}>
                          {p.category} {p.impact ? `• ${p.impact}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteProject(p.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--dark-subtext)' }}>{p.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'experiences' && (
          <div className="dash-split">
            <div className="dash-card">
              <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Add Experience Entry</h2>
              <form className="form-grid" onSubmit={handleAddExperience}>
                <div className="field">
                  <label>Role Title *</label>
                  <input
                    className="input"
                    required
                    value={expForm.role}
                    onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Company *</label>
                  <input
                    className="input"
                    required
                    value={expForm.company}
                    onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                  />
                </div>
                <div className="form-row-2">
                  <div className="field">
                    <label>Period *</label>
                    <input
                      className="input"
                      required
                      value={expForm.period}
                      onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                      placeholder="Apr 2026 – Present"
                    />
                  </div>
                  <div className="field">
                    <label>Location</label>
                    <input
                      className="input"
                      value={expForm.location}
                      onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                    />
                  </div>
                </div>
                <div className="field">
                  <label>Role Summary</label>
                  <input
                    className="input"
                    value={expForm.summary}
                    onChange={(e) => setExpForm({ ...expForm, summary: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Key Highlights (one per line)</label>
                  <textarea
                    className="textarea"
                    value={expForm.highlightsText}
                    onChange={(e) => setExpForm({ ...expForm, highlightsText: e.target.value })}
                  />
                </div>
                <div>
                  <button type="submit" className="btn btn-primary">
                    <Plus size={15} />
                    Add Experience
                  </button>
                </div>
              </form>
            </div>

            <div className="dash-card">
              <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Career Timeline Entries</h2>
              <div className="list-stack">
                {portfolio.experiences.map((exp) => (
                  <div className="item-box" key={exp.id}>
                    <div className="item-box-head">
                      <div>
                        <strong>{exp.role}</strong>
                        <div style={{ fontSize: '0.84rem', color: 'var(--emerald-400)' }}>
                          {exp.company} • {exp.period}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteExperience(exp.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--dark-subtext)' }}>{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
