import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({ icon, title, message, action }) => (
  <div className="empty-state">
    <div className="empty-icon">
      {icon || <Inbox size={48} color="#9CA3AF" />}
    </div>
    <h3 className="empty-title">{title}</h3>
    <p className="empty-message">{message}</p>
    {action && <div className="empty-action">{action}</div>}
  </div>
);

export default EmptyState;
