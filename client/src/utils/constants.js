export const APPLICATION_STATUSES = [
  'Saved', 'Applied', 'Online Assessment', 'Interview', 'Rejected', 'Selected',
];

export const STATUS_COLORS = {
  Saved:               { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
  Applied:             { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' },
  'Online Assessment': { bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA' },
  Interview:           { bg: '#FAF5FF', text: '#7E22CE', border: '#E9D5FF' },
  Rejected:            { bg: '#FFF1F2', text: '#BE123C', border: '#FECDD3' },
  Selected:            { bg: '#ECFDF5', text: '#065F46', border: '#A7F3D0' },
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
};
