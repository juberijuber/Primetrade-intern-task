import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Shield, Calendar, Fingerprint } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div style={wrapperStyle}>
      {/* Title */}
      <header style={headerStyle}>
        <h1 style={titleStyle}>User Profile</h1>
        <p style={subtitleStyle}>Manage and review your account authentication configurations.</p>
      </header>

      {/* Profile Card */}
      <div className="glass-card animate-fade-in" style={profileCardStyle}>
        {/* Avatar badge */}
        <div style={avatarSectionStyle}>
          <div style={avatarCircleStyle}>
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <h2 style={userNameStyle}>{user?.name}</h2>
          <span className={`badge badge-${user?.role.toLowerCase()}`} style={{ marginTop: '0.5rem', fontSize: '0.75rem', padding: '0.25rem 0.75rem' }}>
            {user?.role === 'ADMIN' ? 'Administrator' : 'Standard Account'}
          </span>
        </div>

        {/* Profile details grid */}
        <div style={infoGridStyle}>
          {/* Email */}
          <div style={infoItemStyle}>
            <div style={infoLabelStyle}>
              <Mail size={16} color="var(--primary)" />
              Email Address
            </div>
            <div style={infoValueStyle}>{user?.email}</div>
          </div>

          {/* User ID */}
          <div style={infoItemStyle}>
            <div style={infoLabelStyle}>
              <Fingerprint size={16} color="var(--secondary)" />
              Unique User ID
            </div>
            <div style={{ ...infoValueStyle, fontFamily: 'monospace', fontSize: '0.85rem' }}>{user?.id}</div>
          </div>

          {/* Role Status */}
          <div style={infoItemStyle}>
            <div style={infoLabelStyle}>
              <Shield size={16} color="var(--primary)" />
              Access Level Role
            </div>
            <div style={infoValueStyle}>{user?.role}</div>
          </div>

          {/* Date Created placeholder / metadata */}
          <div style={infoItemStyle}>
            <div style={infoLabelStyle}>
              <Calendar size={16} color="var(--secondary)" />
              Session Node
            </div>
            <div style={infoValueStyle}>Local System Development</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const wrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
  maxWidth: '800px',
  margin: '0 auto',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
};

const titleStyle: React.CSSProperties = {
  fontSize: '2rem',
  fontWeight: 800,
};

const subtitleStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
  fontSize: '0.95rem',
};

const profileCardStyle: React.CSSProperties = {
  padding: '3rem 2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '3rem',
};

const avatarSectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  borderBottom: '1px solid var(--border-glass)',
  paddingBottom: '2.5rem',
};

const avatarCircleStyle: React.CSSProperties = {
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
  color: 'white',
  fontWeight: 700,
  fontSize: '2.5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 0 25px rgba(147, 51, 234, 0.35)',
  marginBottom: '1.25rem',
};

const userNameStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: '1.75rem',
  fontWeight: 700,
  color: 'var(--text-primary)',
};

const infoGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '2rem',
};

const infoItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  background: 'rgba(255, 255, 255, 0.015)',
  padding: '1.25rem',
  borderRadius: '10px',
  border: '1px solid var(--border-glass)',
};

const infoLabelStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const infoValueStyle: React.CSSProperties = {
  fontSize: '1rem',
  color: 'var(--text-primary)',
  fontWeight: 500,
};
export default Profile;
