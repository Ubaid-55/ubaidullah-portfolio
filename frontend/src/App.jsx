import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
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
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center', color: 'var(--dark-subtext)' }}>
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
  const valuePillars = portfolio.valuePillars || [];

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

          <section id="overview" className="section band-light">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="eyebrow">
                    <Compass size={14} />
                    Plain-English Overview
                  </div>
                  <h2 className="section-title">
                    How I Help Factories Run Safer, Leaner, and Smarter
                  </h2>
                  <p className="section-subtitle">
                    A clear summary of my engineering background, everyday impact on the plant floor,
                    and how digital automation supports modern operations.
                  </p>
                </div>
              </div>

              <div className="overview-story">
                {(portfolio.profile.summaryParagraphs || []).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {valuePillars.length > 0 && (
                <div className="value-grid">
                  {valuePillars.map((pillar) => (
                    <article className="value-card" key={pillar.id}>
                      <span className="value-step">{pillar.step}</span>
                      <h3>{pillar.title}</h3>
                      <p className="value-summary">{pillar.plainSummary}</p>
                      <ul className="value-points">
                        {(pillar.points || []).map((pt, i) => (
                          <li key={i}>
                            <CheckCircle2 size={15} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              )}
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
            &copy; {new Date().getFullYear()} {portfolio.profile.fullName}. Built for clarity &amp; real-world impact.
          </span>
          <span>
            {portfolio.profile.location} • {portfolio.profile.phone} • {portfolio.profile.email}
          </span>
        </div>
      </footer>

      {showResume && (
        <ResumeModal portfolio={portfolio} onClose={() => setShowResume(false)} />
      )}
    </div>
  );
}
