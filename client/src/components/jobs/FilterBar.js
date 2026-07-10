import React from 'react';
import { Search, X } from 'lucide-react';
import { APPLICATION_STATUSES } from '../../utils/constants';

const FilterBar = ({ search, onSearchChange, activeStatus, onStatusChange }) => {
  const allStatuses = ['All', ...APPLICATION_STATUSES];

  return (
    <div className="filter-bar">
      <div className="search-box">
        <Search size={16} className="search-icon" />
        <input
          className="search-input"
          type="text"
          placeholder="Search by company, role, or location..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {search && (
          <button className="search-clear" onClick={() => onSearchChange('')}>
            <X size={16} />
          </button>
        )}
      </div>

      <div className="status-tabs">
        {allStatuses.map((status) => (
          <button
            key={status}
            className={`status-tab ${activeStatus === status ? 'active' : ''}`}
            onClick={() => onStatusChange(status)}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
