import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2, MapPin, Calendar, Link2 } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import { formatDate } from '../../utils/constants';

const ApplicationCard = ({ application, onDelete }) => {
  const { _id, companyName, role, location, appliedDate, createdAt, status, source } = application;

  return (
    <div className="app-card">
      <div className="app-card-header">
        <div className="app-avatar">{companyName.charAt(0).toUpperCase()}</div>
        <div className="app-card-title">
          <h3 className="app-company">{companyName}</h3>
          <p className="app-role">{role}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="app-card-meta">
        {location && <span className="meta-item"><MapPin size={12} /> {location}</span>}
        {source && <span className="meta-item"><Link2 size={12} /> {source}</span>}
        <span className="meta-item">
          <Calendar size={12} />
          {appliedDate ? formatDate(appliedDate) : `Saved ${formatDate(createdAt)}`}
        </span>
      </div>

      <div className="app-card-actions">
        <Link to={`/applications/${_id}`} className="btn btn-sm btn-outline">
          <Eye size={14} /> View
        </Link>
        <Link to={`/applications/${_id}/edit`} className="btn btn-sm btn-secondary">
          <Pencil size={14} /> Edit
        </Link>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(_id, companyName)}>
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </div>
  );
};

export default ApplicationCard;
