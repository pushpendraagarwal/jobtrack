import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/auth/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ApplicationsPage from './pages/ApplicationsPage';
import AddApplicationPage from './pages/AddApplicationPage';
import EditApplicationPage from './pages/EditApplicationPage';
import ApplicationDetailPage from './pages/ApplicationDetailPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';

import './App.css';

const Layout = ({ children }) => {
  const { user } = useAuth();
  return (
    <>
      {user && <Navbar />}
      <main className={user ? 'main-content' : ''}>{children}</main>
    </>
  );
};

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div className="page-center">
      <div className="spinner" />
    </div>
  );

  return (
    <Layout>
      <Routes>
        <Route path="/login"    element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <RegisterPage />} />

        <Route path="/dashboard"              element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/applications"           element={<ProtectedRoute><ApplicationsPage /></ProtectedRoute>} />
        <Route path="/applications/new"       element={<ProtectedRoute><AddApplicationPage /></ProtectedRoute>} />
        <Route path="/applications/:id"       element={<ProtectedRoute><ApplicationDetailPage /></ProtectedRoute>} />
        <Route path="/applications/:id/edit"  element={<ProtectedRoute><EditApplicationPage /></ProtectedRoute>} />
        <Route path="/profile"                element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

        <Route path="/"  element={<Navigate to={user ? '/dashboard' : '/login'} />} />
        <Route path="*"  element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
};

const App = () => (
  <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </Router>
);

export default App;
