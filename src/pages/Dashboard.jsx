import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployees } from '../context/EmployeeContext';
import Header from '../components/Header';
import ConfirmModal from '../components/ConfirmModal';
import './Dashboard.css';

const STATUS_COLORS = {
  Active: 'badge-success',
  'On Leave': 'badge-warning',
  Inactive: 'badge-error',
};

const COMPLIANCE_COLOR = (v) => (v >= 90 ? '#22c55e' : v >= 75 ? '#f59e0b' : '#ef4444');

export default function Dashboard() {
  const { employees, deleteEmployee } = useEmployees();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const departments = ['All', ...new Set(employees.map((e) => e.department))];
  const statuses = ['All', 'Active', 'On Leave', 'Inactive'];

  const filtered = employees.filter((emp) => {
    const q = search.toLowerCase();
    const matchSearch =
      emp.name.toLowerCase().includes(q) ||
      emp.email.toLowerCase().includes(q) ||
      emp.department.toLowerCase().includes(q) ||
      emp.jobTitle.toLowerCase().includes(q);
    const matchDept = deptFilter === 'All' || emp.department === deptFilter;
    const matchStatus = statusFilter === 'All' || emp.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  const totalAssets = employees.reduce((s, e) => s + e.assets.length, 0);
  const activeCount = employees.filter((e) => e.status === 'Active').length;
  const avgCompliance = Math.round(
    employees.reduce((s, e) => s + e.compliance, 0) / (employees.length || 1)
  );

  function confirmDelete(emp) {
    setDeleteTarget(emp);
  }

  function handleDelete() {
    deleteEmployee(deleteTarget.id);
    setDeleteTarget(null);
  }

  return (
    <div className="dashboard-page">
      <Header
        title="EmployeeCentral"
        subtitle={`Manage your workforce and assigned assets · Last updated just now`}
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
        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card stat-blue">
            <div className="stat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div className="stat-body">
              <p className="stat-value">{employees.length.toLocaleString()}</p>
              <p className="stat-label">Total Employees</p>
            </div>
          </div>
          <div className="stat-card stat-green">
            <div className="stat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2"/>
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
              </svg>
            </div>
            <div className="stat-body">
              <p className="stat-value">{totalAssets.toLocaleString()}</p>
              <p className="stat-label">Active Assets</p>
            </div>
          </div>
          
          <div className="stat-card stat-indigo">
            <div className="stat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="stat-body">
              <p className="stat-value">{activeCount}</p>
              <p className="stat-label">Active Now</p>
            </div>
          </div>
        </div>

        {/* Filters */}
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
          <div className="filter-group">
            <select className="filter-select" value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
            <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {statuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Table */}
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
                  <th>Location</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="table-empty">No employees found</td>
                  </tr>
                ) : (
                  filtered.map((emp) => (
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
                        <div>
                          <p className="cell-primary">{emp.department}</p>
                          <p className="cell-secondary">{emp.jobTitle}</p>
                        </div>
                      </td>
                      <td><span className="cell-secondary">{emp.location}</span></td>
                      <td>
                        <span className={`badge ${STATUS_COLORS[emp.status]}`}>{emp.status}</span>
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <div className="action-btns">
                          <button
                            className="action-btn view-btn"
                            title="View"
                            onClick={() => navigate(`/employees/${emp.id}`)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                              <circle cx="12" cy="12" r="3"/>
                            </svg>
                          </button>
                          <button
                            className="action-btn edit-btn"
                            title="Edit"
                            onClick={() => navigate(`/employees/${emp.id}/edit`)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                          </button>
                          <button
                            className="action-btn delete-btn"
                            title="Delete"
                            onClick={() => confirmDelete(emp)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                              <path d="M10 11v6"/><path d="M14 11v6"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {deleteTarget && (
        <ConfirmModal
          title="Delete Employee"
          message={`Are you sure you want to delete ${deleteTarget.name}? This action cannot be undone.`}
          confirmLabel="Delete Employee"
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
