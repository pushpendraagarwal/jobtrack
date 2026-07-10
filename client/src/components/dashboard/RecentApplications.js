import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import { formatDate } from '../../utils/constants';

const RecentApplications = ({ applications }) => {
  if (!applications || applications.length === 0) {
    return (
      <div className="card">
        <h3 className="card-title">Recent Applications</h3>
        <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
          No applications yet. Add your first one!
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Applications</h3>
        <Link to="/applications" className="link-sm">
          View all <ArrowRight size={13} />
        </Link>
      </div>
      <div className="recent-list">
        {applications.map((app) => (
          <Link key={app._id} to={`/applications/${app._id}`} className="recent-item">
            <div className="recent-company">
              <div className="company-avatar">{app.companyName.charAt(0).toUpperCase()}</div>
              <div>
                <p className="recent-role">{app.role}</p>
                <p className="recent-company-name">{app.companyName}</p>
              </div>
            </div>
            <div className="recent-meta">
              <StatusBadge status={app.status} />
              <span className="recent-date">{formatDate(app.createdAt)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentApplications;
