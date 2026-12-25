import React, { useState } from 'react';
import api from '../services/api';
import PredictionCard from '../components/PredictionCard';
import {
  Search,
  Globe,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';

const Detect = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError({ message: 'Please enter a website URL to analyze.' });
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      // Send request to Express Backend -> calls ML Service -> saves in MongoDB
      const res = await api.post('/predictions/check', { url: url.trim() });
      if (res.data && res.data.data) {
        setResult(res.data.data);
      }
    } catch (err) {
      console.error('[Detect] Error analyzing website:', err);
      const status = err.response?.status;
      const errorMsg =
        err.response?.data?.message ||
        'Failed to connect to the backend server. Please verify your connection.';
      const serviceUrl = err.response?.data?.serviceUrl;

      setError({
        status,
        message: errorMsg,
        serviceUrl,
        isMlOffline: status === 503 || status === 502,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResetScan = () => {
    setUrl('');
    setResult(null);
    setError(null);
  };

  const handleSampleClick = (sampleUrl) => {
    setUrl(sampleUrl);
    setError(null);
  };

  return (
    <div className="detect-page-wrapper">
      <div className="container">
        {/* Page Header */}
        <div className="detect-header text-center">
          <div className="cyber-badge">
            <Cpu size={14} />
            <span>AI-Driven URL Scanner</span>
          </div>
          <h1 className="detect-title">Check if a Website is Safe</h1>
          <p className="detect-subtitle">
            Enter a full URL to perform real-time lexical & structural phishing detection
            via the Python Machine Learning service.
          </p>
        </div>

        {/* Scanner Input Card */}
        <div className="scanner-form-card glass-card">
          <form onSubmit={handleSubmit} className="scanner-form">
            <div className="input-group-cyber">
              <Globe size={22} className="input-globe-icon" />
              <input
                type="text"
                className="cyber-url-input"
                placeholder="https://example.com or domain.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={loading}
                autoFocus
              />
              <button
                type="submit"
                className="btn btn-primary btn-scan"
                disabled={loading || !url.trim()}
              >
                <Search size={18} />
                <span>{loading ? 'Analyzing website...' : 'Analyze Website'}</span>
              </button>
            </div>
          </form>

          {/* Quick sample chips */}
          <div className="sample-urls-row">
            <span className="sample-label">Try test cases:</span>
            <button
              type="button"
              className="sample-chip"
              onClick={() => handleSampleClick('https://google.com')}
            >
              https://google.com
            </button>
            <button
              type="button"
              className="sample-chip"
              onClick={() => handleSampleClick('https://github.com/security')}
            >
              https://github.com
            </button>
            <button
              type="button"
              className="sample-chip threat"
              onClick={() => handleSampleClick('http://secure-login-verify-account.com/paypal/signin')}
            >
              http://secure-login-verify-account.com
            </button>
          </div>
        </div>

        {/* Loading Animation State */}
        {loading && (
          <div className="loading-state-container animate-fade-in">
            <div className="scanner-radar"></div>
            <h3 className="loading-state-title">Analyzing website...</h3>
            <p className="loading-state-desc">
              Node.js backend is forwarding the URL to the Python ML API service for feature extraction & model inference...
            </p>
            <div className="loading-steps-pills">
              <span className="step-pill">1. Normalizing URL</span>
              <span className="step-pill active">2. Calling Python ML Endpoint</span>
              <span className="step-pill">3. Calculating Risk Matrix</span>
            </div>
          </div>
        )}

        {/* Error Notification Alert */}
        {error && !loading && (
          <div className="error-alert-wrapper animate-fade-in">
            <div className="alert-box alert-danger">
              <AlertCircle size={22} className="alert-icon-error" />
              <div className="alert-content-body">
                <h4 className="alert-heading">
                  {error.isMlOffline ? 'Python ML Service Unavailable (503)' : 'Analysis Request Error'}
                </h4>
                <p className="alert-message-text">{error.message}</p>

                {error.isMlOffline && (
                  <div className="ml-offline-help-box">
                    <p className="help-box-title">
                      <strong>How to connect your Python ML Model:</strong>
                    </p>
                    <ol className="help-steps-list">
                      <li>Open a terminal in the <code>ml_service/</code> directory.</li>
                      <li>Run <code>pip install -r requirements.txt</code>.</li>
                      <li>Run <code>python app.py</code> (starts your ML API on port <code>5000</code>).</li>
                      <li>Click "Analyze Website" again to run the live model prediction!</li>
                    </ol>
                    <p className="help-config-note">
                      Configured ML URL: <code>{error.serviceUrl || 'http://localhost:5000/predict'}</code>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Prediction Result Display */}
        {result && !loading && (
          <div className="result-section-wrapper">
            <PredictionCard result={result} onResetScan={handleResetScan} />
          </div>
        )}
      </div>

      <style>{`
        .detect-page-wrapper {
          padding: 2.5rem 0 4rem;
        }
        .detect-header {
          margin-bottom: 2.5rem;
        }
        .detect-title {
          font-size: 2.5rem;
          margin: 0.85rem 0 0.5rem;
        }
        .detect-subtitle {
          color: var(--text-secondary);
          font-size: 1.05rem;
          max-width: 680px;
          margin: 0 auto;
        }
        .scanner-form-card {
          max-width: 860px;
          margin: 0 auto 2.5rem;
          padding: 2rem;
          background: rgba(13, 19, 34, 0.85);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
        }
        .input-group-cyber {
          display: flex;
          align-items: center;
          background: rgba(8, 12, 22, 0.95);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 0.5rem 0.65rem 0.5rem 1.25rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .input-group-cyber:focus-within {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.15);
        }
        .input-globe-icon {
          color: var(--text-muted);
          flex-shrink: 0;
          margin-right: 0.75rem;
        }
        .cyber-url-input {
          flex: 1;
          background: transparent;
          border: none;
          color: var(--text-primary);
          font-size: 1.05rem;
          font-family: var(--font-mono);
          outline: none;
          min-width: 150px;
        }
        .cyber-url-input::placeholder {
          color: var(--text-muted);
          font-family: var(--font-sans);
          font-size: 0.95rem;
        }
        .btn-scan {
          padding: 0.85rem 1.75rem;
          white-space: nowrap;
        }
        .sample-urls-row {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          margin-top: 1.25rem;
          flex-wrap: wrap;
        }
        .sample-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .sample-chip {
          background: rgba(30, 41, 59, 0.4);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          padding: 0.3rem 0.65rem;
          border-radius: var(--radius-sm);
          font-size: 0.78rem;
          font-family: var(--font-mono);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .sample-chip:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
        }
        .sample-chip.threat:hover {
          color: #f87171;
          border-color: #ef4444;
        }
        /* Loading State */
        .loading-state-container {
          text-align: center;
          max-width: 600px;
          margin: 2rem auto;
          background: rgba(13, 19, 34, 0.7);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 2.5rem 2rem;
        }
        .loading-state-title {
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }
        .loading-state-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        .loading-steps-pills {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .step-pill {
          background: rgba(30, 41, 59, 0.5);
          border: 1px solid var(--border-subtle);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .step-pill.active {
          background: rgba(6, 182, 212, 0.15);
          border-color: var(--accent-cyan);
          color: var(--accent-cyan);
          font-weight: 600;
        }
        /* Error Alert */
        .error-alert-wrapper {
          max-width: 860px;
          margin: 0 auto 2rem;
        }
        .alert-icon-error {
          flex-shrink: 0;
          margin-top: 0.2rem;
        }
        .alert-content-body {
          flex: 1;
        }
        .alert-heading {
          font-size: 1.05rem;
          font-weight: 700;
          margin-bottom: 0.35rem;
        }
        .alert-message-text {
          font-size: 0.92rem;
          line-height: 1.55;
          margin-bottom: 0.75rem;
        }
        .ml-offline-help-box {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(239, 68, 68, 0.25);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1.15rem;
          font-size: 0.86rem;
          margin-top: 0.75rem;
        }
        .help-box-title {
          margin-bottom: 0.5rem;
          color: #fecaca;
        }
        .help-steps-list {
          margin-left: 1.25rem;
          line-height: 1.6;
          color: #fed7aa;
        }
        .help-steps-list code {
          background: rgba(0, 0, 0, 0.5);
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          color: #fff;
          font-family: var(--font-mono);
        }
        .help-config-note {
          margin-top: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .result-section-wrapper {
          max-width: 860px;
          margin: 0 auto;
        }
        @media (max-width: 720px) {
          .input-group-cyber {
            flex-direction: column;
            padding: 0.85rem;
            gap: 0.75rem;
          }
          .cyber-url-input {
            width: 100%;
          }
          .btn-scan {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Detect;
