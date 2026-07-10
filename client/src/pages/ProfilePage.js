import React, { useEffect, useState } from 'react';
import { User, GraduationCap, Code2, Lock } from 'lucide-react';
import { fetchProfile, updateProfile, changePassword } from '../api/userApi';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/ui/Toast';
import Spinner from '../components/ui/Spinner';

const ProfilePage = () => {
  const { setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ name: '', college: '', graduationYear: '', skills: '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [pwError, setPwError] = useState('');
  const [pwLoading, setPwLoading] = useState(false);

  useEffect(() => {
    fetchProfile()
      .then((res) => {
        const p = res.data.data;
        setProfile(p);
        setForm({ name: p.name || '', college: p.college || '', graduationYear: p.graduationYear || '', skills: p.skills || '' });
      })
      .catch(() => setToast({ message: 'Failed to load profile', type: 'error' }))
      .finally(() => setLoading(false));
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfile(form);
      setUser(res.data.data);
      setToast({ message: 'Profile updated!', type: 'success' });
    } catch {
      setToast({ message: 'Failed to update profile', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwError('');
    if (pwForm.newPassword !== pwForm.confirm) return setPwError('Passwords do not match');
    setPwLoading(true);
    try {
      await changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      setToast({ message: 'Password changed!', type: 'success' });
      setPwForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwLoading(false);
    }
  };

  if (loading) return <Spinner text="Loading profile..." />;

  return (
    <div className="page page-narrow">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">Manage your account information</p>
        </div>
      </div>

      <div className="card profile-banner">
        <div className="profile-avatar-lg">{profile?.name?.charAt(0).toUpperCase()}</div>
        <div>
          <h2 className="profile-name">{profile?.name}</h2>
          <p className="text-muted">{profile?.email}</p>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title"><User size={16} style={{ display: 'inline', marginRight: '0.4rem' }} />Edit Profile</h3>
        <form onSubmit={handleProfileSave} className="app-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label className="form-label"><GraduationCap size={13} /> College / University</label>
              <input className="form-input" value={form.college} onChange={(e) => setForm((p) => ({ ...p, college: e.target.value }))} placeholder="e.g. IIT Delhi, NIT Trichy" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <input className="form-input" value={form.graduationYear} onChange={(e) => setForm((p) => ({ ...p, graduationYear: e.target.value }))} placeholder="e.g. 2026" />
            </div>
            <div className="form-group">
              <label className="form-label"><Code2 size={13} /> Skills</label>
              <input className="form-input" value={form.skills} onChange={(e) => setForm((p) => ({ ...p, skills: e.target.value }))} placeholder="React, Node.js, MongoDB" />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Profile'}</button>
          </div>
        </form>
      </div>

      <div className="card">
        <h3 className="card-title"><Lock size={16} style={{ display: 'inline', marginRight: '0.4rem' }} />Change Password</h3>
        {pwError && <div className="alert alert-error">{pwError}</div>}
        <form onSubmit={handlePasswordChange} className="app-form">
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input className="form-input" type="password" value={pwForm.currentPassword} onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input className="form-input" type="password" value={pwForm.newPassword} onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))} placeholder="Min 6 characters" required />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input className="form-input" type="password" value={pwForm.confirm} onChange={(e) => setPwForm((p) => ({ ...p, confirm: e.target.value }))} required />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary" type="submit" disabled={pwLoading}>{pwLoading ? 'Updating...' : 'Change Password'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
