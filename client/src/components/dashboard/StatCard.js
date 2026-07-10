import React from 'react';

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="stat-card" style={{ borderTopColor: color }}>
    <div className="stat-icon" style={{ backgroundColor: color + '22' }}>
      <Icon size={22} color={color} strokeWidth={1.75} />
    </div>
    <div className="stat-info">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  </div>
);

export default StatCard;
