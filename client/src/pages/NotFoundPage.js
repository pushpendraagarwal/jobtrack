import React from 'react';
import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

const NotFoundPage = () => (
  <div className="page-center">
    <div style={{ textAlign: 'center' }}>
      <SearchX size={64} color="#9CA3AF" style={{ margin: '0 auto 1rem' }} />
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Page Not Found</h1>
      <p className="text-muted" style={{ marginBottom: '1.5rem' }}>The page you're looking for doesn't exist.</p>
      <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
    </div>
  </div>
);

export default NotFoundPage;
