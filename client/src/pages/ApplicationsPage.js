import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { fetchApplications, deleteApplication } from '../api/applicationApi';
import ApplicationCard from '../components/jobs/ApplicationCard';
import FilterBar from '../components/jobs/FilterBar';
import ConfirmModal from '../components/ui/ConfirmModal';
import EmptyState from '../components/ui/EmptyState';
import Spinner from '../components/ui/Spinner';
import Toast from '../components/ui/Toast';

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeStatus, setActiveStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (search) params.search = search;
      if (activeStatus !== 'All') params.status = activeStatus;
      const res = await fetchApplications(params);
      setApplications(res.data.data);
      setTotalPages(res.data.pages);
      setTotal(res.data.total);
    } catch {
      setToast({ message: 'Failed to load applications', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, [search, activeStatus, page]);

  useEffect(() => { setPage(1); }, [search, activeStatus]);
  useEffect(() => { loadApplications(); }, [loadApplications]);

  const handleDeleteConfirm = async () => {
    try {
      await deleteApplication(deleteTarget.id);
      setToast({ message: `Deleted "${deleteTarget.name}"`, type: 'success' });
      loadApplications();
    } catch {
      setToast({ message: 'Failed to delete application', type: 'error' });
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="page">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Application"
          message={`Are you sure you want to delete "${deleteTarget.name}"? This cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Applications</h1>
          <p className="page-subtitle">{total} application{total !== 1 ? 's' : ''} found</p>
        </div>
        <Link to="/applications/new" className="btn btn-primary">
          <Plus size={16} /> Add New
        </Link>
      </div>

      <FilterBar search={search} onSearchChange={setSearch} activeStatus={activeStatus} onStatusChange={setActiveStatus} />

      {loading ? (
        <Spinner text="Loading applications..." />
      ) : applications.length === 0 ? (
        <EmptyState
          title="No applications found"
          message={search || activeStatus !== 'All' ? 'Try adjusting your search or filter.' : 'You have not added any applications yet.'}
          action={!search && activeStatus === 'All' ? (
            <Link to="/applications/new" className="btn btn-primary"><Plus size={16} /> Add Your First Application</Link>
          ) : null}
        />
      ) : (
        <>
          <div className="apps-grid">
            {applications.map((app) => (
              <ApplicationCard key={app._id} application={app} onDelete={(id, name) => setDeleteTarget({ id, name })} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="pagination">
              <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>← Prev</button>
              <span className="page-info">Page {page} of {totalPages}</span>
              <button className="btn btn-outline btn-sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ApplicationsPage;
