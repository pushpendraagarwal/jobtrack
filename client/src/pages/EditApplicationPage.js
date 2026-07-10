import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { fetchApplicationById, updateApplication } from '../api/applicationApi';
import ApplicationForm from '../components/jobs/ApplicationForm';
import Spinner from '../components/ui/Spinner';

const EditApplicationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApplicationById(id)
      .then((res) => setApplication(res.data.data))
      .catch(() => setError('Application not found'))
      .finally(() => setFetching(false));
  }, [id]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await updateApplication(id, formData);
      navigate(`/applications/${id}`, {
        state: { toast: { message: 'Application updated!', type: 'success' } },
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <Spinner text="Loading..." />;
  if (error) return <div className="alert alert-error" style={{ margin: '2rem' }}>{error}</div>;

  return (
    <div className="page page-narrow">
      <div className="page-header">
        <div>
          <Link to={`/applications/${id}`} className="back-link"><ChevronLeft size={15} /> Back to Details</Link>
          <h1 className="page-title">Edit Application</h1>
          <p className="page-subtitle">{application.role} at {application.companyName}</p>
        </div>
      </div>
      <div className="card">
        <ApplicationForm initialData={application} onSubmit={handleSubmit} loading={loading} submitLabel="Save Changes" />
      </div>
    </div>
  );
};

export default EditApplicationPage;
