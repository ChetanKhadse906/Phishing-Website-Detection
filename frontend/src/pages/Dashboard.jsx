import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import StatCard from '../components/StatCard';
import {
  LayoutDashboard,
  ShieldCheck,
  ShieldAlert,
  Globe,
  Percent,
  Search,
  ArrowRight,
  TrendingUp,
  PieChart as PieIcon,
  RotateCw,
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalScans: 0,
    phishingScans: 0,
    legitimateScans: 0,
    phishingRate: 0,
    recentScans: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await api.get('/predictions/stats');
      if (res.data?.data) {
        setStats(res.data.data);
      }
    } catch (err) {
      console.error('[Dashboard] Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const legitimateRate =
    stats.totalScans > 0
      ? Math.round((stats.legitimateScans / stats.totalScans) * 100)
      : 0;

  // Compute Donut SVG values
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const phishingOffset = circumference - (stats.phishingRate / 100) * circumference;

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <div className="cyber-badge">
              <LayoutDashboard size={14} />
              <span>Real-time Telemetry</span>
            </div>
            <h1 className="dashboard-title">Security Threat Dashboard</h1>
            <p className="dashboard-subtitle">
              Aggregated insights from website URL evaluations performed by the ML model
            </p>
          </div>
          <div className="header-actions">
            <button onClick={fetchStats} className="btn btn-secondary" title="Refresh Telemetry">
              <RotateCw size={16} />
              <span>Refresh</span>
            </button>
            <Link to="/detect" className="btn btn-primary">
              <Search size={16} />
              <span>Scan New URL</span>
            </Link>
          </div>
        </div>

        {/* 4 Key Stat Cards */}
        <div className="stats-grid">
          <StatCard
            title="Total Websites Checked"
            value={stats.totalScans}
            icon={Globe}
            subtitle="Scanned across all sessions"
            variant="cyan"
          />
          <StatCard
            title="Phishing Websites Detected"
            value={stats.phishingScans}
            icon={ShieldAlert}
            subtitle="Identified as malicious threats"
            variant="danger"
          />
          <StatCard
            title="Legitimate Websites"
            value={stats.legitimateScans}
            icon={ShieldCheck}
            subtitle="Verified as authentic/safe"
            variant="safe"
          />
          <StatCard
            title="Phishing Threat Ratio"
            value={`${stats.phishingRate}%`}
            icon={Percent}
            subtitle="Threat probability density"
            variant="indigo"
          />
        </div>

        {/* Charts & Analytics Row */}
        <div className="analytics-grid">
          {/* Visual Chart Card */}
          <div className="glass-card chart-card">
            <div className="card-heading-row">
              <div className="card-heading-wrap">
                <PieIcon size={20} className="text-cyan" />
                <h3 className="card-title">Threat vs Legitimate Distribution</h3>
              </div>
              <span className="sample-count-badge">{stats.totalScans} Scans Analyzed</span>
            </div>

            {stats.totalScans === 0 ? (
              <div className="empty-chart-box">
                <p>No detection data available yet. Scan your first URL to view chart telemetry!</p>
                <Link to="/detect" className="btn btn-primary btn-sm mt-3">
                  Scan First URL
                </Link>
              </div>
            ) : (
              <div className="donut-chart-container">
                {/* SVG Donut */}
                <div className="svg-donut-wrapper">
                  <svg width="180" height="180" viewBox="0 0 160 160" className="donut-svg">
                    {/* Background Circle (Safe / Legitimate) */}
                    <circle
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="transparent"
                      stroke="#10b981"
                      strokeWidth="20"
                      opacity="0.85"
                    />
                    {/* Foreground Arc (Phishing) */}
                    <circle
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="transparent"
                      stroke="#ef4444"
                      strokeWidth="20"
                      strokeDasharray={circumference}
                      strokeDashoffset={phishingOffset}
                      strokeLinecap="round"
                      transform="rotate(-90 80 80)"
                    />
                  </svg>
                  <div className="donut-center-label">
                    <span className="donut-center-val">{stats.phishingRate}%</span>
                    <span className="donut-center-sub">Threats</span>
                  </div>
                </div>

                {/* Chart Legend & Ratios */}
                <div className="chart-legend-box">
                  <div className="legend-row">
                    <div className="legend-indicator dot-threat"></div>
                    <div className="legend-info">
                      <span className="legend-name">Phishing Threats</span>
                      <span className="legend-stat">
                        {stats.phishingScans} ({stats.phishingRate}%)
                      </span>
                    </div>
                  </div>

                  <div className="legend-row">
                    <div className="legend-indicator dot-safe"></div>
                    <div className="legend-info">
                      <span className="legend-name">Legitimate Domains</span>
                      <span className="legend-stat">
                        {stats.legitimateScans} ({legitimateRate}%)
                      </span>
                    </div>
                  </div>

                  {/* Horizontal Bar Breakdown */}
                  <div className="ratio-bar-wrap">
                    <div className="ratio-bar-track">
                      <div
                        className="ratio-fill threat"
                        style={{ width: `${stats.phishingRate}%` }}
                        title={`Phishing: ${stats.phishingRate}%`}
                      ></div>
                      <div
                        className="ratio-fill safe"
                        style={{ width: `${legitimateRate}%` }}
                        title={`Legitimate: ${legitimateRate}%`}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Safety Advisory Card */}
          <div className="glass-card advisory-card">
            <h3 className="card-title">Threat Mitigation Guidelines</h3>
            <ul className="safety-tips-list">
              <li>
                <div className="tip-bullet text-cyan">01</div>
                <div>
                  <strong>Examine the Domain Name:</strong> Attackers often substitute letters with similar numbers or use abnormal top-level domains (.xyz, .tk, .top).
                </div>
              </li>
              <li>
                <div className="tip-bullet text-cyan">02</div>
                <div>
                  <strong>SSL Certificate is Not Enough:</strong> Free SSL certificates allow phishing sites to show HTTPS locks. The ML model evaluates underlying lexical structures beyond just HTTPS.
                </div>
              </li>
              <li>
                <div className="tip-bullet text-cyan">03</div>
                <div>
                  <strong>Modular ML Pipeline:</strong> Your Python ML model inspects feature vectors like URL token count, presence of IP address, and sub-domain count.
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Recent Scans Table */}
        <div className="glass-card recent-scans-card">
          <div className="card-heading-row">
            <h3 className="card-title">Recent Scans</h3>
            <Link to="/history" className="view-all-link">
              <span>View Full History</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {stats.recentScans?.length === 0 ? (
            <p className="no-recent-text">No recent website scans logged yet.</p>
          ) : (
            <div className="table-container">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>URL</th>
                    <th>Prediction</th>
                    <th>Confidence</th>
                    <th>Risk</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentScans.map((scan) => {
                    const isPhishing = scan.prediction?.toLowerCase() === 'phishing';
                    const confPct = Math.round((scan.confidence || 0) * 100);
                    return (
                      <tr key={scan._id}>
                        <td className="url-cell">
                          <span className="table-url-text">{scan.url}</span>
                        </td>
                        <td>
                          <span className={`cyber-badge ${isPhishing ? 'danger' : 'safe'}`}>
                            {isPhishing ? <ShieldAlert size={12} /> : <ShieldCheck size={12} />}
                            {scan.prediction}
                          </span>
                        </td>
                        <td>{confPct}%</td>
                        <td>
                          <span className={`cyber-badge ${isPhishing ? 'danger' : 'safe'}`}>
                            {scan.riskLevel}
                          </span>
                        </td>
                        <td className="date-cell">
                          {new Date(scan.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .dashboard-page {
          padding: 2.5rem 0 4rem;
        }
        .dashboard-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1.25rem;
        }
        .dashboard-title {
          font-size: 2.2rem;
          margin: 0.5rem 0 0.35rem;
        }
        .dashboard-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .analytics-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .card-heading-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 0.85rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .card-heading-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .card-title {
          font-size: 1.15rem;
        }
        .sample-count-badge {
          font-size: 0.75rem;
          color: var(--text-muted);
          background: rgba(30, 41, 59, 0.5);
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
        }
        .empty-chart-box {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--text-secondary);
        }
        .donut-chart-container {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 2rem;
          padding: 1rem 0;
          flex-wrap: wrap;
        }
        .svg-donut-wrapper {
          position: relative;
          width: 160px;
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .donut-svg {
          transform: rotate(0deg);
        }
        .donut-center-label {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .donut-center-val {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--text-primary);
        }
        .donut-center-sub {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }
        .chart-legend-box {
          flex: 1;
          min-width: 200px;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        .legend-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .legend-indicator {
          width: 14px;
          height: 14px;
          border-radius: 4px;
          flex-shrink: 0;
        }
        .dot-threat {
          background: #ef4444;
          box-shadow: 0 0 10px rgba(239, 68, 68, 0.4);
        }
        .dot-safe {
          background: #10b981;
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.4);
        }
        .legend-info {
          display: flex;
          justify-content: space-between;
          width: 100%;
          font-size: 0.9rem;
        }
        .legend-name {
          color: var(--text-secondary);
        }
        .legend-stat {
          font-weight: 600;
          color: var(--text-primary);
        }
        .ratio-bar-wrap {
          margin-top: 0.5rem;
        }
        .ratio-bar-track {
          height: 10px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.08);
          display: flex;
          overflow: hidden;
        }
        .ratio-fill.threat {
          background: #ef4444;
        }
        .ratio-fill.safe {
          background: #10b981;
        }
        .safety-tips-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        .safety-tips-list li {
          display: flex;
          gap: 0.85rem;
          font-size: 0.88rem;
          line-height: 1.55;
          color: var(--text-secondary);
        }
        .safety-tips-list strong {
          color: var(--text-primary);
        }
        .tip-bullet {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.85rem;
        }
        .recent-scans-card {
          margin-top: 1rem;
        }
        .view-all-link {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.85rem;
          color: var(--accent-cyan);
        }
        .view-all-link:hover {
          text-decoration: underline;
        }
        .no-recent-text {
          color: var(--text-muted);
          font-size: 0.9rem;
          padding: 1.5rem 0;
          text-align: center;
        }
        .mt-3 {
          margin-top: 0.75rem;
        }
        @media (max-width: 900px) {
          .analytics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
