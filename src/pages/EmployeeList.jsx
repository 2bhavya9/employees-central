import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEmployees } from '../context/EmployeeContext';
import Header from '../components/Header';
import ConfirmModal from '../components/ConfirmModal';
import './Dashboard.css';
import './ViewEmployee.css';

const STATUS_COLORS = {
  Active: 'badge-success',
  'On Leave': 'badge-warning',
  Inactive: 'badge-error',
};

export default function EmployeeList() {
  const { employees, deleteEmployee } = useEmployees();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = employees.filter((emp) => {
    const q = search.toLowerCase();
    return (
      emp.name.toLowerCase().includes(q) ||
      emp.email.toLowerCase().includes(q) ||
      emp.department.toLowerCase().includes(q)
    );
  });

  return (
    <div className="dashboard-page">
      <Header
        title="All Employees"
        subtitle={`${employees.length} employees in your organization`}
        actions={
          <button className="btn btn-primary" onClick={() => navigate('/add')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Employee
          </button>
        }
      />
      <div className="dashboard-body">
        <div className="table-controls">
          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search employees…"
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="table-card">
          <div className="table-header-row">
            <span className="table-count">{filtered.length} employees</span>
          </div>
          <div className="table-wrap">
            <table className="emp-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Assets</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((emp) => (
                  <tr key={emp.id} className="table-row" onClick={() => navigate(`/employees/${emp.id}`)}>
                    <td>
                      <div className="emp-cell">
                        <div className="emp-avatar">{emp.name.charAt(0)}</div>
                        <div className="emp-info">
                          <p className="emp-name">{emp.name}</p>
                          <p className="emp-email">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <p className="cell-primary">{emp.department}</p>
                      <p className="cell-secondary">{emp.jobTitle}</p>
                    </td>
                    <td><span className={`badge ${STATUS_COLORS[emp.status]}`}>{emp.status}</span></td>
                    <td><span className="assets-count">{emp.assets.length}</span></td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="action-btns">
                        <button className="action-btn view-btn" onClick={() => navigate(`/employees/${emp.id}`)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                          </svg>
                        </button>
                        <button className="action-btn edit-btn" onClick={() => navigate(`/employees/${emp.id}/edit`)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </button>
                        <button className="action-btn delete-btn" onClick={() => setDeleteTarget(emp)}>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {deleteTarget && (
        <ConfirmModal
          title="Delete Employee"
          message={`Delete ${deleteTarget.name}? This cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={() => { deleteEmployee(deleteTarget.id); setDeleteTarget(null); }}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
