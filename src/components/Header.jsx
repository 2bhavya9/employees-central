import { useNavigate, NavLink } from 'react-router-dom';
import './Header.css';

export default function Header({ title, subtitle, actions }) {
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="header-brand" onClick={() => navigate('/')} title="AssetTrack Pro">
          <div className="header-brand-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
        </div>
        <nav className="header-nav">
          <NavLink to="/" end className={({ isActive }) => `header-nav-item ${isActive ? 'active' : ''}`}>
            EmployeeCentral
          </NavLink>
          <NavLink to="/employees" className={({ isActive }) => `header-nav-item ${isActive ? 'active' : ''}`}>
            Employees
          </NavLink>
        </nav>
        {title && <div className="header-divider" />}
        <div className="header-titles">
          <h1 className="header-title">{title}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="header-right">
        {actions && <div className="header-actions">{actions}</div>}
        <button className="header-icon-btn" title="Notifications">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span className="notif-dot" />
        </button>
        <div className="header-avatar" onClick={() => navigate('/')}>B</div>
      </div>
    </header>
  );
}
