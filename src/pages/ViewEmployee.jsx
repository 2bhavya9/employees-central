import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEmployees } from '../context/EmployeeContext';
import Header from '../components/Header';
import ConfirmModal from '../components/ConfirmModal';
import './ViewEmployee.css';

const STATUS_COLORS = {
  Active: 'badge-success',
  'On Leave': 'badge-warning',
  Inactive: 'badge-error',
};

const COMPLIANCE_COLOR = (v) => (v >= 90 ? '#22c55e' : v >= 75 ? '#f59e0b' : '#ef4444');

const ASSET_TYPE_ICON = (type) => {
  const icons = {
    Laptop: '💻', Monitor: '🖥️', Mobile: '📱', Tablet: '📱',
    Peripherals: '⌨️', 'Security Key': '🔑', Other: '📦',
  };
  return icons[type] || '📦';
};

export default function ViewEmployee() {
  const { id } = useParams();
  const { getEmployee, deleteEmployee } = useEmployees();
  const navigate = useNavigate();
  const employee = getEmployee(id);
  const [showDelete, setShowDelete] = useState(false);

  if (!employee) {
    return (
      <div className="not-found">
        <div className="not-found-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
          </svg>
        </div>
        <h2>Employee Not Found</h2>
        <p>This employee may have been deleted or does not exist.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Dashboard</button>
      </div>
    );
  }

  function handleDelete() {
    deleteEmployee(employee.id);
    navigate('/');
  }

  const startYear = employee.startDate ? new Date(employee.startDate).getFullYear() : '—';
  const tenure = employee.startDate
    ? Math.floor((Date.now() - new Date(employee.startDate)) / (365.25 * 24 * 3600 * 1000))
    : 0;

  return (
    <div className="view-page">
      <Header
        title="Employee Details"
        subtitle="View full profile and assigned assets"
        actions={
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={() => navigate('/')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
              Back
            </button>
            <button className="btn btn-outline" onClick={() => navigate(`/employees/${employee.id}/edit`)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              Edit
            </button>
            <button className="btn btn-danger" onClick={() => setShowDelete(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              </svg>
              Delete
            </button>
          </div>
        }
      />

      <div className="view-body">
        {/* Hero profile card */}
        <div className="profile-hero">
          <div className="profile-hero-bg" />
          <div className="profile-hero-content">
            <div className="profile-hero-avatar">{employee.name.charAt(0)}</div>
            <div className="profile-hero-info">
              <h2 className="profile-name">{employee.name}</h2>
              <p className="profile-role">{employee.jobTitle}</p>
              <div className="profile-meta">
                <span className={`badge ${STATUS_COLORS[employee.status]}`}>{employee.status}</span>
                <span className="meta-sep">·</span>
                <span className="meta-text">{employee.department}</span>
                <span className="meta-sep">·</span>
                <span className="meta-text">{tenure} yr{tenure !== 1 ? 's' : ''} tenure</span>
              </div>
            </div>
          </div>
        </div>

        <div className="view-grid">
          {/* Left column */}
          <div className="view-col">
            {/* Contact */}
            <div className="detail-card">
              <div className="detail-card-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <h3>Personal Details</h3>
              </div>
              <div className="detail-divider" />
              <div className="detail-rows">
                <DetailRow icon="📧" label="Email" value={employee.email} />
                <DetailRow icon="📞" label="Phone" value={employee.phone || '—'} />
                <DetailRow icon="📍" label="Location" value={employee.location || '—'} />
              </div>
            </div>

            {/* Employment */}
            <div className="detail-card">
              <div className="detail-card-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2"/>
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                </svg>
                <h3>Employment Details</h3>
              </div>
              <div className="detail-divider" />
              <div className="detail-rows">
                <DetailRow icon="🏢" label="Department" value={employee.department} />
                <DetailRow icon="💼" label="Job Title" value={employee.jobTitle} />
                <DetailRow icon="📅" label="Start Date" value={employee.startDate ? new Date(employee.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'} />
              </div>
            </div>

            {/* Notes */}
            {employee.notes && (
              <div className="detail-card">
                <div className="detail-card-header">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                  <h3>Notes</h3>
                </div>
                <div className="detail-divider" />
                <p className="notes-text">{employee.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showDelete && (
        <ConfirmModal
          title="Delete Employee"
          message={`Permanently delete ${employee.name}? All asset assignments and records will be removed.`}
          confirmLabel="Delete Employee"
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}

    </div>
  );
}

function DetailRow({ icon, label, value }) {
  return (
    <div className="detail-row">
      <span className="detail-icon">{icon}</span>
      <div className="detail-content">
        <span className="detail-label">{label}</span>
        <span className="detail-value">{value}</span>
      </div>
    </div>
  );
}
