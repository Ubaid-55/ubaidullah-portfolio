import React, { useCallback, useEffect, useState } from 'react';
import { FileCheck2 } from 'lucide-react';
import { api } from './api';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import DashboardView from './components/DashboardView';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [portfolio, setPortfolio] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState('portfolio');
  const [showResume, setShowResume] = useState(false);

  const loadPortfolio = useCallback(async () => {
    const data = await api.getPortfolio();
    setPortfolio(data);
  }, []);

  const loadInquiries = useCallback(async () => {
    const data = await api.getInquiries();
    setInquiries(data.inquiries || []);
  }, []);

  useEffect(() => {
    async function init() {
      try {
        await Promise.all([loadPortfolio(), loadInquiries()]);
      } catch (err) {
        setError(err.message || 'Failed to load portfolio data.');
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [loadPortfolio, loadInquiries]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
        Loading portfolio...
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="container" style={{ padding: '80px 24px' }}>
        <div className="alert alert-error">
          Unable to connect to the portfolio backend API: {error}
        </div>
      </div>
    );
  }

  const newInquiryCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div>
      <Navbar
        view={view}
        onChangeView={setView}
        onOpenResume={() => setShowResume(true)}
        inquiryCount={newInquiryCount}
      />

      {view === 'portfolio' ? (
        <main>
          <HeroSection
            profile={portfolio.profile}
            metrics={portfolio.metrics}
            onOpenResume={() => setShowResume(true)}
          />

          <section id="overview" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="eyebrow">
                    <FileCheck2 size={14} />
                    Executive Overview
                  </div>
                  <h2 className="section-title">
                    Industrial Rigor Meets Modern Operational Intelligence
                  </h2>
                </div>
              </div>

              <div className="summary-box">
                {(portfolio.profile.summaryParagraphs || []).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </section>

          <ProjectsSection projects={portfolio.projects} />
          <ExperienceSection experiences={portfolio.experiences} />
          <SkillsSection
            skillGroups={portfolio.skillGroups}
            certifications={portfolio.certifications}
            education={portfolio.education}
          />
          <ContactSection
            profile={portfolio.profile}
            onInquirySubmitted={() => loadInquiries()}
          />
        </main>
      ) : (
        <DashboardView
          portfolio={portfolio}
          inquiries={inquiries}
          onPortfolioChanged={loadPortfolio}
          onInquiriesChanged={loadInquiries}
        />
      )}

      <footer className="footer no-print">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {portfolio.profile.fullName}. All rights reserved.
          </span>
          <span>
            {portfolio.profile.location} • {portfolio.profile.email}
          </span>
        </div>
      </footer>

      {showResume && (
        <ResumeModal portfolio={portfolio} onClose={() => setShowResume(false)} />
      )}
    </div>
  );
}
