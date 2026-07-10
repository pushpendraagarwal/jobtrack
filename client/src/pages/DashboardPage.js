import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Briefcase, Send, MessageSquare, CheckCircle2, XCircle, Monitor } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { fetchDashboardStats } from '../api/dashboardApi';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/dashboard/StatCard';
import RecentApplications from '../components/dashboard/RecentApplications';
import Spinner from '../components/ui/Spinner';

const CHART_COLORS = {
  Saved: '#3B82F6', Applied: '#22C55E', 'Online Assessment': '#F97316',
  Interview: '#A855F7', Rejected: '#EF4444', Selected: '#10B981',
};

const STAT_CARDS = [
  { key: 'total',             label: 'Total Applications', icon: Briefcase,     color: '#6366F1' },
  { key: 'Applied',           label: 'Applied',            icon: Send,          color: '#22C55E' },
  { key: 'Interview',         label: 'Interviews',         icon: MessageSquare, color: '#A855F7' },
  { key: 'Selected',          label: 'Selected',           icon: CheckCircle2,  color: '#10B981' },
  { key: 'Rejected',          label: 'Rejected',           icon: XCircle,       color: '#EF4444' },
  { key: 'Online Assessment', label: 'Online Tests',       icon: Monitor,       color: '#F97316' },
];

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardStats()
      .then((res) => setStats(res.data.data))
      .catch(() => setError('Failed to load dashboard stats'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner text="Loading dashboard..." />;
  if (error) return <div className="alert alert-error" style={{ margin: '2rem' }}>{error}</div>;

  const chartData = Object.entries(stats.counts)
    .filter(([, count]) => count > 0)
    .map(([name, value]) => ({ name, value }));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Welcome back, <strong>{user?.name?.split(' ')[0]}</strong>! Here's your job hunt overview.
          </p>
        </div>
        <Link to="/applications/new" className="btn btn-primary">
          <Plus size={16} /> Add Application
        </Link>
      </div>

      <div className="stats-grid">
        {STAT_CARDS.map(({ key, label, icon, color }) => (
          <StatCard
            key={key}
            label={label}
            value={key === 'total' ? stats.total : stats.counts[key]}
            icon={icon}
            color={color}
          />
        ))}
      </div>

      <div className="dashboard-bottom">
        <div className="card chart-card">
          <h3 className="card-title">Applications by Status</h3>
          {chartData.length === 0 ? (
            <p className="text-muted" style={{ textAlign: 'center', padding: '3rem 0' }}>
              No applications yet. Start adding some!
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={CHART_COLORS[entry.name] || '#6B7280'} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} applications`, name]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <RecentApplications applications={stats.recent} />
      </div>

      {stats.total === 0 && (
        <div className="empty-cta">
          <h3>🚀 Start tracking your applications!</h3>
          <p>Add your first job application and stay organized throughout your job search.</p>
          <Link to="/applications/new" className="btn btn-primary">
            <Plus size={16} /> Add Your First Application
          </Link>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
