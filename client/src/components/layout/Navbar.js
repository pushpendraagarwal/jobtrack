import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: '/dashboard',    label: 'Dashboard',    icon: <LayoutDashboard size={16} /> },
    { to: '/applications', label: 'Applications', icon: <Briefcase size={16} /> },
    { to: '/profile',      label: 'Profile',      icon: <User size={16} /> },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="navbar-brand">
          <Briefcase size={22} color="#4F46E5" />
          <span className="brand-text">JobTrack</span>
        </Link>

        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className={`nav-link ${isActive(link.to) ? 'active' : ''}`}>
              {link.icon}
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-right">
          <span className="nav-user">Hi, {user?.name?.split(' ')[0]}</span>
          <button onClick={handleLogout} className="btn btn-outline btn-sm">
            <LogOut size={15} /> Logout
          </button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="mobile-link" onClick={() => setMenuOpen(false)}>
              {link.icon} {link.label}
            </Link>
          ))}
          <button onClick={handleLogout} className="btn btn-outline btn-sm mobile-logout">
            <LogOut size={15} /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
