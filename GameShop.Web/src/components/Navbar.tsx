import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 11h4M8 9v4" strokeLinecap="round" />
              <path d="M15 12h.01M18 10h.01" strokeLinecap="round" />
              <path d="M17.5 4H6.5a4.5 4.5 0 0 0-4.2 6.15l2.1 5.25A2 2 0 0 0 6.26 17h11.48a2 2 0 0 0 1.86-1.6l2.1-5.25A4.5 4.5 0 0 0 17.5 4z" />
            </svg>
          </div>
          <span className="brand-text">GAME<span className="brand-accent">VAULT</span></span>
        </Link>

        <div className="navbar-links">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            游戏库
          </Link>
          <Link to="/games/new" className="nav-link nav-link-add">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            添加游戏
          </Link>
        </div>
      </div>

      <div className="navbar-glow" />
    </nav>
  );
}
