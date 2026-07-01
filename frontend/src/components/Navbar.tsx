import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ShoppingBag, User as UserIcon, LogOut, Package2 } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav style={navStyle}>
      <div style={navContainerStyle}>
        {/* Brand Logo */}
        <div style={brandStyle} onClick={() => navigate('/dashboard')}>
          <Package2 size={24} color="var(--primary)" />
          <span className="text-gradient" style={brandNameStyle}>AETHER</span>
        </div>

        {/* Navigation Links */}
        <div style={linksContainerStyle}>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={linkStyle}>
            <LayoutDashboard size={16} />
            Dashboard
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={linkStyle}>
            <ShoppingBag size={16} />
            Products
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={linkStyle}>
            <UserIcon size={16} />
            Profile
          </NavLink>
        </div>

        {/* User Account Controls */}
        {user && (
          <div style={userWrapperStyle}>
            <div style={userAvatarStyle}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div style={userDetailsStyle}>
              <span style={userNameStyle}>{user.name}</span>
              <span className={`badge badge-${user.role.toLowerCase()}`} style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                {user.role}
              </span>
            </div>
            <button className="btn btn-secondary" onClick={handleLogout} style={logoutBtnStyle} title="Log Out">
              <LogOut size={16} />
              <span style={logoutTextStyle}>Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

// Styles
const navStyle: React.CSSProperties = {
  position: 'sticky',
  top: 0,
  zIndex: 40,
  width: '100%',
  height: '70px',
  background: 'hsla(224, 71%, 4%, 0.7)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  borderBottom: '1px solid var(--border-glass)',
  display: 'flex',
  alignItems: 'center',
};

const navContainerStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 2rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const brandStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.6rem',
  cursor: 'pointer',
};

const brandNameStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: '1.25rem',
  fontWeight: 800,
  letterSpacing: '0.05em',
};

const linksContainerStyle: React.CSSProperties = {
  display: 'flex',
  gap: '2rem',
  alignItems: 'center',
};

const linkStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.4rem',
  fontSize: '0.9rem',
};

const userWrapperStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.8rem',
};

const userAvatarStyle: React.CSSProperties = {
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
  color: 'white',
  fontWeight: '600',
  fontSize: '0.95rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 0 10px rgba(147, 51, 234, 0.2)',
};

const userDetailsStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
};

const userNameStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  fontWeight: 500,
  color: 'var(--text-primary)',
};

const logoutBtnStyle: React.CSSProperties = {
  padding: '0.4rem 0.8rem',
  fontSize: '0.8rem',
  borderRadius: '8px',
  marginLeft: '0.5rem',
};

const logoutTextStyle: React.CSSProperties = {
  display: 'inline',
};

// Add responsive stylesheet to collapse names/text on smaller mobile views
const mediaQueryStyle = document.createElement("style");
mediaQueryStyle.innerText = `
  @media (max-width: 768px) {
    div[style*="userDetailsStyle"] {
      display: none !important;
    }
    span[style*="logoutTextStyle"] {
      display: none !important;
    }
    div[style*="linksContainerStyle"] {
      gap: 1rem !important;
    }
  }
`;
document.head.appendChild(mediaQueryStyle);
