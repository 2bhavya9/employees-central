import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEmployees } from '../context/EmployeeContext';
import Header from '../components/Header';
import ConfirmModal from '../components/ConfirmModal';
import './EmployeeForm.css';

const DEPARTMENTS = ['Engineering', 'Product Management', 'Design', 'Operations', 'Finance', 'Human Resources', 'Sales', 'Marketing', 'Legal'];
const STATUSES = ['Active', 'On Leave', 'Inactive'];
const LOCATIONS = [
  'New York, NY — Floor 1', 'New York, NY — Floor 4', 'New York, NY — Floor 6',
  'San Francisco, CA — Floor 2', 'Austin, TX — Remote', 'Chicago, IL — Floor 3',
  'Los Angeles, CA — Floor 1', 'Boston, MA — Remote', 'Seattle, WA — Remote',
];

export default function EditEmployee() {
  const { id } = useParams();
  const { getEmployee, updateEmployee, deleteEmployee } = useEmployees();
  const navigate = useNavigate();
  const employee = getEmployee(id);

  const [form, setForm] = useState(
    employee
      ? { name: employee.name, email: employee.email, phone: employee.phone,
          department: employee.department, jobTitle: employee.jobTitle,
          location: employee.location, startDate: employee.startDate,
          status: employee.status, notes: employee.notes }
      : null
  );
  const [errors, setErrors] = useState({});
  const [showDelete, setShowDelete] = useState(false);

  if (!employee || !form) {
    return (
      <div className="not-found">
        <h2>Employee not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Dashboard</button>
      </div>
    );
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.department) e.department = 'Department is required';
    if (!form.jobTitle.trim()) e.jobTitle = 'Job title is required';
    if (!form.startDate) e.startDate = 'Start date is required';
    return e;
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    updateEmployee(employee.id, form);
    navigate(`/employees/${employee.id}`);
  }

  function handleDelete() {
    deleteEmployee(employee.id);
    navigate('/');
  }

  return (
    <div className="form-page">
      <Header
        title="Edit Employee"
        subtitle={`Updating profile for ${employee.name}`}
        actions={
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={() => navigate(`/employees/${employee.id}`)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
              Back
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

      <div className="form-body">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          {/* Avatar preview */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon blue">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <h2 className="section-title">Profile Photo</h2>
            </div>
            <div className="profile-photo-area">
              <div className="profile-avatar-large">{form.name.charAt(0) || '?'}</div>
              <p className="photo-hint">Photo upload coming soon — initials are shown as avatar</p>
            </div>
          </div>

          <div className="form-section">
            <div className="section-header">
              <div className="section-icon blue">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <h2 className="section-title">Personal Information</h2>
            </div>
            <div className="form-grid">
              <Field label="Full Name" required error={errors.name}>
                <input type="text" value={form.name} onChange={(e) => handleChange('name', e.target.value)} className={errors.name ? 'input-error' : ''} />
              </Field>
              <Field label="Email Address" required error={errors.email}>
                <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} className={errors.email ? 'input-error' : ''} />
              </Field>
              <Field label="Phone Number">
                <input type="tel" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} />
              </Field>
            </div>
          </div>

          <div className="form-section">
            <div className="section-header">
              <div className="section-icon green">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2"/>
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                </svg>
              </div>
              <h2 className="section-title">Employment Details</h2>
            </div>
            <div className="form-grid">
              <Field label="Department" required error={errors.department}>
                <select value={form.department} onChange={(e) => handleChange('department', e.target.value)} className={errors.department ? 'input-error' : ''}>
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                </select>
              </Field>
              <Field label="Job Title" required error={errors.jobTitle}>
                <input type="text" value={form.jobTitle} onChange={(e) => handleChange('jobTitle', e.target.value)} className={errors.jobTitle ? 'input-error' : ''} />
              </Field>
              <Field label="Location">
                <select value={form.location} onChange={(e) => handleChange('location', e.target.value)}>
                  <option value="">Select Location</option>
                  {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field label="Start Date" required error={errors.startDate}>
                <input type="date" value={form.startDate} onChange={(e) => handleChange('startDate', e.target.value)} className={errors.startDate ? 'input-error' : ''} />
              </Field>
              <Field label="Status">
                <select value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
          </div>

          <div className="form-section">
            <div className="section-header">
              <div className="section-icon purple">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
              </div>
              <h2 className="section-title">Notes</h2>
            </div>
            <div className="form-full">
              <textarea rows={4} value={form.notes} onChange={(e) => handleChange('notes', e.target.value)} />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(`/employees/${employee.id}`)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Update Employee</button>
          </div>
        </form>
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

function Field({ label, required, error, children }) {
  return (
    <div className="form-field">
      <label className="field-label">{label}{required && <span className="required">*</span>}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
