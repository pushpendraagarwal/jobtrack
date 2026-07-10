import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { createApplication } from '../api/applicationApi';
import ApplicationForm from '../components/jobs/ApplicationForm';

const AddApplicationPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await createApplication(formData);
      navigate(`/applications/${res.data.data._id}`, {
        state: { toast: { message: 'Application added!', type: 'success' } },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-narrow">
      <div className="page-header">
        <div>
          <Link to="/applications" className="back-link"><ChevronLeft size={15} /> Back to Applications</Link>
          <h1 className="page-title">Add Application</h1>
          <p className="page-subtitle">Track a new job or internship application</p>
        </div>
      </div>
      <div className="card">
        <ApplicationForm onSubmit={handleSubmit} loading={loading} submitLabel="Add Application" />
      </div>
    </div>
  );
};

export default AddApplicationPage;
