import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  History as HistoryIcon,
  Search,
  Filter,
  Trash2,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  RotateCw,
  Eye,
  X,
} from 'lucide-react';
import PredictionCard from '../components/PredictionCard';

const History = () => {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [predictionFilter, setPredictionFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedScan, setSelectedScan] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch scans from backend API
  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (search) params.search = search;
      if (predictionFilter) params.prediction = predictionFilter;
      if (sortBy) params.sort = sortBy;

      const res = await api.get('/predictions/history', { params });
      setScans(res.data?.data || []);
    } catch (err) {
      console.error('[History] Fetch failed:', err);
      setError('Unable to load scan history. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [predictionFilter, sortBy]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchHistory();
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this scan record from your history?')) {
      return;
    }

    try {
      setDeletingId(id);
      await api.delete(`/predictions/${id}`);
      setScans((prev) => prev.filter((item) => item._id !== id));
      if (selectedScan?._id === id) {
        setSelectedScan(null);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete record');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="history-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <div>
            <div className="cyber-badge">
              <HistoryIcon size={14} />
              <span>Audit Log</span>
            </div>
            <h1 className="page-title">Scan History</h1>
            <p className="page-subtitle">
              Review and manage your previous website URL phishing predictions
            </p>
          </div>
          <button onClick={fetchHistory} className="btn btn-secondary" title="Refresh">
            <RotateCw size={16} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="filter-controls-card glass-card">
          <form onSubmit={handleSearchSubmit} className="search-form">
            <div className="search-input-wrap">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search URL substring..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Search
            </button>
          </form>

          <div className="filter-dropdowns">
            <div className="filter-item">
              <Filter size={16} className="text-muted" />
              <label htmlFor="filter-prediction" className="filter-label">Verdict:</label>
              <select
                id="filter-prediction"
                className="filter-select"
                value={predictionFilter}
                onChange={(e) => setPredictionFilter(e.target.value)}
              >
                <option value="">All Verdicts</option>
                <option value="Phishing">Phishing</option>
                <option value="Legitimate">Legitimate</option>
              </select>
            </div>

            <div className="filter-item">
              <label htmlFor="filter-sort" className="filter-label">Sort:</label>
              <select
                id="filter-sort"
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="confidence_high">Highest Confidence</option>
                <option value="confidence_low">Lowest Confidence</option>
              </select>
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="alert-box alert-danger">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Scans Table */}
        {loading ? (
          <div className="loading-state-box glass-card">
            <div className="scanner-radar"></div>
            <p>Loading your scan records from MongoDB...</p>
          </div>
        ) : scans.length === 0 ? (
          <div className="empty-state-box glass-card text-center">
            <HistoryIcon size={48} className="empty-icon text-muted" />
            <h3>No Scans Found</h3>
            <p>
              {search || predictionFilter
                ? 'No scan records match your active search and filter filters.'
                : 'You have not scanned any website URLs yet. Head over to the detection page to begin!'}
            </p>
          </div>
        ) : (
          <div className="table-container">
            <table className="cyber-table">
              <thead>
                <tr>
                  <th>Target URL</th>
                  <th>Prediction</th>
                  <th>Confidence</th>
                  <th>Risk Level</th>
                  <th>Scan Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {scans.map((scan) => {
                  const isPhishing = scan.prediction?.toLowerCase() === 'phishing';
                  const confPct = Math.round((scan.confidence || 0) * 100);
                  const scanDate = new Date(scan.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr key={scan._id} onClick={() => setSelectedScan(scan)} className="cursor-pointer">
                      <td className="url-cell">
                        <span className="table-url-text" title={scan.url}>
                          {scan.url}
                        </span>
                      </td>
                      <td>
                        <span className={`cyber-badge ${isPhishing ? 'danger' : 'safe'}`}>
                          {isPhishing ? <ShieldAlert size={12} /> : <ShieldCheck size={12} />}
                          {scan.prediction}
                        </span>
                      </td>
                      <td>
                        <div className="confidence-pill">
                          <span className="confidence-num">{confPct}%</span>
                        </div>
                      </td>
                      <td>
                        <span className={`risk-tag risk-${scan.riskLevel?.toLowerCase() || 'low'}`}>
                          {scan.riskLevel}
                        </span>
                      </td>
                      <td className="date-cell">{scanDate}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="action-buttons-group">
                          <button
                            className="btn-icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedScan(scan);
                            }}
                            title="View Full Report"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            className="btn-icon danger"
                            onClick={(e) => handleDelete(scan._id, e)}
                            disabled={deletingId === scan._id}
                            title="Delete Record"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal for viewing detailed scan report */}
        {selectedScan && (
          <div className="modal-backdrop" onClick={() => setSelectedScan(null)}>
            <div className="modal-card animate-fade-in" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedScan(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
              <PredictionCard result={selectedScan} />
            </div>
          </div>
        )}
      </div>

      <style>{`
        .history-page {
          padding: 2.5rem 0 4rem;
        }
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .page-title {
          font-size: 2.2rem;
          margin: 0.5rem 0 0.35rem;
        }
        .page-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
        }
        .filter-controls-card {
          padding: 1.25rem 1.75rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .search-form {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex: 1;
          min-width: 260px;
        }
        .search-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
          flex: 1;
        }
        .search-icon {
          position: absolute;
          left: 0.85rem;
          color: var(--text-muted);
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          padding: 0.6rem 0.85rem 0.6rem 2.4rem;
          background: rgba(8, 12, 22, 0.8);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          color: var(--text-primary);
          font-family: var(--font-mono);
          font-size: 0.88rem;
          outline: none;
        }
        .search-input:focus {
          border-color: var(--accent-cyan);
        }
        .filter-dropdowns {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex-wrap: wrap;
        }
        .filter-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .filter-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        .filter-select {
          background: rgba(8, 12, 22, 0.8);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          padding: 0.55rem 0.85rem;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          outline: none;
          cursor: pointer;
        }
        .filter-select:focus {
          border-color: var(--accent-cyan);
        }
        .cursor-pointer {
          cursor: pointer;
        }
        .url-cell {
          max-width: 320px;
        }
        .table-url-text {
          font-family: var(--font-mono);
          font-size: 0.88rem;
          color: var(--text-primary);
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
        .confidence-num {
          font-family: var(--font-mono);
          font-weight: 600;
          color: var(--text-primary);
        }
        .risk-tag {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-sm);
        }
        .risk-high {
          background: var(--status-danger-bg);
          color: var(--status-danger);
        }
        .risk-medium {
          background: var(--status-warning-bg);
          color: var(--status-warning);
        }
        .risk-low {
          background: var(--status-safe-bg);
          color: var(--status-safe);
        }
        .date-cell {
          font-size: 0.85rem;
          color: var(--text-secondary);
          white-space: nowrap;
        }
        .action-buttons-group {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-icon {
          background: rgba(30, 41, 59, 0.5);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          padding: 0.45rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .btn-icon:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
        }
        .btn-icon.danger:hover {
          color: #ef4444;
          border-color: #ef4444;
        }
        .empty-state-box {
          padding: 4rem 2rem;
        }
        .empty-icon {
          margin-bottom: 1.25rem;
        }
        .loading-state-box {
          text-align: center;
          padding: 3.5rem 2rem;
        }
        /* Modal Backdrop */
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .modal-card {
          width: 100%;
          max-width: 780px;
          position: relative;
        }
        .modal-close-btn {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
        }
        .modal-close-btn:hover {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};

export default History;
