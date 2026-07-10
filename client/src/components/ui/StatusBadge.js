import React from 'react';
import { Bookmark, Send, Monitor, MessageSquare, XCircle, CheckCircle2 } from 'lucide-react';
import { STATUS_COLORS } from '../../utils/constants';

const STATUS_ICONS = {
  Saved:               <Bookmark size={12} />,
  Applied:             <Send size={12} />,
  'Online Assessment': <Monitor size={12} />,
  Interview:           <MessageSquare size={12} />,
  Rejected:            <XCircle size={12} />,
  Selected:            <CheckCircle2 size={12} />,
};

const StatusBadge = ({ status }) => {
  const colors = STATUS_COLORS[status] || { bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' };
  return (
    <span
      className="status-badge"
      style={{ backgroundColor: colors.bg, color: colors.text, borderColor: colors.border }}
    >
      {STATUS_ICONS[status]}
      {status}
    </span>
  );
};

export default StatusBadge;
