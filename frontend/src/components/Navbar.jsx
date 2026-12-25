import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ShieldAlert,
  ShieldCheck,
  Search,
  LayoutDashboard,
  History,
  Info,
  LogIn,
  UserPlus,
  LogOut,
  Menu,
  X,
  User as UserIcon,
} from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar-header">
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <div className="logo-shield">
            <ShieldCheck size={28} className="logo-icon-safe" />
            <ShieldAlert size={28} className="logo-icon-threat" />
          </div>
          <span className="brand-text">
            Phish<span className="brand-gradient">Guard</span>
          </span>
          <span className="badge-mini">AI-ML</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            Home
          </NavLink>
          <NavLink to="/detect" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Search size={16} />
            Detect Phishing
          </NavLink>
          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>
              <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <History size={16} />
                History
              </NavLink>
            </>
          )}
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Info size={16} />
            About & Architecture
          </NavLink>
        </nav>

        {/* Auth CTA Buttons */}
        <div className="nav-actions">
          {isAuthenticated ? (
            <div className="user-profile-menu">
              <div className="user-info-chip">
                <UserIcon size={16} className="text-cyan" />
                <span className="user-name">{user?.name || 'User'}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm" title="Log Out">
                <LogOut size={16} />
                <span className="hide-on-mobile">Logout</span>
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary btn-sm">
                <LogIn size={16} />
                <span>Login</span>
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                <UserPlus size={16} />
                <span>Register</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu animate-fade-in">
          <NavLink to="/" className="mobile-nav-link" onClick={closeMenu} end>
            Home
          </NavLink>
          <NavLink to="/detect" className="mobile-nav-link" onClick={closeMenu}>
            <Search size={18} />
            Detect Phishing
          </NavLink>
          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" className="mobile-nav-link" onClick={closeMenu}>
                <LayoutDashboard size={18} />
                Dashboard
              </NavLink>
              <NavLink to="/history" className="mobile-nav-link" onClick={closeMenu}>
                <History size={18} />
                Scan History
              </NavLink>
            </>
          )}
          <NavLink to="/about" className="mobile-nav-link" onClick={closeMenu}>
            <Info size={18} />
            About & Architecture
          </NavLink>
          <div className="mobile-auth-divider"></div>
          {isAuthenticated ? (
            <button
              onClick={() => {
                handleLogout();
                closeMenu();
              }}
              className="btn btn-danger w-full"
            >
              <LogOut size={18} />
              Logout ({user?.name})
            </button>
          ) : (
            <div className="mobile-auth-links">
              <Link to="/login" className="btn btn-secondary w-full" onClick={closeMenu}>
                <LogIn size={18} />
                Login
              </Link>
              <Link to="/register" className="btn btn-primary w-full" onClick={closeMenu}>
                <UserPlus size={18} />
                Register
              </Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        .navbar-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(7, 11, 20, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-color);
        }
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }
        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.35rem;
          letter-spacing: -0.02em;
        }
        .logo-shield {
          position: relative;
          width: 30px;
          height: 30px;
        }
        .logo-icon-safe {
          position: absolute;
          top: 0;
          left: 0;
          color: var(--accent-cyan);
        }
        .logo-icon-threat {
          position: absolute;
          top: 0;
          left: 0;
          color: var(--status-danger);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .brand-logo:hover .logo-icon-threat {
          opacity: 0.9;
        }
        .brand-gradient {
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .badge-mini {
          font-size: 0.65rem;
          font-weight: 700;
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-sm);
          background: rgba(6, 182, 212, 0.15);
          color: var(--accent-cyan);
          border: 1px solid rgba(6, 182, 212, 0.3);
          letter-spacing: 0.05em;
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 1.75rem;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
        }
        .nav-link.active {
          color: var(--accent-cyan);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .auth-buttons {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
        }
        .user-profile-menu {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .user-info-chip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(30, 41, 59, 0.5);
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-subtle);
          font-size: 0.875rem;
          font-weight: 500;
        }
        .text-cyan {
          color: var(--accent-cyan);
        }
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }
        .mobile-menu {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1.25rem 1.5rem 1.75rem;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border-color);
        }
        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.65rem 0.5rem;
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .mobile-nav-link.active {
          color: var(--accent-cyan);
        }
        .mobile-auth-divider {
          height: 1px;
          background: var(--border-subtle);
          margin: 0.5rem 0;
        }
        .mobile-auth-links {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .w-full {
          width: 100%;
        }
        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
          .hide-on-mobile {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
