import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { ChevronLeft, Pencil, Trash2, MapPin, DollarSign, Calendar, Link2, Tag, ExternalLink, FileText } from 'lucide-react';
import { fetchApplicationById, deleteApplication } from '../api/applicationApi';
import StatusBadge from '../components/ui/StatusBadge';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toast from '../components/ui/Toast';
import Spinner from '../components/ui/Spinner';
import { formatDate } from '../utils/constants';

const Field = ({ icon: Icon, label, value }) => (
  <div className="detail-field">
    <p className="detail-label">{Icon && <Icon size={12} />} {label}</p>
    <p className="detail-value">{value || '—'}</p>
  </div>
);

const ApplicationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toast, setToast] = useState(location.state?.toast || null);

  useEffect(() => {
    fetchApplicationById(id)
      .then((res) => setApp(res.data.data))
      .catch(() => navigate('/applications'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    await deleteApplication(id);
    navigate('/applications', { state: { toast: { message: 'Application deleted', type: 'success' } } });
  };

  if (loading) return <Spinner text="Loading application..." />;
  if (!app) return null;

  return (
    <div className="page page-narrow">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {showConfirm && (
        <ConfirmModal
          title="Delete Application"
          message={`Delete "${app.companyName}" application? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <div className="page-header">
        <Link to="/applications" className="back-link"><ChevronLeft size={15} /> Back to Applications</Link>
        <div className="detail-actions">
          <Link to={`/applications/${id}/edit`} className="btn btn-secondary"><Pencil size={15} /> Edit</Link>
          <button className="btn btn-danger" onClick={() => setShowConfirm(true)}><Trash2 size={15} /> Delete</button>
        </div>
      </div>

      <div className="card detail-hero">
        <div className="detail-hero-left">
          <div className="detail-avatar">{app.companyName.charAt(0).toUpperCase()}</div>
          <div>
            <h1 className="detail-company">{app.companyName}</h1>
            <p className="detail-role">{app.role}</p>
            {app.jobLink && (
              <a href={app.jobLink} target="_blank" rel="noreferrer" className="auth-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.4rem', fontSize: '0.85rem' }}>
                View Job Posting <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
        <StatusBadge status={app.status} />
      </div>

      <div className="card">
        <h3 className="card-title">Details</h3>
        <div className="detail-grid">
          <Field icon={MapPin}      label="Location"     value={app.location} />
          <Field icon={DollarSign}  label="Salary"       value={app.salary} />
          <Field icon={Calendar}    label="Applied Date" value={formatDate(app.appliedDate)} />
          <Field icon={Tag}         label="Source"       value={app.source} />
          <Field icon={Calendar}    label="Added On"     value={formatDate(app.createdAt)} />
          <Field icon={Calendar}    label="Last Updated" value={formatDate(app.updatedAt)} />
        </div>
      </div>

      <div className="card">
        <h3 className="card-title"><FileText size={16} style={{ display: 'inline', marginRight: '0.4rem' }} />Notes</h3>
        {app.notes ? (
          <div className="notes-content">{app.notes}</div>
        ) : (
          <p className="text-muted">
            No notes added yet.{' '}
            <Link to={`/applications/${id}/edit`} className="auth-link">Add notes →</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default ApplicationDetailPage;
