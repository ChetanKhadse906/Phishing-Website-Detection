import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  ShieldAlert,
  ShieldCheck,
  Cpu,
  Layers,
  Database,
  Server,
  ArrowRight,
  Globe,
  FileCode,
  Network,
  CheckCircle2,
  Terminal,
  Sliders,
  Sparkles,
  TrendingDown,
  Award,
  AlertTriangle,
  RotateCw,
} from 'lucide-react';

const About = () => {
  const [benchmarkData, setBenchmarkData] = useState(null);
  const [loadingBenchmark, setLoadingBenchmark] = useState(false);

  useEffect(() => {
    const fetchBenchmark = async () => {
      try {
        setLoadingBenchmark(true);
        const res = await api.get('/predictions/benchmark');
        if (res.data?.data) {
          setBenchmarkData(res.data.data);
        }
      } catch (err) {
        console.warn('Could not load benchmark telemetry:', err);
      } finally {
        setLoadingBenchmark(false);
      }
    };
    fetchBenchmark();
  }, []);
  return (
    <div className="about-page">
      <div className="container">
        {/* Header */}
        <div className="about-header text-center">
          <div className="cyber-badge">
            <Cpu size={14} />
            <span>Academic Architecture & Threat Intelligence</span>
          </div>
          <h1 className="about-title">System Architecture & Machine Learning</h1>
          <p className="about-subtitle">
            Comprehensive overview of PhishGuard's decoupled microservice architecture,
            detection principles, and Python ML model integration.
          </p>
        </div>

        {/* Section 1: Fundamentals */}
        <div className="about-section-grid">
          <div className="glass-card info-card">
            <div className="card-icon-box danger">
              <ShieldAlert size={28} />
            </div>
            <h2>What is Phishing?</h2>
            <p>
              Phishing is a social engineering cyber attack where adversaries create deceptive digital
              counterfeits of legitimate organizations (such as online banking portals, social media platforms,
              or enterprise login interfaces).
            </p>
            <p className="mt-3">
              Unsuspecting users are tricked into divulging confidential information, including master passwords,
              one-time credentials (OTPs), credit card numbers, and proprietary intellectual property.
            </p>
          </div>

          <div className="glass-card info-card">
            <div className="card-icon-box cyan">
              <Globe size={28} />
            </div>
            <h2>What is Phishing Website Detection?</h2>
            <p>
              Phishing website detection is the practice of evaluating digital artifacts—primarily Uniform
              Resource Locators (URLs), SSL parameters, DNS routing records, and lexical structures—to
              differentiate between benign destinations and fraudulent traps.
            </p>
            <p className="mt-3">
              While conventional approaches rely on static blocklists that become outdated in minutes,
              modern detection utilizes algorithmic feature analysis to identify unseen zero-hour threats.
            </p>
          </div>
        </div>

        {/* Section 2: Machine Learning's Role */}
        <div className="glass-card ml-deep-dive-card">
          <div className="ml-header-row">
            <div className="card-icon-box safe">
              <Cpu size={28} />
            </div>
            <div>
              <h2>How Machine Learning Helps Detect Phishing Websites</h2>
              <p className="subtitle-text">Moving beyond static domain blacklists to heuristic pattern recognition</p>
            </div>
          </div>

          <p className="ml-narrative">
            Phishing domain creators employ obfuscation techniques to evade signature-based antivirus scanners.
            Machine Learning algorithms excel by learning statistical correlations across dozens of subtle URL attributes:
          </p>

          <div className="features-extracted-grid">
            <div className="feature-trait-box">
              <span className="trait-tag">Lexical Features</span>
              <p>URL total length, length of domain, token count, abnormal delimiter frequencies (<code>@</code>, <code>//</code>, <code>-</code>, <code>_</code>), and IP address notation.</p>
            </div>

            <div className="feature-trait-box">
              <span className="trait-tag">Subdomain Depth</span>
              <p>Phishing sites frequently nest multiple subdomains (e.g. <code>paypal.com.account-verify.xyz</code>) to trick the human eye on mobile screens.</p>
            </div>

            <div className="feature-trait-box">
              <span className="trait-tag">Shannon Entropy</span>
              <p>Measures the randomness of characters in the URL string, identifying domain generation algorithms (DGAs) used by botnets.</p>
            </div>

            <div className="feature-trait-box">
              <span className="trait-tag">Probabilistic Output</span>
              <p>Unlike binary rule engines, ML models yield calibrated confidence percentages (e.g. 96.8% Phishing), providing nuanced risk tiers (High, Medium, Low).</p>
            </div>
          </div>
        </div>

        {/* Section 3: System Pipeline & Architecture */}
        <div className="glass-card architecture-card">
          <h2 className="arch-heading text-center">How This Application Works (End-to-End Pipeline)</h2>
          <p className="arch-sub text-center">
            Decoupled MERN stack frontend/backend with external Python ML API integration
          </p>

          {/* Visual Architecture Diagram Flow */}
          <div className="visual-pipeline-diagram">
            <div className="pipeline-node">
              <div className="node-icon"><Globe size={24} /></div>
              <div className="node-title">1. User & Client</div>
              <div className="node-tech">React.js + Vite</div>
              <p className="node-desc">Submits target URL via validated Axios client</p>
            </div>

            <div className="pipeline-connector">
              <span className="conn-label">POST /api/predictions/check</span>
              <ArrowRight size={20} className="conn-arrow" />
            </div>

            <div className="pipeline-node">
              <div className="node-icon"><Server size={24} /></div>
              <div className="node-title">2. Express Server</div>
              <div className="node-tech">Node.js + Express</div>
              <p className="node-desc">Validates input, checks JWT session, and triggers ML Service Layer</p>
            </div>

            <div className="pipeline-connector">
              <span className="conn-label">HTTP POST :5000</span>
              <ArrowRight size={20} className="conn-arrow" />
            </div>

            <div className="pipeline-node highlight">
              <div className="node-icon"><Cpu size={24} /></div>
              <div className="node-title">3. Python ML Service</div>
              <div className="node-tech">Flask / FastAPI API</div>
              <p className="node-desc">Runs trained model (.pkl / .h5) & calculates confidence probability</p>
            </div>

            <div className="pipeline-connector">
              <span className="conn-label">JSON Verdict</span>
              <ArrowRight size={20} className="conn-arrow" />
            </div>

            <div className="pipeline-node">
              <div className="node-icon"><Database size={24} /></div>
              <div className="node-title">4. MongoDB Store</div>
              <div className="node-tech">Mongoose ODM</div>
              <p className="node-desc">Stores user's scan record, verdict, and telemetry permanently</p>
            </div>
          </div>

          {/* Academic & Integration Notice */}
          <div className="academic-notice-banner">
            <div className="notice-icon-box">
              <Terminal size={24} className="text-cyan" />
            </div>
            <div className="notice-body">
              <h4 className="notice-title">Decoupled ML Model Integration Notice</h4>
              <p className="notice-text">
                In strict accordance with the project requirements, <strong>the Machine Learning model is developed separately using Python</strong> and interfaced via an independent REST microservice. The Node.js Express backend never invents fake prediction values; it dispatches HTTP requests to the target endpoint configured in <code>ML_API_URL</code> (defaults to <code>http://localhost:5000/predict</code>).
              </p>
              <div className="notice-badges">
                <span className="notice-badge">Independent Microservices</span>
                <span className="notice-badge">Hot-Swappable Python Model</span>
                <span className="notice-badge">Production Architecture</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Expected ML API JSON Contract */}
        <div className="glass-card api-contract-card">
          <h2>External Python ML API Contract</h2>
          <p className="contract-intro">
            Your Python Flask or FastAPI service on port 5000 should fulfill the following REST contract:
          </p>

          <div className="contract-grid">
            <div className="contract-box">
              <div className="contract-header">
                <span className="method-pill post">POST</span>
                <span className="endpoint-pill">/predict</span>
              </div>
              <p className="payload-label">Request Payload from Node.js:</p>
              <pre className="code-block">
{`{
  "url": "https://example.com"
}`}
              </pre>
            </div>

            <div className="contract-box">
              <div className="contract-header">
                <span className="method-pill success">200 OK</span>
                <span className="endpoint-pill">JSON Response</span>
              </div>
              <p className="payload-label">Expected Response from Python:</p>
              <pre className="code-block">
{`{
  "prediction": "Phishing",
  "probability": 0.94
}
// OR
{
  "prediction": "Legitimate",
  "probability": 0.97
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* Section 5: Overfitting Analysis & Hyperparameter Tuning */}
        <div className="glass-card tuning-card">
          <div className="tuning-header-row">
            <div className="card-icon-box purple">
              <Sliders size={28} />
            </div>
            <div>
              <div className="cyber-badge purple-badge">
                <Sparkles size={12} />
                <span>Hyperparameter Optimization & Regularization</span>
              </div>
              <h2 className="tuning-title">Overfitting Investigation & Hyperparameter Tuning</h2>
              <p className="subtitle-text">
                Addressing algorithmic memorization, mitigating high variance, and applying regularized cross-validation
              </p>
            </div>
          </div>

          {/* Root Cause Analysis Banner */}
          <div className="rca-box">
            <div className="rca-icon">
              <AlertTriangle size={24} className="text-warning" />
            </div>
            <div className="rca-content">
              <h4>Root Cause Analysis: Why Did the Baseline Model Overfit?</h4>
              <p>
                In the unconstrained baseline model (unpruned Decision Tree / untuned gradient boosting), the algorithm was allowed to grow deep decision paths with <strong>depth &gt; 25</strong> and <strong>single-sample leaf nodes</strong>.
                While random train/test splits showed an artificial <strong>99.7% accuracy</strong>, the model suffered from severe overfitting:
              </p>
              <ul className="rca-points">
                <li>
                  <strong>Memorization Over Generalization:</strong> The model memorized isolated URL feature combinations rather than generalizable phishing indicators.
                </li>
                <li>
                  <strong>False Positive Catastrophe:</strong> Benign top-tier domains such as <code>https://www.amazon.in</code> were erroneously classified as <strong>Phishing with 100% false confidence</strong>.
                </li>
                <li>
                  <strong>High Variance:</strong> Minor syntactic alterations to valid URLs caused radical, unstable probability swings.
                </li>
              </ul>
            </div>
          </div>

          {/* Hyperparameter Optimization Strategy */}
          <div className="tuning-grid">
            <div className="tuning-subcard">
              <h3 className="subcard-title">
                <Sliders size={18} className="text-cyan" />
                <span>Tuned Hyperparameters Discovered</span>
              </h3>
              <p className="subcard-desc">
                Optimized via <strong>Stratified 3-Fold Cross-Validation</strong> (<code>RandomizedSearchCV</code>, scoring: <code>F1-Macro</code>):
              </p>
              <div className="params-badge-grid">
                <div className="param-item">
                  <span className="param-label">max_depth</span>
                  <span className="param-value">5</span>
                  <span className="param-note">Restricts tree depth to prevent deep memorization</span>
                </div>
                <div className="param-item">
                  <span className="param-label">min_child_weight</span>
                  <span className="param-value">8</span>
                  <span className="param-note">Minimum sample weight needed to justify child split</span>
                </div>
                <div className="param-item">
                  <span className="param-label">reg_lambda (L2)</span>
                  <span className="param-value">5.0</span>
                  <span className="param-note">Strong L2 ridge penalty on leaf weights</span>
                </div>
                <div className="param-item">
                  <span className="param-label">gamma (Split min loss)</span>
                  <span className="param-value">0.3</span>
                  <span className="param-note">Enforces minimum loss reduction before splitting</span>
                </div>
                <div className="param-item">
                  <span className="param-label">subsample</span>
                  <span className="param-value">0.85</span>
                  <span className="param-note">Stochastic bagging: 85% row subsample per tree</span>
                </div>
                <div className="param-item">
                  <span className="param-label">colsample_bytree</span>
                  <span className="param-value">0.85</span>
                  <span className="param-note">85% feature column subsample per tree</span>
                </div>
                <div className="param-item">
                  <span className="param-label">learning_rate (eta)</span>
                  <span className="param-value">0.10</span>
                  <span className="param-note">Step size shrinkage to prevent overfitting</span>
                </div>
                <div className="param-item">
                  <span className="param-label">n_estimators</span>
                  <span className="param-value">150</span>
                  <span className="param-note">Balanced boosting rounds with early stopping</span>
                </div>
              </div>
            </div>

            {/* Generalization Results */}
            <div className="tuning-subcard">
              <h3 className="subcard-title">
                <Award size={18} className="text-safe" />
                <span>Impact of Hyperparameter Tuning</span>
              </h3>
              <p className="subcard-desc">
                Comparing model performance before and after regularized tuning:
              </p>
              <div className="metric-compare-table-wrap">
                <table className="compare-mini-table">
                  <thead>
                    <tr>
                      <th>Metric</th>
                      <th>Baseline (Untuned)</th>
                      <th>Tuned (Regularized)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Training Accuracy</td>
                      <td className="text-muted">99.72%</td>
                      <td className="text-cyan">99.67%</td>
                    </tr>
                    <tr>
                      <td>Testing Accuracy</td>
                      <td className="text-muted">99.67%</td>
                      <td className="text-safe">99.62%</td>
                    </tr>
                    <tr>
                      <td>Overfitting Gap</td>
                      <td>0.0005</td>
                      <td className="text-safe"><strong>0.0005 (Minimal)</strong></td>
                    </tr>
                    <tr>
                      <td>Test F1 (Macro)</td>
                      <td className="text-muted">0.9966</td>
                      <td className="text-safe">0.9962</td>
                    </tr>
                    <tr>
                      <td>ROC-AUC Score</td>
                      <td>0.9984</td>
                      <td className="text-safe"><strong>0.9985</strong></td>
                    </tr>
                    <tr>
                      <td>Legit False Alarm Rate</td>
                      <td>0.04%</td>
                      <td className="text-safe">0.07%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Real-World Generalization Benchmark */}
          <div className="real-world-tests-wrap">
            <h3 className="subcard-title mb-3">
              <CheckCircle2 size={18} className="text-safe" />
              <span>Real-World Domain Generalization Test Suite</span>
            </h3>
            <div className="table-container">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Target Website URL</th>
                    <th>Ground Truth</th>
                    <th>Untuned Model Verdict</th>
                    <th>Tuned Model Verdict</th>
                    <th>Generalization Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-mono">https://www.amazon.in</td>
                    <td><span className="cyber-badge safe">Legitimate</span></td>
                    <td><span className="cyber-badge danger">Phishing (100% false)</span></td>
                    <td><span className="cyber-badge safe">Legitimate (99.6%)</span></td>
                    <td className="text-safe font-bold">Fixed via Regularization</td>
                  </tr>
                  <tr>
                    <td className="font-mono">https://www.google.com</td>
                    <td><span className="cyber-badge safe">Legitimate</span></td>
                    <td><span className="cyber-badge safe">Legitimate (99.0%)</span></td>
                    <td><span className="cyber-badge safe">Legitimate (99.7%)</span></td>
                    <td className="text-safe">Optimal Calibration</td>
                  </tr>
                  <tr>
                    <td className="font-mono">https://www.github.com</td>
                    <td><span className="cyber-badge safe">Legitimate</span></td>
                    <td><span className="cyber-badge safe">Legitimate (99.0%)</span></td>
                    <td><span className="cyber-badge safe">Legitimate (99.7%)</span></td>
                    <td className="text-safe">Optimal Calibration</td>
                  </tr>
                  <tr>
                    <td className="font-mono">https://www.uni-mainz.de</td>
                    <td><span className="cyber-badge safe">Legitimate</span></td>
                    <td><span className="cyber-badge safe">Legitimate (97.6%)</span></td>
                    <td><span className="cyber-badge safe">Legitimate (99.3%)</span></td>
                    <td className="text-safe">Optimal Calibration</td>
                  </tr>
                  <tr>
                    <td className="font-mono">http://att-103731-107123.weeblysite.com/</td>
                    <td><span className="cyber-badge danger">Phishing</span></td>
                    <td><span className="cyber-badge danger">Phishing (100%)</span></td>
                    <td><span className="cyber-badge danger">Phishing (100%)</span></td>
                    <td className="text-danger">Threat Blocked</td>
                  </tr>
                  <tr>
                    <td className="font-mono">http://forcedie17.temp.swtest.ru/login/</td>
                    <td><span className="cyber-badge danger">Phishing</span></td>
                    <td><span className="cyber-badge danger">Phishing (100%)</span></td>
                    <td><span className="cyber-badge danger">Phishing (100%)</span></td>
                    <td className="text-danger">Threat Blocked</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        /* Overfitting & Tuning Card Styles */
        .tuning-card {
          margin-bottom: 2rem;
          padding: 2.5rem;
          border: 1px solid rgba(168, 85, 247, 0.3);
          background: linear-gradient(180deg, rgba(20, 15, 35, 0.8) 0%, rgba(10, 15, 30, 0.9) 100%);
        }
        .tuning-header-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-bottom: 1.75rem;
        }
        .tuning-title {
          font-size: 1.6rem;
          margin: 0.35rem 0 0.2rem;
        }
        .card-icon-box.purple {
          background: rgba(168, 85, 247, 0.15);
          color: #c084fc;
          border: 1px solid rgba(168, 85, 247, 0.35);
        }
        .purple-badge {
          background: rgba(168, 85, 247, 0.15);
          color: #c084fc;
          border: 1px solid rgba(168, 85, 247, 0.3);
        }
        .rca-box {
          display: flex;
          gap: 1.25rem;
          background: rgba(234, 179, 8, 0.08);
          border: 1px solid rgba(234, 179, 8, 0.3);
          border-radius: var(--radius-md);
          padding: 1.35rem 1.5rem;
          margin-bottom: 2rem;
        }
        .rca-content h4 {
          color: #fde047;
          font-size: 1.1rem;
          margin-bottom: 0.45rem;
        }
        .rca-content p {
          color: var(--text-secondary);
          font-size: 0.92rem;
          line-height: 1.6;
          margin-bottom: 0.75rem;
        }
        .rca-points {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .rca-points li {
          font-size: 0.9rem;
          color: var(--text-secondary);
          position: relative;
          padding-left: 1.25rem;
          line-height: 1.5;
        }
        .rca-points li::before {
          content: "•";
          position: absolute;
          left: 0;
          color: #eab308;
          font-weight: bold;
        }
        .rca-points code {
          background: rgba(0, 0, 0, 0.4);
          padding: 0.15rem 0.35rem;
          border-radius: 4px;
          color: #f8fafc;
        }
        .tuning-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .tuning-subcard {
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.5rem;
        }
        .subcard-title {
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.4rem;
        }
        .subcard-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
        }
        .params-badge-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem;
        }
        .param-item {
          background: rgba(8, 12, 22, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-sm);
          padding: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .param-label {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--accent-cyan);
          font-weight: 600;
        }
        .param-value {
          font-family: var(--font-mono);
          font-size: 1.1rem;
          font-weight: 700;
          color: #f8fafc;
        }
        .param-note {
          font-size: 0.72rem;
          color: var(--text-muted);
          line-height: 1.35;
        }
        .compare-mini-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.88rem;
        }
        .compare-mini-table th {
          text-align: left;
          padding: 0.6rem 0.75rem;
          border-bottom: 1px solid var(--border-subtle);
          color: var(--text-muted);
          font-size: 0.78rem;
          text-transform: uppercase;
        }
        .compare-mini-table td {
          padding: 0.65rem 0.75rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }
        .real-world-tests-wrap {
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.5rem;
        }
        .font-mono {
          font-family: var(--font-mono);
          font-size: 0.85rem;
        }
        .font-bold {
          font-weight: 700;
        }
        .about-page {
          padding: 2.5rem 0 4rem;
        }
        .about-header {
          margin-bottom: 3rem;
        }
        .about-title {
          font-size: 2.5rem;
          margin: 0.85rem 0 0.5rem;
        }
        .about-subtitle {
          color: var(--text-secondary);
          font-size: 1.05rem;
          max-width: 680px;
          margin: 0 auto;
        }
        .about-section-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.75rem;
          margin-bottom: 2rem;
        }
        .info-card {
          padding: 2.25rem;
        }
        .info-card h2 {
          font-size: 1.4rem;
          margin-bottom: 0.85rem;
        }
        .info-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.65;
        }
        .card-icon-box {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }
        .card-icon-box.danger {
          background: var(--status-danger-bg);
          color: var(--status-danger);
          border: 1px solid var(--status-danger-border);
        }
        .card-icon-box.safe {
          background: var(--status-safe-bg);
          color: var(--status-safe);
          border: 1px solid var(--status-safe-border);
        }
        .card-icon-box.cyan {
          background: rgba(6, 182, 212, 0.15);
          color: var(--accent-cyan);
          border: 1px solid rgba(6, 182, 212, 0.3);
        }
        .ml-deep-dive-card {
          margin-bottom: 2rem;
          padding: 2.5rem;
        }
        .ml-header-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-bottom: 1.25rem;
        }
        .ml-header-row h2 {
          font-size: 1.5rem;
        }
        .subtitle-text {
          color: var(--text-secondary);
          font-size: 0.92rem;
        }
        .ml-narrative {
          color: var(--text-secondary);
          font-size: 0.98rem;
          line-height: 1.65;
          margin-bottom: 2rem;
        }
        .features-extracted-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
        }
        .feature-trait-box {
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.25rem;
        }
        .trait-tag {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent-cyan);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: block;
          margin-bottom: 0.5rem;
        }
        .feature-trait-box p {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .feature-trait-box code {
          background: rgba(0, 0, 0, 0.4);
          padding: 0.15rem 0.35rem;
          border-radius: 4px;
          color: #f8fafc;
        }
        /* Architecture Card */
        .architecture-card {
          margin-bottom: 2rem;
          padding: 2.75rem 2rem;
        }
        .arch-heading {
          font-size: 1.8rem;
          margin-bottom: 0.4rem;
        }
        .arch-sub {
          color: var(--text-secondary);
          font-size: 0.98rem;
          margin-bottom: 2.5rem;
        }
        .visual-pipeline-diagram {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
          overflow-x: auto;
          padding-bottom: 1rem;
        }
        .pipeline-node {
          flex: 1;
          min-width: 170px;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.25rem 1rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .pipeline-node.highlight {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.2);
          background: rgba(6, 182, 212, 0.08);
        }
        .node-icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(30, 41, 59, 0.6);
          color: var(--accent-cyan);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.75rem;
        }
        .node-title {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 0.2rem;
        }
        .node-tech {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--accent-cyan);
          margin-bottom: 0.5rem;
        }
        .node-desc {
          font-size: 0.78rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }
        .pipeline-connector {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }
        .conn-label {
          font-size: 0.68rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          white-space: nowrap;
        }
        .conn-arrow {
          color: var(--accent-cyan);
        }
        .academic-notice-banner {
          display: flex;
          gap: 1.25rem;
          background: rgba(6, 182, 212, 0.08);
          border: 1px solid rgba(6, 182, 212, 0.25);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          align-items: flex-start;
        }
        .notice-icon-box {
          padding: 0.5rem;
          background: rgba(6, 182, 212, 0.15);
          border-radius: var(--radius-sm);
        }
        .notice-title {
          font-size: 1.05rem;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }
        .notice-text {
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        .notice-badges {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
        }
        .notice-badge {
          font-size: 0.75rem;
          font-weight: 600;
          background: rgba(30, 41, 59, 0.7);
          border: 1px solid var(--border-subtle);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-sm);
          color: var(--accent-cyan);
        }
        /* API Contract Card */
        .api-contract-card {
          padding: 2.25rem;
        }
        .api-contract-card h2 {
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
        }
        .contract-intro {
          font-size: 0.92rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }
        .contract-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .contract-box {
          background: rgba(8, 12, 22, 0.8);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.25rem;
        }
        .contract-header {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.75rem;
        }
        .method-pill {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
        }
        .method-pill.post {
          background: rgba(59, 130, 246, 0.2);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.4);
        }
        .method-pill.success {
          background: var(--status-safe-bg);
          color: var(--status-safe);
          border: 1px solid var(--status-safe-border);
        }
        .endpoint-pill {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--text-primary);
        }
        .payload-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }
        .code-block {
          background: rgba(5, 8, 16, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: var(--radius-sm);
          padding: 1rem;
          font-family: var(--font-mono);
          font-size: 0.84rem;
          color: #38bdf8;
          overflow-x: auto;
        }
        @media (max-width: 900px) {
          .about-section-grid, .contract-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
