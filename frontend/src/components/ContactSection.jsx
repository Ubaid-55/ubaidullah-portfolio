import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { api } from '../api';

const BEST_FIT_ROLES = [
  'Plant & Factory Operations',
  'Project & Maintenance Lead',
  'Industrial Procurement Manager',
  'ETP / ZLD & Utility Engineering',
  'AI Workflow Automation'
];

export default function ContactSection({ profile, onInquirySubmitted }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api.submitInquiry(form);
      setFeedback({
        type: 'success',
        text: 'Thank you! Your message has been received and saved for review.'
      });
      setForm({ name: '', email: '', company: '', subject: '', message: '' });
      if (onInquirySubmitted) onInquirySubmitted(res.inquiry);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section band-light">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">
              <Mail size={14} />
              Connect &amp; Inquiries
            </div>
            <h2 className="section-title">Let’s Talk About Your Facility or Team</h2>
            <p className="section-subtitle">
              Whether you are hiring for plant leadership, planning a factory expansion, or looking
              to cut energy, maintenance, and purchasing bottlenecks, reach out directly below.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3 style={{ color: '#ffffff', fontSize: '1.25rem' }}>Direct Contact</h3>
            <p style={{ color: 'var(--dark-subtext)', fontSize: '0.92rem', marginTop: 6 }}>
              Call, email, or connect on LinkedIn anytime—or use the form to send structured role or
              project details.
            </p>

            <div className="contact-links">
              <a className="contact-row" href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
                <span className="contact-icon"><Phone size={17} /></span>
                <div>
                  <div className="contact-label">Mobile</div>
                  <div className="contact-value">{profile.phone}</div>
                </div>
              </a>

              <a className="contact-row" href={`mailto:${profile.email}`}>
                <span className="contact-icon"><Mail size={17} /></span>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">{profile.email}</div>
                </div>
              </a>

              <div className="contact-row">
                <span className="contact-icon"><MapPin size={17} /></span>
                <div>
                  <div className="contact-label">Base Location</div>
                  <div className="contact-value">{profile.location}</div>
                </div>
              </div>

              <a
                className="contact-row"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon"><Linkedin size={17} /></span>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">linkedin.com/in/ubaidullah-ghousudeen-5a70b0134</div>
                </div>
              </a>
            </div>

            <div className="fit-box">
              <div className="fit-title">Best-Fit Opportunities</div>
              <div className="tag-row">
                {BEST_FIT_ROLES.map((role) => (
                  <span
                    key={role}
                    className="badge badge-emerald"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="form-card">
            <h3 style={{ marginBottom: 6, fontSize: '1.25rem' }}>Send a Message</h3>
            <p style={{ color: 'var(--light-subtext)', fontSize: '0.9rem', marginBottom: 18 }}>
              Share a few details about your role, plant challenge, or project scope.
            </p>
            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="inq-name">Your Name *</label>
                  <input
                    id="inq-name"
                    className="input"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Rajesh Kumar"
                  />
                </div>
                <div className="field">
                  <label htmlFor="inq-email">Email Address *</label>
                  <input
                    id="inq-email"
                    type="email"
                    className="input"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="inq-company">Company / Organization</label>
                  <input
                    id="inq-company"
                    className="input"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Optional"
                  />
                </div>
                <div className="field">
                  <label htmlFor="inq-subject">Subject *</label>
                  <input
                    id="inq-subject"
                    className="input"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Role / Project / Consultation"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="inq-message">Message *</label>
                <textarea
                  id="inq-message"
                  className="textarea"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about the opportunity, facility scope, or automation requirement..."
                />
              </div>

              {feedback && (
                <div className={`alert ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                  {feedback.type === 'success' && (
                    <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  )}
                  {feedback.text}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={15} />
                  {submitting ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
