import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert } from 'lucide-react';

export const ProtectedRoute: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={spinnerStyle}>
        <div style={loaderRingStyle}></div>
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
          Synchronizing session...
        </p>
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export const AdminRoute: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={spinnerStyle}>
        <div style={loaderRingStyle}></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'ADMIN') {
    return (
      <div style={forbiddenWrapperStyle}>
        <div className="glass-card animate-fade-in" style={forbiddenCardStyle}>
          <ShieldAlert size={48} color="var(--danger)" />
          <h2 style={{ margin: '1rem 0 0.5rem 0', fontFamily: 'var(--font-display)' }}>Access Denied</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            You do not have the administration privileges required to access this resource.
          </p>
          <Navigate to="/dashboard" replace />
        </div>
      </div>
    );
  }

  return <Outlet />;
};

// Inline Styles for Loader & Card
const spinnerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: 'var(--bg-app)',
};

const loaderRingStyle: React.CSSProperties = {
  width: '50px',
  height: '50px',
  border: '3px solid rgba(255, 255, 255, 0.05)',
  borderTop: '3px solid var(--primary)',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
};

const forbiddenWrapperStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: 'calc(100vh - 80px)',
  padding: '2rem',
};

const forbiddenCardStyle: React.CSSProperties = {
  maxWidth: '450px',
  padding: '3rem 2rem',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

// Add standard css animation rule if not in index.css
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);
