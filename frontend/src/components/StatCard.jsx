import React from 'react';

const StatCard = ({ title, value, icon: Icon, subtitle, variant = 'cyan' }) => {
  return (
    <div className={`stat-card stat-${variant}`}>
      <div className="stat-card-content">
        <span className="stat-card-title">{title}</span>
        <div className="stat-card-value">{value}</div>
        {subtitle && <span className="stat-card-subtitle">{subtitle}</span>}
      </div>
      <div className="stat-icon-wrapper">
        <Icon size={26} />
      </div>

      <style>{`
        .stat-card {
          background: rgba(16, 24, 40, 0.75);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          backdrop-filter: blur(12px);
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .stat-card:hover {
          transform: translateY(-2px);
          border-color: var(--border-hover);
        }
        .stat-card-content {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .stat-card-title {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .stat-card-value {
          font-family: var(--font-display);
          font-size: 2.1rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.1;
        }
        .stat-card-subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .stat-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        /* Variants */
        .stat-cyan .stat-icon-wrapper {
          background: rgba(6, 182, 212, 0.15);
          color: var(--accent-cyan);
          border: 1px solid rgba(6, 182, 212, 0.3);
        }
        .stat-danger .stat-icon-wrapper {
          background: var(--status-danger-bg);
          color: var(--status-danger);
          border: 1px solid var(--status-danger-border);
        }
        .stat-safe .stat-icon-wrapper {
          background: var(--status-safe-bg);
          color: var(--status-safe);
          border: 1px solid var(--status-safe-border);
        }
        .stat-indigo .stat-icon-wrapper {
          background: rgba(99, 102, 241, 0.15);
          color: var(--accent-indigo);
          border: 1px solid rgba(99, 102, 241, 0.3);
        }
      `}</style>
    </div>
  );
};

export default StatCard;
