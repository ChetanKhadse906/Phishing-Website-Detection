import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  ShieldCheck,
  ExternalLink,
  Copy,
  Check,
  Calendar,
  AlertTriangle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

const PredictionCard = ({ result, onResetScan }) => {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const isPhishing = result.prediction?.toLowerCase() === 'phishing';
  const confidencePercent = Math.round((result.confidence || 0) * 100);
  const scanDate = result.createdAt
    ? new Date(result.createdAt).toLocaleString()
    : new Date().toLocaleString();

  const handleCopy = () => {
    const text = `PhishGuard Scan Report\nURL: ${result.url}\nVerdict: ${result.prediction}\nConfidence: ${confidencePercent}%\nRisk Level: ${result.riskLevel}\nDate: ${scanDate}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`prediction-result-card animate-fade-in ${isPhishing ? 'threat-card' : 'safe-card'}`}>
      {/* Header Verdict Banner */}
      <div className="card-top-header">
        <div className="status-badge-wrap">
          <div className={`status-icon-bubble ${isPhishing ? 'threat' : 'safe'}`}>
            {isPhishing ? <ShieldAlert size={36} /> : <ShieldCheck size={36} />}
          </div>
          <div>
            <span className="verdict-label">Classification Verdict</span>
            <h2 className={`verdict-title ${isPhishing ? 'threat-text' : 'safe-text'}`}>
              {isPhishing ? 'PHISHING DETECTED' : 'LEGITIMATE WEBSITE'}
            </h2>
          </div>
        </div>

        <div className="risk-level-badge-container">
          <span className="risk-tag-label">Assessed Risk:</span>
          <span className={`cyber-badge ${isPhishing ? 'danger' : 'safe'}`}>
            {result.riskLevel || (isPhishing ? 'HIGH' : 'LOW')} RISK
          </span>
        </div>
      </div>

      {/* Target URL Info */}
      <div className="target-url-box">
        <div className="url-header">
          <span className="box-label">Inspected Website URL:</span>
          <button onClick={handleCopy} className="btn-copy-url" title="Copy scan report">
            {copied ? <Check size={14} className="text-safe" /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy Report'}</span>
          </button>
        </div>
        <div className="url-value-row">
          <span className="url-string">{result.url}</span>
          <a
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            className="external-link-btn"
            title="Open website cautiously in new tab"
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* Metrics Row: Confidence & Timestamp */}
      <div className="metrics-row">
        {/* Metric 1: Model Confidence */}
        <div className="metric-box">
          <div className="metric-header">
            <span className="metric-label">Model Confidence</span>
            <span className="metric-value">{confidencePercent}%</span>
          </div>
          <div className="confidence-meter-bg">
            <div
              className={`confidence-meter-fill ${isPhishing ? 'threat-fill' : 'safe-fill'}`}
              style={{ width: `${confidencePercent}%` }}
            ></div>
          </div>
          <p className="metric-subtext">
            Probability score assigned by external ML inference model
          </p>
        </div>

        {/* Metric 2: Scan Timestamp */}
        <div className="metric-box">
          <div className="metric-header">
            <span className="metric-label">Analysis Timestamp</span>
            <Calendar size={18} className="text-secondary" />
          </div>
          <div className="timestamp-value">{scanDate}</div>
          <p className="metric-subtext">
            Logged into secure MongoDB scan records
          </p>
        </div>
      </div>

      {/* Educational ML Disclaimer Notice */}
      <div className="ml-disclaimer-box">
        <Sparkles size={18} className="disclaimer-icon text-cyan" />
        <div className="disclaimer-text">
          <strong>Machine Learning Intelligence Notice:</strong> This prediction was generated
          by an integrated Python Machine Learning pipeline trained on URL lexical, structural, and
          domain traits. No machine learning model is 100% infallible; please verify SSL certificates
          and avoid entering sensitive credentials on suspicious portals.
        </div>
      </div>

      {/* Action Buttons */}
      <div className="card-actions-row">
        {onResetScan && (
          <button onClick={onResetScan} className="btn btn-secondary">
            <RotateCcw size={16} />
            Scan Another URL
          </button>
        )}
        <Link to="/history" className="btn btn-primary">
          View All History
        </Link>
      </div>

      <style>{`
        .prediction-result-card {
          background: rgba(13, 19, 34, 0.9);
          border-radius: var(--radius-lg);
          padding: 2.25rem;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-lg);
          position: relative;
          overflow: hidden;
        }
        .prediction-result-card.threat-card {
          border-color: var(--status-danger-border);
          box-shadow: var(--shadow-danger);
        }
        .prediction-result-card.safe-card {
          border-color: var(--status-safe-border);
          box-shadow: var(--shadow-safe);
        }
        .card-top-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.25rem;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .status-badge-wrap {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }
        .status-icon-bubble {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .status-icon-bubble.threat {
          background: var(--status-danger-bg);
          color: var(--status-danger);
          border: 1px solid var(--status-danger-border);
        }
        .status-icon-bubble.safe {
          background: var(--status-safe-bg);
          color: var(--status-safe);
          border: 1px solid var(--status-safe-border);
        }
        .verdict-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          font-weight: 600;
        }
        .verdict-title {
          font-size: 1.6rem;
          letter-spacing: -0.01em;
          margin-top: 0.2rem;
        }
        .threat-text {
          color: var(--status-danger);
        }
        .safe-text {
          color: var(--status-safe);
        }
        .risk-level-badge-container {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .risk-tag-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        .target-url-box {
          background: rgba(8, 12, 22, 0.8);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.15rem 1.4rem;
          margin-bottom: 1.75rem;
        }
        .url-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .box-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .btn-copy-url {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.8rem;
          cursor: pointer;
        }
        .btn-copy-url:hover {
          color: var(--accent-cyan);
        }
        .url-value-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .url-string {
          font-family: var(--font-mono);
          color: var(--text-primary);
          font-size: 0.98rem;
          word-break: break-all;
        }
        .external-link-btn {
          color: var(--accent-cyan);
          padding: 0.35rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
        }
        .external-link-btn:hover {
          background: rgba(6, 182, 212, 0.15);
        }
        .metrics-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
          margin-bottom: 1.75rem;
        }
        .metric-box {
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.25rem;
        }
        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }
        .metric-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .metric-value {
          font-family: var(--font-display);
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .confidence-meter-bg {
          height: 8px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: 0.65rem;
        }
        .confidence-meter-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 1s ease-in-out;
        }
        .threat-fill {
          background: linear-gradient(90deg, #f97316, #ef4444);
        }
        .safe-fill {
          background: linear-gradient(90deg, #06b6d4, #10b981);
        }
        .metric-subtext {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .timestamp-value {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }
        .ml-disclaimer-box {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          background: rgba(6, 182, 212, 0.06);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: var(--radius-md);
          padding: 1rem 1.25rem;
          margin-bottom: 2rem;
        }
        .disclaimer-icon {
          flex-shrink: 0;
          margin-top: 0.15rem;
        }
        .disclaimer-text {
          font-size: 0.84rem;
          line-height: 1.55;
          color: #94a3b8;
        }
        .disclaimer-text strong {
          color: #e2e8f0;
        }
        .card-actions-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          justify-content: flex-end;
          flex-wrap: wrap;
        }
        @media (max-width: 680px) {
          .metrics-row {
            grid-template-columns: 1fr;
          }
          .card-actions-row {
            justify-content: stretch;
          }
          .card-actions-row .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default PredictionCard;
