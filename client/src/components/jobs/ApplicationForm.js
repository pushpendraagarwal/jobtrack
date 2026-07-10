import React, { useState } from 'react';
import { APPLICATION_STATUSES } from '../../utils/constants';

const emptyForm = {
  companyName: '', role: '', jobLink: '', location: '',
  salary: '', status: 'Saved', appliedDate: '', source: '', notes: '',
};

const ApplicationForm = ({ initialData = {}, onSubmit, loading, submitLabel = 'Save' }) => {
  const [form, setForm] = useState({ ...emptyForm, ...initialData });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.companyName.trim()) return setError('Company name is required');
    if (!form.role.trim()) return setError('Role is required');
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <form className="app-form" onSubmit={handleSubmit}>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Company Name *</label>
          <input className="form-input" name="companyName" value={form.companyName} onChange={handleChange} placeholder="e.g. Google, Flipkart" required />
        </div>
        <div className="form-group">
          <label className="form-label">Role / Position *</label>
          <input className="form-input" name="role" value={form.role} onChange={handleChange} placeholder="e.g. SWE Intern, Backend Developer" required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" name="status" value={form.status} onChange={handleChange}>
            {APPLICATION_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Applied Date</label>
          <input className="form-input" type="date" name="appliedDate" value={form.appliedDate ? form.appliedDate.slice(0, 10) : ''} onChange={handleChange} />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Location</label>
          <input className="form-input" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Bengaluru, Remote" />
        </div>
        <div className="form-group">
          <label className="form-label">Salary / Stipend</label>
          <input className="form-input" name="salary" value={form.salary} onChange={handleChange} placeholder="e.g. ₹30k/month, 12 LPA" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Job Link</label>
          <input className="form-input" name="jobLink" value={form.jobLink} onChange={handleChange} placeholder="https://..." />
        </div>
        <div className="form-group">
          <label className="form-label">Source</label>
          <input className="form-input" name="source" value={form.source} onChange={handleChange} placeholder="e.g. LinkedIn, Naukri, Referral" />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Notes</label>
        <textarea className="form-textarea" name="notes" value={form.notes} onChange={handleChange} placeholder="Interview rounds, contacts, things to prepare..." rows={5} />
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ApplicationForm;
