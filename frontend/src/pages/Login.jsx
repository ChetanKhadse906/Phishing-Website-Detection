import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Lock, Mail, AlertCircle, ShieldCheck } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Check if redirected due to expired session
  const sessionExpired = new URLSearchParams(location.search).get('session_expired');
  const redirectPath = location.state?.from?.pathname || '/detect';

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please provide both email address and password');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await login(formData.email, formData.password);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Unable to log in. Please check your credentials or backend status.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="container auth-container">
        <div className="auth-card glass-card">
          <div className="auth-header">
            <div className="auth-icon-badge">
              <ShieldCheck size={28} className="text-cyan" />
            </div>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">
              Sign in to analyze URLs and access your saved phishing scan history
            </p>
          </div>

          {sessionExpired && (
            <div className="alert-box alert-warning">
              <AlertCircle size={18} />
              <span>Your session has expired. Please sign in again.</span>
            </div>
          )}

          {error && (
            <div className="alert-box alert-danger">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="field-icon" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input with-icon"
                  placeholder="analyst@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="field-icon" />
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-input with-icon"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              <LogIn size={18} />
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            </button>
          </form>

          <div className="auth-footer-prompt">
            <span>Don't have an account? </span>
            <Link to="/register" className="auth-link">
              Create an account
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .auth-page-wrapper {
          padding: 3rem 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .auth-container {
          max-width: 460px;
        }
        .auth-card {
          padding: 2.5rem;
        }
        .auth-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .auth-icon-badge {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
        }
        .auth-title {
          font-size: 1.8rem;
          margin-bottom: 0.4rem;
        }
        .auth-subtitle {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }
        .field-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }
        .form-input.with-icon {
          padding-left: 2.85rem;
        }
        .auth-footer-prompt {
          text-align: center;
          margin-top: 1.75rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 1.25rem;
        }
        .auth-link {
          color: var(--accent-cyan);
          font-weight: 600;
        }
        .auth-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Login;
