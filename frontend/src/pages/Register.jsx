import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Mail, Lock, AlertCircle, ShieldCheck } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters in length');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await register(formData.name, formData.email, formData.password);
      navigate('/detect');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Registration failed. Please verify your details or check backend status.';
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
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">
              Join PhishGuard to inspect URLs with the external ML detection model
            </p>
          </div>

          {error && (
            <div className="alert-box alert-danger">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <div className="input-with-icon">
                <User size={18} className="field-icon" />
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input with-icon"
                  placeholder="Security Analyst"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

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
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="field-icon" />
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className="form-input with-icon"
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              <UserPlus size={18} />
              <span>{loading ? 'Creating Account...' : 'Register Account'}</span>
            </button>
          </form>

          <div className="auth-footer-prompt">
            <span>Already have an account? </span>
            <Link to="/login" className="auth-link">
              Sign In here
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
          max-width: 480px;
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

export default Register;
