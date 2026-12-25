import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  ShieldCheck,
  Search,
  Cpu,
  Database,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Layers,
  BarChart2,
} from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="cyber-badge">
              <Zap size={14} />
              <span>Next-Gen Machine Learning Threat Intelligence</span>
            </div>

            <h1 className="hero-title">
              Detect Phishing Websites with{' '}
              <span className="hero-gradient-text">Machine Learning</span>
            </h1>

            <p className="hero-description">
              PhishGuard protects users from malicious URLs and credential theft using advanced
              machine learning classification. Built with a robust MERN stack architecture
              and an external Python ML inference microservice.
            </p>

            <div className="hero-cta-group">
              <Link to="/detect" className="btn btn-primary btn-lg">
                <Search size={18} />
                <span>Check Website URL</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn btn-secondary btn-lg">
                <Layers size={18} />
                <span>View ML Architecture</span>
              </Link>
            </div>

            {/* Quick feature pills */}
            <div className="feature-pills">
              <div className="pill-item">
                <CheckCircle2 size={16} className="text-safe" />
                <span>Zero Fake Predictions</span>
              </div>
              <div className="pill-item">
                <CheckCircle2 size={16} className="text-cyan" />
                <span>Modular Python ML API</span>
              </div>
              <div className="pill-item">
                <CheckCircle2 size={16} className="text-safe" />
                <span>MERN Full-Stack Logging</span>
              </div>
            </div>
          </div>

          {/* Interactive Mock Preview Box */}
          <div className="hero-visual">
            <div className="scanner-mock-card">
              <div className="mock-card-header">
                <div className="mock-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <span className="mock-title">PhishGuard Engine v1.0</span>
                <span className="mock-status">ONLINE</span>
              </div>

              <div className="mock-card-body">
                <div className="mock-search-bar">
                  <span className="mock-protocol">https://</span>
                  <span className="mock-url">secure-bank-login-update.xyz/verify</span>
                  <span className="mock-badge threat">PHISHING</span>
                </div>

                <div className="mock-analysis-grid">
                  <div className="mock-metric">
                    <span className="mock-metric-label">Model Confidence</span>
                    <span className="mock-metric-val threat-text">96.8%</span>
                  </div>
                  <div className="mock-metric">
                    <span className="mock-metric-label">Assessed Risk</span>
                    <span className="mock-metric-val threat-text">HIGH RISK</span>
                  </div>
                  <div className="mock-metric">
                    <span className="mock-metric-label">ML Integration</span>
                    <span className="mock-metric-val cyan-text">REST Service</span>
                  </div>
                </div>

                <div className="mock-terminal">
                  <div className="terminal-line"><span className="term-cyan">[ML Engine]</span> Receiving URL token sequence...</div>
                  <div className="terminal-line"><span className="term-yellow">[Heuristics]</span> Suspicious sub-domains & token entropy</div>
                  <div className="terminal-line"><span className="term-red">[Verdict]</span> Malicious phishing threat identified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Threat Overview Section */}
      <section className="threat-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="cyber-badge warning">
              <AlertTriangle size={14} />
              Threat Landscape
            </span>
            <h2 className="section-title">The Rising Threat of Phishing Attacks</h2>
            <p className="section-subtitle">
              Phishing attacks remain the leading entry vector for ransomware, data theft,
              and account takeovers worldwide.
            </p>
          </div>

          <div className="threat-cards-grid">
            <div className="threat-card">
              <div className="threat-icon-box danger">
                <ShieldAlert size={28} />
              </div>
              <h3 className="threat-card-title">Credential Harvesting</h3>
              <p className="threat-card-desc">
                Attackers clone trusted banking, university, or social login portals to deceive users into submitting usernames and passwords.
              </p>
            </div>

            <div className="threat-card">
              <div className="threat-icon-box warning">
                <AlertTriangle size={28} />
              </div>
              <h3 className="threat-card-title">Lookalike Domains (Typosquatting)</h3>
              <p className="threat-card-desc">
                Using deceptive characters (e.g. <code>paypa1.com</code> or <code>goog1e.com</code>) to mimic reputable enterprises.
              </p>
            </div>

            <div className="threat-card">
              <div className="threat-icon-box cyan">
                <Cpu size={28} />
              </div>
              <h3 className="threat-card-title">Why Machine Learning?</h3>
              <p className="threat-card-desc">
                Static blacklists fail against zero-day URLs generated on the fly. ML models inspect lexical features and patterns to detect brand-new scams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="cyber-badge">Core Capabilities</span>
            <h2 className="section-title">Built for Real-World Cybersecurity Defense</h2>
          </div>

          <div className="features-grid">
            <div className="feature-item glass-card">
              <div className="feature-icon-wrapper">
                <Search size={24} className="text-cyan" />
              </div>
              <h3>Instant URL Risk Assessment</h3>
              <p>
                Enter any website URL to receive real-time classification as Legitimate or Phishing, complete with probabilistic confidence metrics.
              </p>
            </div>

            <div className="feature-item glass-card">
              <div className="feature-icon-wrapper">
                <Cpu size={24} className="text-cyan" />
              </div>
              <h3>Modular ML Architecture</h3>
              <p>
                Clean microservice interface connecting the Express backend to an external Python ML API running scikit-learn, XGBoost, or deep learning models.
              </p>
            </div>

            <div className="feature-item glass-card">
              <div className="feature-icon-wrapper">
                <Database size={24} className="text-cyan" />
              </div>
              <h3>Scan History & Auditing</h3>
              <p>
                Every user scan is stored in MongoDB with full timestamping, search filters, and single-click history management.
              </p>
            </div>

            <div className="feature-item glass-card">
              <div className="feature-icon-wrapper">
                <BarChart2 size={24} className="text-cyan" />
              </div>
              <h3>Interactive Security Dashboard</h3>
              <p>
                Track aggregated detection rates, legitimate vs phishing distributions, and threat trends through an intuitive analytics interface.
              </p>
            </div>

            <div className="feature-item glass-card">
              <div className="feature-icon-wrapper">
                <Lock size={24} className="text-cyan" />
              </div>
              <h3>JWT Enterprise Authentication</h3>
              <p>
                Secure password hashing using bcryptjs, JWT token-based session handling, and protected API endpoints.
              </p>
            </div>

            <div className="feature-item glass-card">
              <div className="feature-icon-wrapper">
                <ShieldCheck size={24} className="text-cyan" />
              </div>
              <h3>Robust Error Handling</h3>
              <p>
                Detailed HTTP status handling including 503 Service Unavailable with friendly troubleshooting tips if the Python ML service is offline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="cyber-badge">Pipeline Workflow</span>
            <h2 className="section-title">How PhishGuard Classifies URLs</h2>
            <p className="section-subtitle">
              From URL input to model inference and MongoDB logging in milliseconds.
            </p>
          </div>

          <div className="pipeline-steps">
            <div className="pipeline-step">
              <div className="step-number">01</div>
              <div className="step-title">URL Input & Validation</div>
              <p className="step-desc">
                User enters target address on React UI. Validated and normalized by the Express backend.
              </p>
            </div>

            <div className="pipeline-arrow"><ArrowRight size={20} /></div>

            <div className="pipeline-step">
              <div className="step-number">02</div>
              <div className="step-title">ML Service Bridge</div>
              <p className="step-desc">
                Backend forwards the clean URL payload to the external Python ML service over HTTP REST.
              </p>
            </div>

            <div className="pipeline-arrow"><ArrowRight size={20} /></div>

            <div className="pipeline-step">
              <div className="step-number">03</div>
              <div className="step-title">Model Inference</div>
              <p className="step-desc">
                Python extracts lexical features and passes them to the trained ML model for probability scoring.
              </p>
            </div>

            <div className="pipeline-arrow"><ArrowRight size={20} /></div>

            <div className="pipeline-step">
              <div className="step-number">04</div>
              <div className="step-title">Persistence & Display</div>
              <p className="step-desc">
                Result is saved in MongoDB under the user's account and visualized on the modern frontend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner-card">
            <h2>Ready to Test a Suspicious URL?</h2>
            <p>
              Experience the machine learning detection engine in action. Scan any link right now.
            </p>
            <div className="cta-buttons">
              <Link to="/detect" className="btn btn-primary btn-lg">
                <Search size={18} />
                Start Free URL Scan
              </Link>
              <Link to="/about" className="btn btn-secondary btn-lg">
                Learn About ML Model Integration
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hero-section {
          padding: 3.5rem 0 4.5rem;
          position: relative;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3.5rem;
          align-items: center;
        }
        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .hero-title {
          font-size: 3.2rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
        }
        .hero-gradient-text {
          background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-description {
          font-size: 1.12rem;
          color: var(--text-secondary);
          line-height: 1.65;
          max-width: 560px;
        }
        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }
        .btn-lg {
          padding: 0.95rem 1.75rem;
          font-size: 1.05rem;
        }
        .feature-pills {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-top: 0.75rem;
          flex-wrap: wrap;
        }
        .pill-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.88rem;
          color: var(--text-secondary);
        }
        /* Hero Mock Preview Card */
        .hero-visual {
          position: relative;
        }
        .scanner-mock-card {
          background: rgba(13, 19, 34, 0.9);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          padding: 1.75rem;
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.7), var(--shadow-cyan);
          position: relative;
        }
        .mock-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 1.25rem;
        }
        .mock-dots {
          display: flex;
          gap: 6px;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .dot-red { background: #ef4444; }
        .dot-yellow { background: #f59e0b; }
        .dot-green { background: #10b981; }
        .mock-title {
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }
        .mock-status {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-full);
          background: var(--status-safe-bg);
          color: var(--status-safe);
          border: 1px solid var(--status-safe-border);
        }
        .mock-search-bar {
          background: rgba(8, 12, 22, 0.9);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 0.85rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          margin-bottom: 1.25rem;
        }
        .mock-protocol { color: var(--text-muted); }
        .mock-url { color: var(--text-primary); flex: 1; word-break: break-all; }
        .mock-badge.threat {
          background: var(--status-danger-bg);
          color: var(--status-danger);
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-sm);
          font-size: 0.72rem;
          font-weight: 700;
        }
        .mock-analysis-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }
        .mock-metric {
          background: rgba(15, 23, 42, 0.7);
          padding: 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .mock-metric-label { font-size: 0.7rem; color: var(--text-muted); }
        .mock-metric-val { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700; }
        .threat-text { color: var(--status-danger); }
        .cyan-text { color: var(--accent-cyan); }
        .mock-terminal {
          background: rgba(5, 8, 16, 0.9);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1rem;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          line-height: 1.6;
        }
        .term-cyan { color: var(--accent-cyan); }
        .term-yellow { color: var(--status-warning); }
        .term-red { color: var(--status-danger); }

        /* Threat Section */
        .threat-section {
          padding: 5rem 0;
          background: rgba(9, 14, 26, 0.5);
        }
        .section-header {
          margin-bottom: 3rem;
        }
        .section-header.text-center {
          text-align: center;
        }
        .section-title {
          font-size: 2.2rem;
          margin: 0.85rem 0 0.5rem;
        }
        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1.05rem;
          max-width: 640px;
          margin: 0 auto;
        }
        .threat-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.75rem;
        }
        .threat-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 2rem;
        }
        .threat-icon-box {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }
        .threat-icon-box.danger {
          background: var(--status-danger-bg);
          color: var(--status-danger);
          border: 1px solid var(--status-danger-border);
        }
        .threat-icon-box.warning {
          background: var(--status-warning-bg);
          color: var(--status-warning);
          border: 1px solid var(--status-warning-border);
        }
        .threat-icon-box.cyan {
          background: rgba(6, 182, 212, 0.15);
          color: var(--accent-cyan);
          border: 1px solid rgba(6, 182, 212, 0.3);
        }
        .threat-card-title {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }
        .threat-card-desc {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Features Section */
        .features-section {
          padding: 5rem 0;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.75rem;
        }
        .feature-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }
        .feature-item h3 {
          font-size: 1.2rem;
          margin-bottom: 0.6rem;
        }
        .feature-item p {
          color: var(--text-secondary);
          font-size: 0.92rem;
          line-height: 1.6;
        }

        /* How it works pipeline */
        .how-it-works-section {
          padding: 5rem 0;
          background: rgba(9, 14, 26, 0.6);
        }
        .pipeline-steps {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-top: 3.5rem;
          flex-wrap: wrap;
        }
        .pipeline-step {
          flex: 1;
          min-width: 220px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.75rem 1.5rem;
          position: relative;
        }
        .step-number {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--accent-cyan);
          opacity: 0.9;
          margin-bottom: 0.5rem;
        }
        .step-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }
        .step-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .pipeline-arrow {
          color: var(--accent-cyan);
          opacity: 0.6;
        }

        /* CTA Banner */
        .cta-banner-section {
          padding: 4rem 0;
        }
        .cta-banner-card {
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%), var(--bg-secondary);
          border: 1px solid var(--border-hover);
          border-radius: var(--radius-xl);
          padding: 3.5rem 2.5rem;
          text-align: center;
          box-shadow: var(--shadow-cyan);
        }
        .cta-banner-card h2 {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }
        .cta-banner-card p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto 2rem;
        }
        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        @media (max-width: 960px) {
          .hero-container {
            grid-template-columns: 1fr;
          }
          .hero-title {
            font-size: 2.5rem;
          }
          .pipeline-arrow {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
